import { useState } from "react";
import { useAddCustomer, useUpdateCustomer, WaitlistCustomer } from "@/hooks/useWaitlistCustomers";
import { formatDateForDB } from "@/lib/ramadanDates";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { UserPlus, X } from "lucide-react";

interface CustomerFormProps {
  selectedDate: Date;
  editingCustomer?: WaitlistCustomer | null;
  onClose?: () => void;
}

const CustomerForm = ({ selectedDate, editingCustomer, onClose }: CustomerFormProps) => {
  const [name, setName] = useState(editingCustomer?.name || "");
  const [phone, setPhone] = useState(editingCustomer?.phone || "");
  const [adults, setAdults] = useState(editingCustomer?.adults || 1);
  const [kidsK1, setKidsK1] = useState(editingCustomer?.kids_k1 || 0);
  const [kidsK2, setKidsK2] = useState(editingCustomer?.kids_k2 || 0);
  const [isPaid, setIsPaid] = useState(editingCustomer?.is_paid || false);

  const addCustomer = useAddCustomer();
  const updateCustomer = useUpdateCustomer();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !phone.trim()) {
      toast.error("Please fill in name and phone number");
      return;
    }

    try {
      if (editingCustomer) {
        await updateCustomer.mutateAsync({
          id: editingCustomer.id,
          name: name.trim(),
          phone: phone.trim(),
          adults,
          kids_k1: kidsK1,
          kids_k2: kidsK2,
          is_paid: isPaid,
        });
        toast.success("Customer updated successfully");
        onClose?.();
      } else {
        await addCustomer.mutateAsync({
          name: name.trim(),
          phone: phone.trim(),
          adults,
          kids_k1: kidsK1,
          kids_k2: kidsK2,
          is_paid: isPaid,
          entry_date: formatDateForDB(selectedDate),
        });
        toast.success("Customer added successfully");
        // Reset form
        setName("");
        setPhone("");
        setAdults(1);
        setKidsK1(0);
        setKidsK2(0);
        setIsPaid(false);
      }
    } catch (error) {
      toast.error("Failed to save customer");
    }
  };

  const isLoading = addCustomer.isPending || updateCustomer.isPending;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent">
            <UserPlus className="h-5 w-5 text-accent-foreground" />
          </div>
          <h3 className="font-display text-lg font-semibold text-foreground">
            {editingCustomer ? "Edit Customer" : "Add Customer"}
          </h3>
        </div>
        {onClose && (
          <Button variant="ghost" size="icon" onClick={onClose} type="button">
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="space-y-2">
          <Label htmlFor="name">Customer Name</Label>
          <Input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter name"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number</Label>
          <Input
            id="phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Enter phone"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="adults">Adults</Label>
          <Input
            id="adults"
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            value={adults}
            onChange={(e) => {
              const val = e.target.value;
              if (val === "" || /^\d+$/.test(val)) {
                setAdults(val === "" ? 1 : parseInt(val));
              }
            }}
            className="text-center"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="kidsK1">Kids (K1)</Label>
          <Input
            id="kidsK1"
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            value={kidsK1}
            onChange={(e) => {
              const val = e.target.value;
              if (val === "" || /^\d+$/.test(val)) {
                setKidsK1(val === "" ? 0 : parseInt(val));
              }
            }}
            className="text-center"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="kidsK2">Kids with High Chair (K2)</Label>
          <Input
            id="kidsK2"
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            value={kidsK2}
            onChange={(e) => {
              const val = e.target.value;
              if (val === "" || /^\d+$/.test(val)) {
                setKidsK2(val === "" ? 0 : parseInt(val));
              }
            }}
            className="text-center"
          />
        </div>

        <div className="flex items-end gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsPaid(false)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                !isPaid
                  ? "bg-destructive text-destructive-foreground"
                  : "bg-muted text-muted-foreground hover:bg-secondary"
              }`}
            >
              Pending
            </button>
            <button
              type="button"
              onClick={() => setIsPaid(true)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                isPaid
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-secondary"
              }`}
            >
              Paid
            </button>
          </div>
        </div>
      </div>

      <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
        {isLoading
          ? "Saving..."
          : editingCustomer
          ? "Update Customer"
          : "Add to Waitlist"}
      </Button>
    </form>
  );
};

export default CustomerForm;
