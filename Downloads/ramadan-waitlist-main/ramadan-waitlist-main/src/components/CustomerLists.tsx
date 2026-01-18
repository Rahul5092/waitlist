import { WaitlistCustomer } from "@/hooks/useWaitlistCustomers";
import CustomerCard from "./CustomerCard";
import { CheckCircle, Clock, List } from "lucide-react";

interface CustomerListsProps {
  customers: WaitlistCustomer[];
  onEdit: (customer: WaitlistCustomer) => void;
}

const CustomerLists = ({ customers, onEdit }: CustomerListsProps) => {
  const paidCustomers = customers.filter((c) => c.is_paid);
  const unpaidCustomers = customers.filter((c) => !c.is_paid);
  
  // Sort all customers by total guests (adults + kids) ascending
  const allCustomersSorted = [...customers].sort((a, b) => {
    const totalA = a.adults + a.kids_k1 + a.kids_k2;
    const totalB = b.adults + b.kids_k1 + b.kids_k2;
    return totalA - totalB;
  });

  return (
    <div className="space-y-8">
      {/* Paid and Unpaid Lists Side by Side */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Paid List */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <CheckCircle className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold text-foreground">
                Paid
              </h3>
              <p className="text-sm text-muted-foreground">
                {paidCustomers.length} customer{paidCustomers.length !== 1 ? "s" : ""}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {paidCustomers.length === 0 ? (
              <p className="rounded-lg border border-dashed border-border bg-muted/50 p-4 text-center text-sm text-muted-foreground">
                No paid customers yet
              </p>
            ) : (
              paidCustomers.map((customer) => (
                <CustomerCard key={customer.id} customer={customer} onEdit={onEdit} />
              ))
            )}
          </div>
        </div>

        {/* Unpaid List */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive">
              <Clock className="h-5 w-5 text-destructive-foreground" />
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold text-foreground">
                Pending Payment
              </h3>
              <p className="text-sm text-muted-foreground">
                {unpaidCustomers.length} customer{unpaidCustomers.length !== 1 ? "s" : ""}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {unpaidCustomers.length === 0 ? (
              <p className="rounded-lg border border-dashed border-border bg-muted/50 p-4 text-center text-sm text-muted-foreground">
                No pending payments
              </p>
            ) : (
              unpaidCustomers.map((customer) => (
                <CustomerCard key={customer.id} customer={customer} onEdit={onEdit} />
              ))
            )}
          </div>
        </div>
      </div>

      {/* All Customers with Zone Assignment */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent">
            <List className="h-5 w-5 text-accent-foreground" />
          </div>
          <div>
            <h3 className="font-display text-lg font-semibold text-foreground">
              All Customers - Zone Assignment
            </h3>
            <p className="text-sm text-muted-foreground">
              Sorted by party size (smallest to largest)
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {allCustomersSorted.length === 0 ? (
            <p className="rounded-lg border border-dashed border-border bg-muted/50 p-4 text-center text-sm text-muted-foreground">
              No customers added yet
            </p>
          ) : (
            allCustomersSorted.map((customer) => (
              <CustomerCard
                key={customer.id}
                customer={customer}
                onEdit={onEdit}
                showZone
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default CustomerLists;
