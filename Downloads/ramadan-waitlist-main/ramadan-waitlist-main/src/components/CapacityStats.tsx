import { Users, UserCheck, Clock, Baby } from "lucide-react";
import { WaitlistCustomer } from "@/hooks/useWaitlistCustomers";
import { Progress } from "@/components/ui/progress";

interface CapacityStatsProps {
  customers: WaitlistCustomer[];
  maxCapacity?: number;
}

const CapacityStats = ({ customers, maxCapacity = 220 }: CapacityStatsProps) => {
  const totalGuests = customers.reduce(
    (sum, c) => sum + c.adults + c.kids_k1 + c.kids_k2,
    0
  );
  const totalAdults = customers.reduce((sum, c) => sum + c.adults, 0);
  const totalK1 = customers.reduce((sum, c) => sum + c.kids_k1, 0);
  const totalK2 = customers.reduce((sum, c) => sum + c.kids_k2, 0);
  
  const paidGuests = customers
    .filter((c) => c.is_paid)
    .reduce((sum, c) => sum + c.adults + c.kids_k1 + c.kids_k2, 0);
  const pendingGuests = totalGuests - paidGuests;
  const availableSpots = Math.max(0, maxCapacity - totalGuests);
  const percentFilled = Math.min(100, (totalGuests / maxCapacity) * 100);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg font-semibold text-foreground">
          Daily Capacity
        </h3>
        <span className="text-sm text-muted-foreground">
          {totalGuests} / {maxCapacity} guests
        </span>
      </div>

      <Progress value={percentFilled} className="h-3" />

      {/* Guest breakdown by type */}
      <div className="flex items-center justify-center gap-6 text-sm">
        <span className="flex items-center gap-1.5">
          <Users className="h-4 w-4 text-primary" />
          <span className="font-medium">{totalAdults}</span>
          <span className="text-muted-foreground">Adults</span>
        </span>
        <span className="flex items-center gap-1.5">
          <Baby className="h-4 w-4 text-accent" />
          <span className="font-medium">{totalK1}</span>
          <span className="text-muted-foreground">K1</span>
        </span>
        <span className="flex items-center gap-1.5">
          <Baby className="h-4 w-4 text-secondary-foreground" />
          <span className="font-medium">{totalK2}</span>
          <span className="text-muted-foreground">K2</span>
        </span>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-xl bg-primary/10 p-4 text-center">
          <UserCheck className="mx-auto h-5 w-5 text-primary" />
          <p className="mt-2 text-2xl font-bold text-foreground">{paidGuests}</p>
          <p className="text-xs text-muted-foreground">Paid</p>
        </div>

        <div className="rounded-xl bg-accent/10 p-4 text-center">
          <Clock className="mx-auto h-5 w-5 text-accent" />
          <p className="mt-2 text-2xl font-bold text-foreground">{pendingGuests}</p>
          <p className="text-xs text-muted-foreground">Pending</p>
        </div>

        <div className="rounded-xl bg-secondary p-4 text-center">
          <Users className="mx-auto h-5 w-5 text-muted-foreground" />
          <p className="mt-2 text-2xl font-bold text-foreground">{availableSpots}</p>
          <p className="text-xs text-muted-foreground">Available</p>
        </div>
      </div>
    </div>
  );
};

export default CapacityStats;
