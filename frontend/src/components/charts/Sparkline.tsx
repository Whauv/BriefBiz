import { useEffect, useRef } from "react";
import { animate } from "animejs";

interface SparklineProps {
  data: number[];
  width?: number;
  height?: number;
  color?: string;
  className?: string;
}

export function Sparkline({ data, width = 120, height = 32, color = "#10b981", className }: SparklineProps) {
  const pathRef = useRef<SVGPathElement>(null);
  const fillRef = useRef<SVGPathElement>(null);

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const padding = 2;

  const points = data.map((value, index) => ({
    x: padding + (index / (data.length - 1)) * (width - padding * 2),
    y: padding + (1 - (value - min) / range) * (height - padding * 2),
  }));

  const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  const fillPath = `${linePath} L ${points[points.length - 1].x} ${height} L ${points[0].x} ${height} Z`;

  useEffect(() => {
    if (!pathRef.current) return;
    const totalLength = pathRef.current.getTotalLength();
    pathRef.current.style.strokeDasharray = `${totalLength}`;
    pathRef.current.style.strokeDashoffset = `${totalLength}`;

    const lineAnim = animate(pathRef.current, {
      strokeDashoffset: [totalLength, 0],
      duration: 1000,
      easing: "easeOutCubic",
    });

    const fillAnim = fillRef.current
      ? animate(fillRef.current, {
          opacity: [0, 1],
          duration: 800,
          delay: 400,
          easing: "easeOutCubic",
        })
      : null;

    return () => {
      lineAnim.pause();
      fillAnim?.pause();
    };
  }, [data]);

  if (data.length < 2) return null;

  return (
    <svg width={width} height={height} className={className} viewBox={`0 0 ${width} ${height}`}>
      <defs>
        <linearGradient id={`spark-fill-${color}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path ref={fillRef} d={fillPath} fill={`url(#spark-fill-${color})`} opacity="0" />
      <path ref={pathRef} d={linePath} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
