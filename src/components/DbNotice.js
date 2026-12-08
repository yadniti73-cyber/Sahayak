import { CloudOff } from "lucide-react";
import { GCard } from "./gs-ui";

// Shown on public pages when the database cannot be reached, instead of a 500 error.
export function DbNotice({ className = "" }) {
  return (
    <GCard className={`flex items-start gap-4 border-amber-200 bg-amber-50/80 p-5 ${className}`}>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-700">
        <CloudOff size={22} aria-hidden="true" />
      </span>
      <div>
        <p className="text-lg font-bold text-[#0b1736]">We can’t load this right now</p>
        <p className="mt-1 text-[15px] leading-6 text-slate-700">
          The server could not reach its database. Please refresh in a moment. If it keeps happening, contact support.
        </p>
      </div>
    </GCard>
  );
}
