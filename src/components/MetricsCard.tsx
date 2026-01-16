"use client";

import { ReactNode } from "react";

interface MetricsCardProps {
  label: string;
  value: string | number;
  icon?: ReactNode;
  accentColor?: "cyan" | "magenta" | "yellow" | "blue";
}

const accentClasses = {
  cyan: "from-[#00f5d4]/20 to-transparent border-[#00f5d4]/20",
  magenta: "from-[#f72585]/20 to-transparent border-[#f72585]/20",
  yellow: "from-[#fee440]/20 to-transparent border-[#fee440]/20",
  blue: "from-[#4361ee]/20 to-transparent border-[#4361ee]/20",
};

const valueClasses = {
  cyan: "text-[#00f5d4]",
  magenta: "text-[#f72585]",
  yellow: "text-[#fee440]",
  blue: "text-[#4361ee]",
};

export function MetricsCard({
  label,
  value,
  icon,
  accentColor = "cyan",
}: MetricsCardProps) {
  return (
    <div
      className={`
        relative overflow-hidden
        bg-gradient-to-b ${accentClasses[accentColor]}
        backdrop-blur-xl
        rounded-2xl
        border
        p-5
        text-center
        transition-all duration-300
        hover:scale-[1.02]
        group
      `}
    >
      {/* Subtle glow effect on hover */}
      <div
        className={`
          absolute inset-0 opacity-0 group-hover:opacity-100
          transition-opacity duration-500
          bg-gradient-to-t ${accentClasses[accentColor]}
          pointer-events-none
        `}
      />

      <div className="relative z-10">
        {icon && (
          <div className="mb-2 flex justify-center opacity-50">
            {icon}
          </div>
        )}
        <span className="block text-xs uppercase tracking-[0.2em] text-white/40 mb-3 font-medium">
          {label}
        </span>
        <span
          className={`
            block text-2xl font-bold font-mono-display
            ${valueClasses[accentColor]}
          `}
        >
          {value}
        </span>
      </div>
    </div>
  );
}
