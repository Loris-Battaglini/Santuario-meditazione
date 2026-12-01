import { useState } from "react";
import styled from "styled-components";
import { normalizeTimerDuration, useTimer } from "../context/TimerContext";
import { theme } from "../style/theme";

const TimerBox = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.25rem;
  width: min(100%, 22rem);
  padding: 1.75rem;
  background-color: ${theme.colors.secondary};
  border: 0.0625rem solid ${theme.colors.border};
  border-radius: 1rem;
  box-shadow: 0 0.5rem 1.5rem rgba(0, 0, 0, 0.2);

  label {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    color: ${theme.colors.testoSecondary};
  }

  input {
    width: 4.5rem;
    padding: 0.4rem 0.5rem;
    color: ${theme.colors.text};
    text-align: center;
    background-color: ${theme.colors.primary};
    border: 0.0625rem solid ${theme.colors.border};
    border-radius: 0.375rem;
    font: inherit;
  }

  button {
    padding: 0.55rem 1rem;
    color: ${theme.colors.text};
    background-color: ${theme.colors.primary};
    border: 0.0625rem solid ${theme.colors.border};
    border-radius: 0.375rem;
    transition:
      border-color 150ms ease,
      color 150ms ease;

    &:hover {
      color: ${theme.colors.accent};
      border-color: ${theme.colors.accent};
    }
  }
`;

const Display = styled.div`
  font-family: ${theme.fonts.primary};
  font-size: clamp(2.5rem, 8vw, 3.25rem);
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: 0.06em;
  font-variant-numeric: tabular-nums;
  color: ${theme.colors.iconaETimer};
`;

const Controls = styled.div`
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
  justify-content: center;
`;

const DurationInputs = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
`;

function formatTime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function Timer() {
  const {
    minutes,
    seconds,
    secondsLeft,
    isRunning,
    changeDuration,
    resetTimer,
    toggleRunning,
  } = useTimer();
  const [minutesInput, setMinutesInput] = useState(String(minutes));
  const [secondsInput, setSecondsInput] = useState(String(seconds));

  function normalizeDurationInput() {
    const duration = normalizeTimerDuration(
      Number(minutesInput),
      Number(secondsInput),
    );

    setMinutesInput(String(duration.minutes));
    setSecondsInput(String(duration.seconds));
    if (duration.minutes !== minutes || duration.seconds !== seconds) {
      changeDuration(duration.minutes, duration.seconds);
    }

    return duration;
  }

  function handleToggleRunning() {
    if (!isRunning) {
      normalizeDurationInput();
    }
    toggleRunning();
  }

  function handleReset() {
    const duration = normalizeDurationInput();
    if (duration.minutes === minutes && duration.seconds === seconds) {
      resetTimer();
    }
  }

  function handleDurationBlur() {
    normalizeDurationInput();
  }

  return (
    <TimerBox>
      <DurationInputs>
        <label>
          Durata (minuti):{" "}
          <input
            type="number"
            min={0}
            max={180}
            step={1}
            value={minutesInput}
            disabled={isRunning}
            onChange={(e) => setMinutesInput(e.target.value)}
            onBlur={handleDurationBlur}
          />
        </label>
        <label>
          Secondi:{" "}
          <input
            type="number"
            min={0}
            max={59}
            step={1}
            value={secondsInput}
            disabled={isRunning}
            onChange={(e) => setSecondsInput(e.target.value)}
            onBlur={handleDurationBlur}
          />
        </label>
      </DurationInputs>

      <Display>{formatTime(secondsLeft)}</Display>

      <Controls>
        <button type="button" onClick={handleToggleRunning}>
          {isRunning ? "Pausa" : "Avvia"}
        </button>
        <button type="button" onClick={handleReset}>
          Azzera
        </button>
      </Controls>
    </TimerBox>
  );
}
