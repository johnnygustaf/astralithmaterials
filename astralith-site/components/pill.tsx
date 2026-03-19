import type { ReactNode } from "react";

export function Pill({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-sm uppercase tracking-[0.22em] text-slate-200">
      {children}
    </div>
  );
}
