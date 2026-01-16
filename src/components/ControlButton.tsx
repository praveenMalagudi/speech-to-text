"use client";

import { ButtonHTMLAttributes, ReactNode } from "react";

interface ControlButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant: "start" | "stop" | "reset";
  children: ReactNode;
}

const variantStyles = {
  start: `
    bg-gradient-to-r from-[#00f5d4] to-[#4361ee]
    hover:from-[#00f5d4]/90 hover:to-[#4361ee]/90
    text-black font-semibold
    shadow-lg shadow-[#00f5d4]/20
    hover:shadow-xl hover:shadow-[#00f5d4]/30
  `,
  stop: `
    bg-gradient-to-r from-[#f72585] to-[#b5179e]
    hover:from-[#f72585]/90 hover:to-[#b5179e]/90
    text-white font-semibold
    shadow-lg shadow-[#f72585]/20
    hover:shadow-xl hover:shadow-[#f72585]/30
  `,
  reset: `
    bg-white/5 border border-white/10
    hover:bg-white/10 hover:border-white/20
    text-white/60 hover:text-white/80
  `,
};

export function ControlButton({
  variant,
  children,
  className = "",
  ...props
}: ControlButtonProps) {
  return (
    <button
      className={`
        px-8 py-4
        rounded-full
        text-base
        transition-all duration-300
        transform hover:scale-[1.02] active:scale-[0.98]
        disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
        ${variantStyles[variant]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}
