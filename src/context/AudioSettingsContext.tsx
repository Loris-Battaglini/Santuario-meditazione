import { createContext, useContext, useState, type ReactNode } from 'react';

export interface AudioSettingsContextValue {
  masterVolume: number;
  isMuted: boolean;
  setMasterVolume: (value: number) => void;
  toggleMute: () => void;
}

export const AudioSettingsContext = createContext<AudioSettingsContextValue | null>(null);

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

export function useAudioSettings(): AudioSettingsContextValue {
  const context = useContext(AudioSettingsContext);
  if (context === null) {
    throw new Error('useAudioSettings must be used within an AudioSettingsProvider');
  }
  return context;
}
