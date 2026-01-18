import { useState } from "react";
import { useSearchCustomers, WaitlistCustomer } from "@/hooks/useWaitlistCustomers";
import { Input } from "@/components/ui/input";
import CustomerCard from "./CustomerCard";
import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/ramadanDates";

interface SearchCustomersProps {
  onEdit: (customer: WaitlistCustomer) => void;
}

const SearchCustomers = ({ onEdit }: SearchCustomersProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const { data: results, isLoading } = useSearchCustomers(searchTerm);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
          <Search className="h-5 w-5 text-primary-foreground" />
        </div>
        <h3 className="font-display text-lg font-semibold text-foreground">
          Search Customers
        </h3>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by customer name..."
          className="pl-10 pr-10"
        />
        {searchTerm && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSearchTerm("")}
            className="absolute right-1 top-1/2 h-8 w-8 -translate-y-1/2"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      {searchTerm.length >= 2 && (
        <div className="space-y-3">
          {isLoading ? (
            <p className="text-center text-sm text-muted-foreground">
              Searching...
            </p>
          ) : results && results.length > 0 ? (
            results.map((customer) => (
              <div key={customer.id} className="space-y-1">
                <p className="text-xs text-muted-foreground">
                  {formatDate(new Date(customer.entry_date))}
                </p>
                <CustomerCard customer={customer} onEdit={onEdit} showZone />
              </div>
            ))
          ) : (
            <p className="rounded-lg border border-dashed border-border bg-muted/50 p-4 text-center text-sm text-muted-foreground">
              No customers found matching "{searchTerm}"
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchCustomers;
