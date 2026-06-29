import { useEffect } from 'react';
import { useMusic } from '../context/MusicContext';
import { useSettings } from '../context/SettingsContext';
import '../styles/music-player.css';

export default function MusicPlayer() {
  const { audioRef, currentTrack, isPlaying, togglePlay, nextTrack } = useMusic();
  const { settings } = useSettings();

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!settings.music) {
      audio.pause();
    }
  }, [settings.music, audioRef]);

  if (!settings.music) return null;

  return (
    <div className="music-player music-player--floating" onClick={(e) => e.stopPropagation()}>
      <audio ref={audioRef} src={currentTrack.src} preload="auto" />

      <span className="music-player__label">🎵</span>

      <button
        type="button"
        className="music-player__btn"
        onClick={togglePlay}
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
        title={isPlaying ? 'Pause' : 'Play'}
      >
        {isPlaying ? '⏸' : '▶'}
      </button>

      <span className="music-player__track" title={currentTrack.name}>
        {currentTrack.name}
      </span>

      <button
        type="button"
        className="music-player__btn"
        onClick={nextTrack}
        aria-label="Next track"
        title="Next"
      >
        ⏭
      </button>
    </div>
  );
}
