import { useState, type ReactNode } from 'react';
import { AudioSettingsContext } from './useAudioSettings';

interface AudioSettingsProviderProps {
  children: ReactNode;
}

export function AudioSettingsProvider({ children }: AudioSettingsProviderProps) {
  const [masterVolume, setMasterVolumeState] = useState(1);
  const [isMuted, setIsMuted] = useState(false);

  const setMasterVolume = (value: number) => {
    setMasterVolumeState(value);
    if (value > 0 && isMuted) {
      setIsMuted(false);
    }
  };

  const toggleMute = () => {
    setIsMuted((prev) => !prev);
  };

  return (
    <AudioSettingsContext.Provider
      value={{ masterVolume, isMuted, setMasterVolume, toggleMute }}
    >
      {children}
    </AudioSettingsContext.Provider>
  );
}
