import { useEffect, useRef } from "react";
import { animate, stagger } from "animejs";

interface MiniBarChartProps {
  data: { label: string; value: number; color?: string }[];
  height?: number;
  className?: string;
}

export function MiniBarChart({ data, height = 48, className }: MiniBarChartProps) {
  const barsRef = useRef<HTMLDivElement>(null);
  const max = Math.max(...data.map((d) => d.value));

  useEffect(() => {
    if (!barsRef.current) return;
    const bars = barsRef.current.querySelectorAll(".mini-bar");

    const anim = animate(bars, {
      scaleY: [0, 1],
      opacity: [0, 1],
      duration: 600,
      delay: stagger(80),
      easing: "easeOutBack",
    });

    return () => { anim.pause(); };
  }, [data]);

  return (
    <div ref={barsRef} className={`flex items-end gap-1 ${className ?? ""}`} style={{ height }}>
      {data.map((item) => (
        <div key={item.label} className="group relative flex flex-1 flex-col items-center">
          <div
            className="mini-bar w-full origin-bottom rounded-t-sm"
            style={{
              height: `${(item.value / max) * 100}%`,
              backgroundColor: item.color ?? "#10b981",
              opacity: 0,
            }}
          />
          <span className="mt-1 text-[9px] uppercase tracking-wider text-slate-500">{item.label}</span>
        </div>
      ))}
    </div>
  );
}
