"use client";

import { useState, useRef, useCallback, useEffect } from "react";

export interface AudioMetrics {
  instant: number;
  min: number;
  max: number;
  avg: number;
  duration: string;
}

export interface UseAudioMeterReturn {
  isRunning: boolean;
  metrics: AudioMetrics;
  frequencyData: Uint8Array | null;
  startMeter: () => Promise<void>;
  stopMeter: () => void;
  resetMeter: () => void;
  error: string | null;
}

const SMOOTHING_FACTOR = 0.15;

export function useAudioMeter(): UseAudioMeterReturn {
  const [isRunning, setIsRunning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [metrics, setMetrics] = useState<AudioMetrics>({
    instant: 0,
    min: 0,
    max: 0,
    avg: 0,
    duration: "00:00:00",
  });
  const [frequencyData, setFrequencyData] = useState<Uint8Array | null>(null);

  // Refs for audio processing
  const audioContextRef = useRef<AudioContext | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animationIdRef = useRef<number | null>(null);
  const durationIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);

  // Measurement refs (to avoid state updates in animation loop)
  const minDbRef = useRef(Infinity);
  const maxDbRef = useRef(-Infinity);
  const allDbValuesRef = useRef<number[]>([]);
  const displayedInstantDbRef = useRef(0);

  const cleanup = useCallback(() => {
    if (animationIdRef.current) {
      cancelAnimationFrame(animationIdRef.current);
      animationIdRef.current = null;
    }

    if (durationIntervalRef.current) {
      clearInterval(durationIntervalRef.current);
      durationIntervalRef.current = null;
    }

    if (audioContextRef.current) {
      try {
        audioContextRef.current.close();
      } catch (e) {
        // Ignore close errors
      }
      audioContextRef.current = null;
    }

    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }

    analyserRef.current = null;
  }, []);

  const formatDuration = useCallback((ms: number): string => {
    const date = new Date(ms);
    return date.toISOString().substring(11, 19);
  }, []);

  const processAudio = useCallback(() => {
    if (!analyserRef.current) return;

    const analyser = analyserRef.current;
    const bufferLength = analyser.frequencyBinCount;
    const frequencyArray = new Uint8Array(bufferLength);
    const timeDomainArray = new Uint8Array(bufferLength);

    const loop = () => {
      if (!analyserRef.current) return;

      animationIdRef.current = requestAnimationFrame(loop);

      // Get frequency data for visualization
      analyser.getByteFrequencyData(frequencyArray);
      setFrequencyData(new Uint8Array(frequencyArray));

      // Get time domain data for dB calculation
      analyser.getByteTimeDomainData(timeDomainArray);

      // RMS calculation
      let sum = 0;
      for (let i = 0; i < timeDomainArray.length; i++) {
        const x = (timeDomainArray[i] - 128) / 128.0;
        sum += x * x;
      }
      const rms = Math.sqrt(sum / timeDomainArray.length);

      // Decibel calculation
      let db = 20 * Math.log10(rms);
      let calibratedDb = Math.round(db + 100);
      if (!isFinite(calibratedDb) || calibratedDb < 0) calibratedDb = 0;

      // Smooth display
      displayedInstantDbRef.current +=
        (calibratedDb - displayedInstantDbRef.current) * SMOOTHING_FACTOR;

      // Update statistics
      allDbValuesRef.current.push(calibratedDb);
      if (calibratedDb < minDbRef.current) minDbRef.current = calibratedDb;
      if (calibratedDb > maxDbRef.current) maxDbRef.current = calibratedDb;

      const avg =
        allDbValuesRef.current.reduce((a, b) => a + b, 0) /
        allDbValuesRef.current.length;

      setMetrics((prev) => ({
        ...prev,
        instant: displayedInstantDbRef.current,
        min: minDbRef.current === Infinity ? 0 : minDbRef.current,
        max: maxDbRef.current === -Infinity ? 0 : maxDbRef.current,
        avg: Math.round(avg),
      }));
    };

    loop();
  }, []);

  const startMeter = useCallback(async () => {
    if (isRunning) return;

    try {
      cleanup();
      setError(null);

      const mediaStream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
        },
      });

      mediaStreamRef.current = mediaStream;
      audioContextRef.current = new (window.AudioContext ||
        (window as typeof window & { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      
      const analyser = audioContextRef.current.createAnalyser();
      analyser.fftSize = 512;
      analyserRef.current = analyser;

      const microphone =
        audioContextRef.current.createMediaStreamSource(mediaStream);
      microphone.connect(analyser);

      setIsRunning(true);
      startTimeRef.current = Date.now();

      // Start duration timer
      durationIntervalRef.current = setInterval(() => {
        const diff = Date.now() - startTimeRef.current;
        setMetrics((prev) => ({
          ...prev,
          duration: formatDuration(diff),
        }));
      }, 1000);

      processAudio();
    } catch (err) {
      console.error("Microphone error:", err);
      setError("Microphone access failed. Please allow microphone permissions.");
    }
  }, [isRunning, cleanup, formatDuration, processAudio]);

  const stopMeter = useCallback(() => {
    setIsRunning(false);
    cleanup();
  }, [cleanup]);

  const resetMeter = useCallback(() => {
    stopMeter();

    minDbRef.current = Infinity;
    maxDbRef.current = -Infinity;
    allDbValuesRef.current = [];
    displayedInstantDbRef.current = 0;

    setMetrics({
      instant: 0,
      min: 0,
      max: 0,
      avg: 0,
      duration: "00:00:00",
    });
    setFrequencyData(null);
    setError(null);
  }, [stopMeter]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      cleanup();
    };
  }, [cleanup]);

  return {
    isRunning,
    metrics,
    frequencyData,
    startMeter,
    stopMeter,
    resetMeter,
    error,
  };
}
