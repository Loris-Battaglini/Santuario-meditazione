import { createContext, useContext } from "react";

export interface TimerContextValue {
  minutes: number;
  seconds: number;
  secondsLeft: number;
  isRunning: boolean;
  changeDuration: (minutes: number, seconds: number) => void;
  resetTimer: () => void;
  toggleRunning: () => void;
}

export const TimerContext = createContext<TimerContextValue | null>(null);

export function normalizeTimerDuration(minutes: number, seconds: number) {
  const normalizedMinutes = Math.min(
    180,
    Math.max(0, Number.isFinite(minutes) ? Math.round(minutes) : 0),
  );
  let normalizedSeconds = Math.min(
    59,
    Math.max(0, Number.isFinite(seconds) ? Math.round(seconds) : 0),
  );

  if (normalizedMinutes === 0 && normalizedSeconds === 0) {
    normalizedSeconds = 1;
  }

  return { minutes: normalizedMinutes, seconds: normalizedSeconds };
}

export function useTimer() {
  const context = useContext(TimerContext);
  if (context === null) {
    throw new Error("useTimer must be used within a TimerProvider");
  }
  return context;
}
