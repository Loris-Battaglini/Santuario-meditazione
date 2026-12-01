import { createContext, useContext } from 'react';

export interface AudioSettingsContextValue {
  masterVolume: number;
  isMuted: boolean;
  setMasterVolume: (value: number) => void;
  toggleMute: () => void;
}

export const AudioSettingsContext =
  createContext<AudioSettingsContextValue | null>(null);

export function useAudioSettings(): AudioSettingsContextValue {
  const context = useContext(AudioSettingsContext);
  if (context === null) {
    throw new Error(
      'useAudioSettings must be used within an AudioSettingsProvider',
    );
  }
  return context;
}
