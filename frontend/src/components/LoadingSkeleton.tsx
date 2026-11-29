import { useEffect, useRef } from "react";
import { animate, stagger } from "animejs";

export function LoadingSkeleton() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const bars = containerRef.current.querySelectorAll(".skeleton-bar");
    const dots = containerRef.current.querySelectorAll(".skeleton-dot");

    const barAnimation = animate(bars, {
      scaleX: [0.3, 1, 0.3],
      opacity: [0.3, 0.7, 0.3],
      duration: 1800,
      delay: stagger(120),
      loop: true,
      easing: "easeInOutSine",
    });

    const dotAnimation = animate(dots, {
      scale: [1, 1.4, 1],
      opacity: [0.4, 1, 0.4],
      duration: 1200,
      delay: stagger(200, { start: 400 }),
      loop: true,
      easing: "easeInOutQuad",
    });

    return () => {
      barAnimation.pause();
      dotAnimation.pause();
    };
  }, []);

  return (
    <div ref={containerRef} className="flex flex-col items-center gap-6 py-4">
      <div className="flex items-center gap-2">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="skeleton-dot h-2 w-2 rounded-full bg-emerald-300/60"
          />
        ))}
      </div>
      <div className="flex w-full max-w-xs flex-col gap-3">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="skeleton-bar h-2 origin-left rounded-full bg-gradient-to-r from-emerald-300/20 via-sky-300/30 to-emerald-300/20"
            style={{ width: `${85 - i * 15}%` }}
          />
        ))}
      </div>
    </div>
  );
}
