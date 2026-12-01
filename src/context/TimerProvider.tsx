import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import campanaTimerMp3 from "../assets/Freesound/campanaTimer.mp3";
import { useAudioSettings } from "./AudioSettingsContext";
import { normalizeTimerDuration, TimerContext } from "./TimerContext";

const COMPLETION_SOUND_MAX_DURATION_MS = 7000;
const COMPLETION_SOUND_FADE_DURATION_MS = 1500;
const COMPLETION_SOUND_FADE_INTERVAL_MS = 50;

interface TimerProviderProps {
  children: ReactNode;
}

export function TimerProvider({ children }: TimerProviderProps) {
  const { masterVolume } = useAudioSettings();
  const [minutes, setMinutes] = useState(10);
  const [seconds, setSeconds] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(10 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const secondsLeftRef = useRef(secondsLeft);
  const endTimeRef = useRef<number | null>(null);
  const masterVolumeRef = useRef(masterVolume);
  const completionAudioRef = useRef<HTMLAudioElement | null>(null);
  const completionSoundIntervalRef =
    useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    masterVolumeRef.current = masterVolume;
  }, [masterVolume]);

  const stopCompletionSound = useCallback(() => {
    if (completionSoundIntervalRef.current !== null) {
      clearInterval(completionSoundIntervalRef.current);
      completionSoundIntervalRef.current = null;
    }

    const audio = completionAudioRef.current;
    if (!audio) return;

    audio.pause();
    audio.currentTime = 0;
    audio.volume = 1;
  }, []);

  useEffect(() => {
    const audio = new Audio(campanaTimerMp3);
    audio.preload = "auto";
    audio.loop = false;
    completionAudioRef.current = audio;

    return () => {
      stopCompletionSound();
      completionAudioRef.current = null;
    };
  }, [stopCompletionSound]);

  const playCompletionSound = useCallback(() => {
    stopCompletionSound();
    const audio = completionAudioRef.current;
    if (!audio) return;

    const initialVolume = masterVolumeRef.current;
    audio.volume = initialVolume;
    audio.currentTime = 0;

    const startedAt = Date.now();
    const fadeStartAt =
      COMPLETION_SOUND_MAX_DURATION_MS -
      COMPLETION_SOUND_FADE_DURATION_MS;
    completionSoundIntervalRef.current = setInterval(() => {
      const elapsed = Date.now() - startedAt;
      if (elapsed >= COMPLETION_SOUND_MAX_DURATION_MS) {
        stopCompletionSound();
        return;
      }

      if (elapsed >= fadeStartAt) {
        const fadeProgress =
          (elapsed - fadeStartAt) / COMPLETION_SOUND_FADE_DURATION_MS;
        audio.volume = initialVolume * (1 - fadeProgress);
      }
    }, COMPLETION_SOUND_FADE_INTERVAL_MS);

    void audio.play().catch((error: unknown) => {
      stopCompletionSound();
      console.error("Unable to play meditation timer completion sound", error);
    });
  }, [stopCompletionSound]);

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

  const changeDuration = useCallback(
    (minuteValue: number, secondValue: number) => {
      const duration = normalizeTimerDuration(minuteValue, secondValue);
      endTimeRef.current = null;
      setIsRunning(false);
      setMinutes(duration.minutes);
      setSeconds(duration.seconds);
      secondsLeftRef.current = duration.minutes * 60 + duration.seconds;
      setSecondsLeft(secondsLeftRef.current);
    },
    [],
  );

  const resetTimer = useCallback(() => {
    endTimeRef.current = null;
    setIsRunning(false);
    secondsLeftRef.current = minutes * 60 + seconds;
    setSecondsLeft(secondsLeftRef.current);
  }, [minutes, seconds]);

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

    const remainingSeconds =
      secondsLeftRef.current === 0
        ? minutes * 60 + seconds
        : secondsLeftRef.current;
    if (remainingSeconds === 0) return;

    secondsLeftRef.current = remainingSeconds;
    setSecondsLeft(remainingSeconds);
    endTimeRef.current = Date.now() + remainingSeconds * 1000;
    setIsRunning(true);
  }, [completeTimer, isRunning, minutes, seconds]);

  return (
    <TimerContext.Provider
      value={{
        minutes,
        seconds,
        secondsLeft,
        isRunning,
        changeDuration,
        resetTimer,
        toggleRunning,
      }}
    >
      {children}
    </TimerContext.Provider>
  );
}
