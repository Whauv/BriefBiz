import type { ReactNode } from "react";

import { AnimatedNumber } from "./motion-primitives/animated-number";
import { InView } from "./motion-primitives/in-view";

interface StatCardProps {
  label: string;
  value: string;
  icon: ReactNode;
}

export function StatCard({ label, value, icon }: StatCardProps) {
  const numericValue = parseInt(value, 10);
  const isNumeric = !isNaN(numericValue);

  return (
    <InView
      variants={{
        hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
        visible: { opacity: 1, y: 0, filter: "blur(0px)" },
      }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      once
    >
      <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5">
        <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10">{icon}</div>
        <div className="text-sm uppercase tracking-[0.24em] text-slate-400">{label}</div>
        {isNumeric ? (
          <AnimatedNumber
            value={numericValue}
            className="mt-2 block text-3xl font-semibold text-white"
            springOptions={{ bounce: 0, duration: 800 }}
          />
        ) : (
          <div className="mt-2 text-3xl font-semibold text-white">{value}</div>
        )}
      </div>
    </InView>
  );
}
