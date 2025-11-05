import { LucideIcon } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";

interface MetricCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  trendUp?: boolean;
  color?: string; // e.g., 'green', 'yellow', 'red', fallback to blue
  onClick?: () => void; // for details/modal
}

// Utility for animating numeric values (for hackathon demo, basic only)
function useAnimatedNumber(value: number, duration = 500): number {
  const [display, setDisplay] = useState(value);
  const ref = useRef<number>(value);
  useEffect(() => {
    const start = ref.current;
    const diff = value - start;
    if (diff === 0) return;
    const startTime = performance.now();
    function animate(now: number) {
      const elapsed = now - startTime;
      if (elapsed >= duration) {
        setDisplay(value);
        ref.current = value;
        return;
      }
      setDisplay(start + diff * (elapsed / duration));
      requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
    // eslint-disable-next-line
  }, [value]);
  return Math.round(display);
}

export const MetricCard = ({
  title,
  value,
  icon: Icon,
  trend,
  trendUp,
  color,
  onClick,
}: MetricCardProps) => {
  // Basic color logic
  let borderColor = "border-blue-500";
  let iconBg = "bg-blue-100";
  if (color === "green" || (trendUp === true && !color)) {
    borderColor = "border-green-500";
    iconBg = "bg-green-100";
  } else if (color === "red" || (trendUp === false && !color)) {
    borderColor = "border-red-500";
    iconBg = "bg-red-100";
  } else if (color === "yellow") {
    borderColor = "border-yellow-400";
    iconBg = "bg-yellow-100";
  }

  // Always call the hook to comply with React rules
  const animatedNumber = useAnimatedNumber(typeof value === "number" ? value : 0);
  let animValue = value;
  if (typeof value === "number") {
    animValue = animatedNumber;
  }

  const trendIcon = trendUp === undefined ? null : trendUp ? (
    // Upward arrow
    <svg className="inline w-3 h-3 ml-1 text-green-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 16 16"><path d="M8 12V4M8 4l-4 4m4-4l4 4"/></svg>
  ) : (
    // Downward arrow
    <svg className="inline w-3 h-3 ml-1 text-red-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 16 16"><path d="M8 4v8M8 12l-4-4m4 4l4-4"/></svg>
  );

  // Dummy sparkline SVG
  const sparkline = (
    <svg height="20" width="60" className="absolute bottom-2 right-2 opacity-20 pointer-events-none">
      <polyline points="0,15 10,10 20,14 30,6 40,13 50,8 60,13" fill="none" stroke="#3b82f6" strokeWidth="2" />
    </svg>
  );

  return (
    <div
      className={`relative flex flex-col justify-between transition-shadow duration-200 bg-white dark:bg-muted/80 rounded-xl shadow-sm hover:shadow-xl cursor-pointer border-l-8 ${borderColor} p-5 min-w-[210px] max-w-xs h-40 group select-none`}
      onClick={onClick}
      tabIndex={0}
      role="button"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-2">{title}</p>
          <h3 className="text-3xl font-extrabold tracking-tight mb-1 transition-all duration-200">
            {animValue}
          </h3>
          {trend && (
            <span className={`text-xs font-medium ${trendUp === true ? 'text-green-600' : trendUp === false ? 'text-red-600' : 'text-yellow-500'}`}
              >{trend}{trendIcon}</span>
          )}
        </div>
        <div className={`p-3 rounded-full shadow-md ${iconBg} transition`}> 
          <Icon className={`h-7 w-7`} />
        </div>
      </div>
      {/* Sparkline demo */}
      {sparkline}
      {/* Visual feedback for click */}
      <div className="absolute inset-0 rounded-xl pointer-events-none opacity-0 group-active:opacity-10 bg-blue-300 transition-opacity duration-100" />
    </div>
  );
};
