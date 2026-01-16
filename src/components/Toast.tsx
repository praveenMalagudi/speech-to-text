"use client";

import { useEffect } from "react";

interface ToastProps {
  message: string;
  type: "success" | "error";
  isVisible: boolean;
  onClose: () => void;
}

export function Toast({ message, type, isVisible, onClose }: ToastProps) {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  return (
    <div
      className={`
        fixed bottom-6 right-6 z-50
        px-6 py-4 rounded-xl
        backdrop-blur-xl border
        shadow-2xl
        transform transition-all duration-300
        ${
          isVisible
            ? "translate-y-0 opacity-100"
            : "translate-y-4 opacity-0"
        }
        ${
          type === "error"
            ? "bg-[#f72585]/20 border-[#f72585]/30 text-[#f72585]"
            : "bg-[#00f5d4]/20 border-[#00f5d4]/30 text-[#00f5d4]"
        }
      `}
    >
      <div className="flex items-center gap-3">
        <span className="text-lg">
          {type === "error" ? "⚠️" : "✓"}
        </span>
        <span className="font-medium">{message}</span>
      </div>
    </div>
  );
}
