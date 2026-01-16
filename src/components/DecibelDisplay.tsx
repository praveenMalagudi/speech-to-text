"use client";

import { useMemo } from "react";

interface DecibelDisplayProps {
  value: number;
  isRunning: boolean;
}

export function DecibelDisplay({ value, isRunning }: DecibelDisplayProps) {
  const { color, glowColor, label } = useMemo(() => {
    if (!isRunning || value === 0) {
      return {
        color: "text-white/30",
        glowColor: "transparent",
        label: "Ready",
      };
    }

    if (value > 100) {
      return {
        color: "text-[#f72585]",
        glowColor: "rgba(247, 37, 133, 0.3)",
        label: "High",
      };
    }

    if (value > 65) {
      return {
        color: "text-[#fee440]",
        glowColor: "rgba(254, 228, 64, 0.2)",
        label: "Elevated",
      };
    }

    return {
      color: "text-[#00f5d4]",
      glowColor: "rgba(0, 245, 212, 0.2)",
      label: "Normal",
    };
  }, [value, isRunning]);

  return (
    <div className="relative text-center py-8">
      {/* Ambient glow behind the number */}
      <div
        className="absolute inset-0 blur-3xl opacity-50 transition-all duration-500"
        style={{ background: glowColor }}
      />

      {/* Main value display */}
      <div className="relative">
        <div
          className={`
            text-[7rem] sm:text-[9rem] md:text-[12rem]
            font-bold font-mono-display
            leading-none
            transition-colors duration-300
            ${color}
          `}
          style={{
            textShadow: isRunning && value > 0 ? `0 0 60px ${glowColor}` : "none",
          }}
        >
          {isRunning ? value.toFixed(1) : "--"}
        </div>

        {/* dB unit */}
        <span className="text-2xl sm:text-3xl font-light text-white/30 ml-2">
          dB
        </span>
      </div>

      {/* Status label */}
      <div
        className={`
          mt-4 inline-flex items-center gap-2
          px-4 py-1.5 rounded-full
          text-sm font-medium tracking-wide
          border border-white/10
          bg-white/5
          ${color}
        `}
      >
        <span
          className={`
            w-2 h-2 rounded-full
            ${isRunning ? "animate-pulse" : ""}
          `}
          style={{
            background: isRunning ? glowColor.replace("0.2", "1").replace("0.3", "1") : "rgba(255,255,255,0.2)",
            boxShadow: isRunning ? `0 0 8px ${glowColor}` : "none",
          }}
        />
        {label}
      </div>
    </div>
  );
}
