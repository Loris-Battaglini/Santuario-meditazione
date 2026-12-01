import { createContext, useContext } from "react";

export interface TimerContextValue {
  minutes: number;
  secondsLeft: number;
  isRunning: boolean;
  changeMinutes: (value: number) => void;
  resetTimer: () => void;
  toggleRunning: () => void;
}

export const TimerContext = createContext<TimerContextValue | null>(null);

export function useTimer() {
  const context = useContext(TimerContext);
  if (context === null) {
    throw new Error("useTimer must be used within a TimerProvider");
  }
  return context;
}
