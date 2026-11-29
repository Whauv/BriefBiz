import { motion } from "motion/react";

import { AnimatedGroup } from "./motion-primitives/animated-group";

interface PreferenceGroupProps {
  title: string;
  options: string[];
  selected: string[];
  onToggle: (option: string) => void;
}

export function PreferenceGroup({ title, options, selected, onToggle }: PreferenceGroupProps) {
  return (
    <section className="mb-6 last:mb-0">
      <div className="text-xs uppercase tracking-[0.3em] text-slate-400">{title}</div>
      <AnimatedGroup preset="scale" className="mt-4 flex flex-wrap gap-3">
        {options.map((option) => (
          <motion.button
            key={option}
            type="button"
            onClick={() => onToggle(option)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`rounded-full border px-4 py-2 text-sm transition ${
              selected.includes(option)
                ? "border-emerald-300/30 bg-emerald-300/15 text-emerald-100"
                : "border-white/10 bg-white/5 text-slate-300"
            }`}
          >
            {option}
          </motion.button>
        ))}
      </AnimatedGroup>
    </section>
  );
}
