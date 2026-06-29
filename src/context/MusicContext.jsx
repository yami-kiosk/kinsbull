import { createContext, useContext } from 'react';
import { useMusicPlayer } from '../hooks/useMusicPlayer';
import { useSettings } from './SettingsContext';

const MusicContext = createContext(null);

export function MusicProvider({ children }) {
  const { settings } = useSettings();
  const player = useMusicPlayer(settings.music);
  return <MusicContext.Provider value={player}>{children}</MusicContext.Provider>;
}

export function useMusic() {
  const ctx = useContext(MusicContext);
  if (!ctx) throw new Error('useMusic must be used within MusicProvider');
  return ctx;
}
