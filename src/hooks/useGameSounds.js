import { useCallback, useEffect, useRef } from 'react';
import { useSettings } from '../context/SettingsContext';

const FART_SRC = '/music/fart.mp3';
const MOAN_SRC = '/music/moan.mp3';

const MOAN_SFX = new Set(['upgrade', 'achievement', 'prestige']);

export function useGameSounds() {
  const { settings } = useSettings();
  const unlockedRef = useRef(false);
  const sfxEnabled = settings.sfx;

  const playClip = useCallback(
    (src, volume) => {
      if (!sfxEnabled || !unlockedRef.current) return;
      const audio = new Audio(src);
      audio.volume = volume;
      audio.play().catch(() => {});
    },
    [sfxEnabled],
  );

  const play = useCallback(
    (name) => {
      if (name === 'tap') {
        playClip(FART_SRC, 0.85);
        return;
      }
      if (MOAN_SFX.has(name)) {
        playClip(MOAN_SRC, 0.75);
      }
    },
    [playClip],
  );

  const unlock = useCallback(() => {
    unlockedRef.current = true;
  }, []);

  return { play, unlock };
}
