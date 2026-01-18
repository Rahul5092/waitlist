import { useState, useEffect } from "react";
import { useWaitlistCustomers, WaitlistCustomer } from "@/hooks/useWaitlistCustomers";
import { formatDateForDB } from "@/lib/ramadanDates";
import DateSelector from "@/components/DateSelector";
import CustomerForm from "@/components/CustomerForm";
import CustomerLists from "@/components/CustomerLists";
import CapacityStats from "@/components/CapacityStats";
import SearchCustomers from "@/components/SearchCustomers";
import PinGate from "@/components/PinGate";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Moon, Utensils } from "lucide-react";

const Index = () => {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [editingCustomer, setEditingCustomer] = useState<WaitlistCustomer | null>(null);
  const [isVerified, setIsVerified] = useState(() => {
    return sessionStorage.getItem("pin_verified") === "true";
  });

  const dateStr = selectedDate ? formatDateForDB(selectedDate) : "";
  const { data: customers, isLoading: customersLoading } = useWaitlistCustomers(dateStr);

  if (!isVerified) {
    return <PinGate onSuccess={() => setIsVerified(true)} />;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-md">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
              <Moon className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-display text-lg font-bold text-foreground">
                Ramadan Waitlist
              </h1>
              <p className="text-xs text-muted-foreground">
                2026 Season • Feb 17 - Mar 20
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-8 space-y-8">
        {/* Search Section */}
        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <SearchCustomers onEdit={setEditingCustomer} />
        </div>

        {/* Date Selection */}
        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <DateSelector selectedDate={selectedDate} onDateSelect={setSelectedDate} />
        </div>

        {/* Show content only when date is selected */}
        {selectedDate ? (
          <>
            {/* Capacity Stats */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
              <CapacityStats customers={customers || []} />
            </div>

            {/* Add Customer Form */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
              <CustomerForm selectedDate={selectedDate} />
            </div>

            {/* Customer Lists */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
              {customersLoading ? (
                <div className="flex items-center justify-center py-12">
                  <div className="flex items-center gap-3">
                    <Utensils className="h-6 w-6 animate-pulse text-accent" />
                    <span className="text-muted-foreground">Loading customers...</span>
                  </div>
                </div>
              ) : (
                <CustomerLists
                  customers={customers || []}
                  onEdit={setEditingCustomer}
                />
              )}
            </div>
          </>
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-muted/30 p-12 text-center">
            <Moon className="mx-auto h-12 w-12 text-muted-foreground/50" />
            <h3 className="mt-4 font-display text-xl font-semibold text-foreground">
              Select a Date
            </h3>
            <p className="mt-2 text-muted-foreground">
              Choose a Ramadan date above to view and manage the waitlist
            </p>
          </div>
        )}
      </main>

      {/* Edit Modal */}
      <Dialog open={!!editingCustomer} onOpenChange={(open) => !open && setEditingCustomer(null)}>
        <DialogContent className="max-w-2xl">
          {editingCustomer && (
            <CustomerForm
              selectedDate={new Date(editingCustomer.entry_date)}
              editingCustomer={editingCustomer}
              onClose={() => setEditingCustomer(null)}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Index;
