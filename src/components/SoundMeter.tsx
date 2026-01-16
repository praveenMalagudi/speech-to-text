"use client";

import { useState, useCallback } from "react";
import { useAudioMeter } from "@/hooks/useAudioMeter";
import { DecibelDisplay } from "./DecibelDisplay";
import { MetricsCard } from "./MetricsCard";
import { FrequencyGraph } from "./FrequencyGraph";
import { ControlButton } from "./ControlButton";
import { Toast } from "./Toast";

export function SoundMeter() {
  const {
    isRunning,
    metrics,
    frequencyData,
    startMeter,
    stopMeter,
    resetMeter,
    error,
  } = useAudioMeter();

  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
    visible: boolean;
  }>({
    message: "",
    type: "success",
    visible: false,
  });

  const showToast = useCallback(
    (message: string, type: "success" | "error" = "success") => {
      setToast({ message, type, visible: true });
    },
    []
  );

  const handleStart = async () => {
    await startMeter();
  };

  const handleStop = () => {
    stopMeter();
    showToast("Meter stopped", "success");
  };

  const handleReset = () => {
    resetMeter();
    showToast("Meter reset", "success");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 sm:p-8">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gradient mb-4">
            Sound Level Meter
          </h1>
          <p className="text-white/40 text-lg">
            Real-time audio analysis and frequency visualization
          </p>
        </header>

        {/* Main Card */}
        <div className="glass-card rounded-3xl p-6 sm:p-10">
          {/* Status Indicator */}
          <div className="flex justify-center mb-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
              <span
                className={`
                  w-2 h-2 rounded-full transition-all duration-300
                  ${
                    isRunning
                      ? "bg-[#00f5d4] shadow-[0_0_10px_#00f5d4] animate-pulse"
                      : "bg-white/20"
                  }
                `}
              />
              <span className="text-sm text-white/50">
                {isRunning ? "Measuring..." : "Ready to measure"}
              </span>
            </div>
          </div>

          {/* Decibel Display */}
          <DecibelDisplay value={metrics.instant} isRunning={isRunning} />

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 my-8">
            <MetricsCard
              label="Minimum"
              value={isRunning || metrics.min > 0 ? `${metrics.min.toFixed(1)}` : "--"}
              accentColor="blue"
            />
            <MetricsCard
              label="Maximum"
              value={isRunning || metrics.max > 0 ? `${metrics.max.toFixed(1)}` : "--"}
              accentColor="magenta"
            />
            <MetricsCard
              label="Average"
              value={isRunning || metrics.avg > 0 ? `${metrics.avg.toFixed(1)}` : "--"}
              accentColor="yellow"
            />
            <MetricsCard
              label="Duration"
              value={metrics.duration}
              accentColor="cyan"
            />
          </div>

          {/* Frequency Graph */}
          <FrequencyGraph frequencyData={frequencyData} isRunning={isRunning} />

          {/* Control Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {!isRunning ? (
              <ControlButton variant="start" onClick={handleStart}>
                Start Meter
              </ControlButton>
            ) : (
              <ControlButton variant="stop" onClick={handleStop}>
                Stop Meter
              </ControlButton>
            )}
            <ControlButton variant="reset" onClick={handleReset}>
              Reset
            </ControlButton>
          </div>

          {/* Error Display */}
          {error && (
            <div className="mt-6 p-4 rounded-xl bg-[#f72585]/10 border border-[#f72585]/20 text-[#f72585] text-center">
              {error}
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="text-center mt-8 text-white/20 text-sm">
          Built with Next.js, React & Web Audio API
        </footer>
      </div>

      {/* Toast Notification */}
      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.visible}
        onClose={() => setToast((prev) => ({ ...prev, visible: false }))}
      />
    </div>
  );
}
