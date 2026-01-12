import { workingHours } from "@/data/hours";
import { cn } from "@/lib/utils";

interface HoursTableProps {
  className?: string;
}

export function HoursTable({ className }: HoursTableProps) {
  const today = new Date().getDay();
  const dayIndexMap: Record<string, number> = {
    Nedelja: 0,
    Ponedeljek: 1,
    Torek: 2,
    Sreda: 3,
    Četrtek: 4,
    Petek: 5,
    Sobota: 6,
  };

  return (
    <div className={cn("overflow-hidden rounded-lg border", className)}>
      <table className="w-full" data-testid="table-hours">
        <tbody>
          {workingHours.map((hours) => {
            const isToday = dayIndexMap[hours.day] === today;
            return (
              <tr
                key={hours.day}
                className={cn(
                  "border-b last:border-b-0",
                  isToday && "bg-primary/5"
                )}
              >
                <td
                  className={cn(
                    "px-4 py-3 font-medium",
                    isToday && "text-primary"
                  )}
                >
                  {hours.day}
                  {isToday && (
                    <span className="ml-2 text-xs font-normal text-muted-foreground">
                      (danes)
                    </span>
                  )}
                </td>
                <td
                  className={cn(
                    "px-4 py-3 text-right",
                    hours.isClosed
                      ? "text-muted-foreground"
                      : isToday
                        ? "font-medium text-primary"
                        : ""
                  )}
                >
                  {hours.isClosed
                    ? "Zaprto"
                    : `${hours.openTime} - ${hours.closeTime}`}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
