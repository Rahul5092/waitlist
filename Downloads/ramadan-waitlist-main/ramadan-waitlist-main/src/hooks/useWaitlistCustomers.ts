import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface WaitlistCustomer {
  id: string;
  name: string;
  phone: string;
  adults: number;
  kids_k1: number;
  kids_k2: number;
  is_paid: boolean;
  zone: string | null;
  entry_date: string;
  created_at: string;
  updated_at: string;
}

export interface CustomerInput {
  name: string;
  phone: string;
  adults: number;
  kids_k1: number;
  kids_k2: number;
  is_paid: boolean;
  entry_date: string;
}

export const useWaitlistCustomers = (selectedDate: string) => {
  return useQuery({
    queryKey: ["waitlist-customers", selectedDate],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("waitlist_customers")
        .select("*")
        .eq("entry_date", selectedDate)
        .order("created_at", { ascending: true });

      if (error) throw error;
      return data as WaitlistCustomer[];
    },
    enabled: !!selectedDate,
  });
};

export const useAddCustomer = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (customer: CustomerInput) => {
      const { data, error } = await supabase
        .from("waitlist_customers")
        .insert(customer)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["waitlist-customers", variables.entry_date],
      });
    },
  });
};

export const useUpdateCustomer = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      ...updates
    }: Partial<WaitlistCustomer> & { id: string }) => {
      const { data, error } = await supabase
        .from("waitlist_customers")
        .update(updates)
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["waitlist-customers"] });
    },
  });
};

export const useDeleteCustomer = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from("waitlist_customers")
        .delete()
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["waitlist-customers"] });
    },
  });
};

export const useSearchCustomers = (searchTerm: string) => {
  return useQuery({
    queryKey: ["waitlist-customers-search", searchTerm],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("waitlist_customers")
        .select("*")
        .ilike("name", `%${searchTerm}%`)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data as WaitlistCustomer[];
    },
    enabled: searchTerm.length >= 2,
  });
};
