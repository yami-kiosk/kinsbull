import { useCallback, useEffect, useRef, useState } from 'react';
import { MUSIC_TRACKS } from '../game/musicTracks';

export function useMusicPlayer(musicEnabled = true) {
  const audioRef = useRef(null);
  const resumeAfterChange = useRef(false);
  const userPaused = useRef(false);
  const isInitialMount = useRef(true);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const currentTrack = MUSIC_TRACKS[trackIndex];

  const tryPlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || userPaused.current || !musicEnabled) return false;
    try {
      await audio.play();
      return true;
    } catch {
      return false;
    }
  }, [musicEnabled]);

  const loadAndMaybePlay = useCallback(
    async (resume) => {
      const audio = audioRef.current;
      if (!audio || !musicEnabled) return;
      audio.load();
      if (!resume || userPaused.current) return;
      await tryPlay();
    },
    [tryPlay, musicEnabled],
  );

  const togglePlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      userPaused.current = true;
      audio.pause();
      return;
    }

    userPaused.current = false;
    await tryPlay();
  }, [tryPlay]);

  const nextTrack = useCallback(() => {
    const audio = audioRef.current;
    resumeAfterChange.current = !audio?.paused;
    setTrackIndex((i) => (i + 1) % MUSIC_TRACKS.length);
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onEnded = () => {
      resumeAfterChange.current = true;
      setTrackIndex((i) => (i + 1) % MUSIC_TRACKS.length);
    };
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    audio.addEventListener('ended', onEnded);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);

    return () => {
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
    };
  }, []);

  useEffect(() => {
    const resume = resumeAfterChange.current || isInitialMount.current;
    isInitialMount.current = false;
    resumeAfterChange.current = false;
    loadAndMaybePlay(resume);
  }, [trackIndex, loadAndMaybePlay]);

  useEffect(() => {
    const unlock = (e) => {
      if (!musicEnabled) return;
      if (e.target.closest('.music-player')) return;
      if (userPaused.current) return;
      const audio = audioRef.current;
      if (!audio || !audio.paused) return;
      tryPlay();
    };

    document.addEventListener('click', unlock);
    document.addEventListener('touchstart', unlock);
    return () => {
      document.removeEventListener('click', unlock);
      document.removeEventListener('touchstart', unlock);
    };
  }, [tryPlay, musicEnabled]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!musicEnabled) audio.pause();
  }, [musicEnabled]);

  return {
    audioRef,
    currentTrack,
    isPlaying,
    togglePlay,
    nextTrack,
  };
}
