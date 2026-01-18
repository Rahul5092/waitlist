import { WaitlistCustomer, useDeleteCustomer, useUpdateCustomer } from "@/hooks/useWaitlistCustomers";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Pencil, Trash2, Users, Baby, Phone } from "lucide-react";
import { useState } from "react";

interface CustomerCardProps {
  customer: WaitlistCustomer;
  onEdit: (customer: WaitlistCustomer) => void;
  showZone?: boolean;
}

const CustomerCard = ({ customer, onEdit, showZone = false }: CustomerCardProps) => {
  const [zone, setZone] = useState(customer.zone || "");
  const [adults, setAdults] = useState(customer.adults);
  const [kidsK1, setKidsK1] = useState(customer.kids_k1);
  const [kidsK2, setKidsK2] = useState(customer.kids_k2);
  const deleteCustomer = useDeleteCustomer();
  const updateCustomer = useUpdateCustomer();

  const handleDelete = async () => {
    if (window.confirm(`Delete ${customer.name} from the waitlist?`)) {
      try {
        await deleteCustomer.mutateAsync(customer.id);
        toast.success("Customer removed");
      } catch (error) {
        toast.error("Failed to delete customer");
      }
    }
  };

  const handleZoneUpdate = async () => {
    if (zone !== customer.zone) {
      try {
        await updateCustomer.mutateAsync({ id: customer.id, zone: zone || null });
        toast.success("Zone updated");
      } catch (error) {
        toast.error("Failed to update zone");
      }
    }
  };

  const handleCountUpdate = async (field: 'adults' | 'kids_k1' | 'kids_k2', value: number) => {
    const currentValue = field === 'adults' ? customer.adults : field === 'kids_k1' ? customer.kids_k1 : customer.kids_k2;
    if (value !== currentValue) {
      try {
        await updateCustomer.mutateAsync({ id: customer.id, [field]: value });
        toast.success("Updated");
      } catch (error) {
        toast.error("Failed to update");
      }
    }
  };

  return (
    <div className="group rounded-lg border border-border bg-card p-4 shadow-soft transition-all hover:shadow-card animate-fade-in">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 space-y-2">
          <div className="flex items-center gap-2">
            <h4 className="font-display font-semibold text-foreground">
              {customer.name}
            </h4>
            {customer.is_paid ? (
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                Paid
              </span>
            ) : (
              <span className="rounded-full bg-destructive/10 px-2 py-0.5 text-xs font-medium text-destructive">
                Pending
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Phone className="h-3.5 w-3.5" />
              {customer.phone}
            </span>
            <span className="flex items-center gap-1">
              <Users className="h-3.5 w-3.5" />
              <Input
                type="text"
                inputMode="numeric"
                value={adults}
                onChange={(e) => {
                  const val = e.target.value;
                  if (val === "" || /^\d+$/.test(val)) {
                    setAdults(val === "" ? 1 : parseInt(val));
                  }
                }}
                onBlur={() => handleCountUpdate('adults', adults)}
                className="h-6 w-10 text-center text-sm p-0"
              />
              <span className="text-xs">Adults</span>
            </span>
            <span className="flex items-center gap-1">
              <Baby className="h-3.5 w-3.5" />
              <Input
                type="text"
                inputMode="numeric"
                value={kidsK1}
                onChange={(e) => {
                  const val = e.target.value;
                  if (val === "" || /^\d+$/.test(val)) {
                    setKidsK1(val === "" ? 0 : parseInt(val));
                  }
                }}
                onBlur={() => handleCountUpdate('kids_k1', kidsK1)}
                className="h-6 w-10 text-center text-sm p-0"
              />
              <span className="text-xs">K1</span>
            </span>
            <span className="flex items-center gap-1 text-accent">
              <Baby className="h-3.5 w-3.5" />
              <Input
                type="text"
                inputMode="numeric"
                value={kidsK2}
                onChange={(e) => {
                  const val = e.target.value;
                  if (val === "" || /^\d+$/.test(val)) {
                    setKidsK2(val === "" ? 0 : parseInt(val));
                  }
                }}
                onBlur={() => handleCountUpdate('kids_k2', kidsK2)}
                className="h-6 w-10 text-center text-sm p-0"
              />
              <span className="text-xs">K2</span>
            </span>
          </div>

          {showZone && (
            <div className="flex items-center gap-2 pt-2">
              <Input
                value={zone}
                onChange={(e) => setZone(e.target.value)}
                onBlur={handleZoneUpdate}
                placeholder="Zone (e.g., 17z1)"
                className="h-8 w-32 text-sm"
              />
            </div>
          )}
        </div>

        <div className="flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onEdit(customer)}
            className="h-8 w-8"
          >
            <Pencil className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleDelete}
            className="h-8 w-8 text-destructive hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CustomerCard;
