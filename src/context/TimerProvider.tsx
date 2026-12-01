import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import ciotolaMp3 from "../assets/Freesound/ciotola.mp3";
import { useAudioSettings } from "./AudioSettingsContext";
import { TimerContext } from "./TimerContext";

interface TimerProviderProps {
  children: ReactNode;
}

export function TimerProvider({ children }: TimerProviderProps) {
  const { masterVolume, isMuted } = useAudioSettings();
  const [minutes, setMinutes] = useState(10);
  const [secondsLeft, setSecondsLeft] = useState(10 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const secondsLeftRef = useRef(secondsLeft);
  const endTimeRef = useRef<number | null>(null);
  const audioSettingsRef = useRef({ masterVolume, isMuted });
  const completionAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioSettingsRef.current = { masterVolume, isMuted };
  }, [masterVolume, isMuted]);

  useEffect(() => {
    const audio = new Audio(ciotolaMp3);
    audio.preload = "auto";
    audio.loop = false;
    completionAudioRef.current = audio;

    return () => {
      audio.pause();
      completionAudioRef.current = null;
    };
  }, []);

  const playCompletionSound = useCallback(() => {
    const audio = completionAudioRef.current;
    if (!audio) return;

    const { masterVolume: currentMasterVolume, isMuted: currentlyMuted } =
      audioSettingsRef.current;
    audio.volume = currentlyMuted ? 0 : currentMasterVolume;
    audio.currentTime = 0;
    void audio.play().catch((error: unknown) => {
      console.error("Unable to play meditation timer completion sound", error);
    });
  }, []);

  const completeTimer = useCallback(() => {
    endTimeRef.current = null;
    secondsLeftRef.current = 0;
    setSecondsLeft(0);
    setIsRunning(false);
    playCompletionSound();
  }, [playCompletionSound]);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      const endTime = endTimeRef.current;
      if (endTime === null) return;

      const nextSecondsLeft = Math.max(
        0,
        Math.ceil((endTime - Date.now()) / 1000),
      );
      if (nextSecondsLeft === 0) {
        completeTimer();
        return;
      }

      secondsLeftRef.current = nextSecondsLeft;
      setSecondsLeft(nextSecondsLeft);
    }, 1000);

    return () => clearInterval(interval);
  }, [completeTimer, isRunning]);

  const changeMinutes = useCallback((value: number) => {
    const safeMinutes = Math.max(1, Math.min(180, value || 1));
    endTimeRef.current = null;
    setIsRunning(false);
    setMinutes(safeMinutes);
    secondsLeftRef.current = safeMinutes * 60;
    setSecondsLeft(secondsLeftRef.current);
  }, []);

  const resetTimer = useCallback(() => {
    endTimeRef.current = null;
    setIsRunning(false);
    secondsLeftRef.current = minutes * 60;
    setSecondsLeft(secondsLeftRef.current);
  }, [minutes]);

  const toggleRunning = useCallback(() => {
    if (isRunning) {
      const endTime = endTimeRef.current;
      const remainingSeconds =
        endTime === null
          ? secondsLeftRef.current
          : Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
      if (remainingSeconds === 0) {
        completeTimer();
        return;
      }

      endTimeRef.current = null;
      secondsLeftRef.current = remainingSeconds;
      setSecondsLeft(remainingSeconds);
      setIsRunning(false);
      return;
    }

    if (secondsLeftRef.current === 0) return;
    endTimeRef.current = Date.now() + secondsLeftRef.current * 1000;
    setIsRunning(true);
  }, [completeTimer, isRunning]);

  return (
    <TimerContext.Provider
      value={{
        minutes,
        secondsLeft,
        isRunning,
        changeMinutes,
        resetTimer,
        toggleRunning,
      }}
    >
      {children}
    </TimerContext.Provider>
  );
}
