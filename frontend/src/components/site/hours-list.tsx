import { openingHours } from "@/app/content";

export function todayIndex(): number {
  return (new Date().getDay() + 6) % 7; // Monday first
}

export function HoursList({ className = "" }: { className?: string }) {
  const today = todayIndex();
  if (openingHours.length === 0) return null;
  return (
    <ul className={`divide-y divide-[#d9c9ad] border-y border-[#d9c9ad] ${className}`}>
      {openingHours.map((entry, index) => {
        const isToday = index === today;
        return (
          <li
            key={entry.day}
            aria-current={isToday ? "date" : undefined}
            className={`flex items-baseline justify-between gap-4 py-4 ${
              isToday ? "font-medium text-[#8a3515]" : "text-[#2a1d16]"
            }`}
          >
            <span className="font-display flex items-center gap-3 text-xl">
              <span
                aria-hidden
                className={`size-2 rounded-full ${
                  isToday ? "bg-[#d5622f] shadow-[0_0_10px_2px_#d5622f66]" : "bg-transparent"
                }`}
              />
              {entry.day}
              {isToday && <span className="text-sm font-normal tracking-wide">· today</span>}
            </span>
            <span className="tabular-nums">
              {"closed" in entry ? "Closed" : `${entry.open} – ${entry.close}`}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
