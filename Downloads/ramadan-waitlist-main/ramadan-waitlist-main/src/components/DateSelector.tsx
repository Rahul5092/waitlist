import { getRamadanDates, formatDate } from "@/lib/ramadanDates";
import { cn } from "@/lib/utils";
import { CalendarDays } from "lucide-react";

interface DateSelectorProps {
  selectedDate: Date | null;
  onDateSelect: (date: Date) => void;
}

const DateSelector = ({ selectedDate, onDateSelect }: DateSelectorProps) => {
  const ramadanDates = getRamadanDates();

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
          <CalendarDays className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <h2 className="font-display text-lg font-semibold text-foreground">
            Select Date
          </h2>
          <p className="text-sm text-muted-foreground">
            Ramadan 2026 • Fri, Sat, Sun only
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {ramadanDates.map((date) => {
          const isSelected =
            selectedDate?.toDateString() === date.toDateString();
          return (
            <button
              key={date.toISOString()}
              onClick={() => onDateSelect(date)}
              className={cn(
                "rounded-lg border px-3 py-2 text-sm font-medium transition-all duration-200",
                "hover:border-accent hover:shadow-gold",
                isSelected
                  ? "border-accent bg-accent text-accent-foreground shadow-gold"
                  : "border-border bg-card text-foreground hover:bg-secondary"
              )}
            >
              {formatDate(date)}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default DateSelector;
