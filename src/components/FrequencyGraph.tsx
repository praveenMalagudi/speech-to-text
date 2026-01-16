"use client";

import { useRef, useEffect } from "react";

interface FrequencyGraphProps {
  frequencyData: Uint8Array | null;
  isRunning: boolean;
}

export function FrequencyGraph({ frequencyData, isRunning }: FrequencyGraphProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Handle canvas resize
  useEffect(() => {
    const resizeCanvas = () => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) return;

      canvas.width = container.clientWidth;
      canvas.height = container.clientHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    return () => window.removeEventListener("resize", resizeCanvas);
  }, []);

  // Draw the frequency visualization
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Clear canvas
    ctx.fillStyle = "rgba(5, 5, 8, 0.95)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (!frequencyData || !isRunning) {
      // Draw placeholder when not running
      ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
      ctx.font = "14px 'Outfit', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(
        "Start meter to see frequency spectrum",
        canvas.width / 2,
        canvas.height / 2
      );
      return;
    }

    const barCount = Math.min(frequencyData.length, 64);
    const barWidth = (canvas.width / barCount) * 0.8;
    const gap = (canvas.width / barCount) * 0.2;

    for (let i = 0; i < barCount; i++) {
      const barHeight = (frequencyData[i] / 255) * canvas.height * 0.85;
      const x = i * (barWidth + gap) + gap / 2;
      const y = canvas.height - barHeight;

      // Create gradient for each bar
      const gradient = ctx.createLinearGradient(x, canvas.height, x, y);
      
      // Color based on frequency position - cyan to magenta spectrum
      const hue = 180 - (i / barCount) * 120; // 180 (cyan) to 320 (magenta)
      const saturation = 80 + (frequencyData[i] / 255) * 20;
      const lightness = 50 + (frequencyData[i] / 255) * 20;

      gradient.addColorStop(0, `hsla(${hue}, ${saturation}%, ${lightness}%, 0.9)`);
      gradient.addColorStop(0.5, `hsla(${hue + 20}, ${saturation}%, ${lightness + 10}%, 0.7)`);
      gradient.addColorStop(1, `hsla(${hue + 40}, ${saturation - 20}%, ${lightness + 20}%, 0.4)`);

      ctx.fillStyle = gradient;

      // Draw rounded bars
      const radius = Math.min(barWidth / 2, 4);
      ctx.beginPath();
      ctx.roundRect(x, y, barWidth, barHeight, [radius, radius, 0, 0]);
      ctx.fill();

      // Add glow effect for high amplitude bars
      if (frequencyData[i] > 180) {
        ctx.shadowColor = `hsl(${hue}, ${saturation}%, ${lightness}%)`;
        ctx.shadowBlur = 15;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    // Add subtle grid lines
    ctx.strokeStyle = "rgba(255, 255, 255, 0.03)";
    ctx.lineWidth = 1;
    for (let i = 1; i < 4; i++) {
      const y = (canvas.height / 4) * i;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }
  }, [frequencyData, isRunning]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[280px] bg-[#050508] rounded-2xl overflow-hidden border border-white/5"
    >
      {/* Label */}
      <span className="absolute top-3 left-4 text-xs font-medium tracking-wider text-[#00f5d4]/70 bg-black/50 px-2 py-1 rounded-md z-10">
        FREQUENCY SPECTRUM
      </span>

      <canvas ref={canvasRef} className="w-full h-full" />

      {/* Subtle corner accents */}
      <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-[#00f5d4]/20 rounded-tl-2xl" />
      <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-[#f72585]/20 rounded-tr-2xl" />
      <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-[#4361ee]/20 rounded-bl-2xl" />
      <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-[#fee440]/20 rounded-br-2xl" />
    </div>
  );
}
