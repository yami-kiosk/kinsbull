import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useIdleGame } from '../game/useIdleGame';
import { useGameSounds } from '../hooks/useGameSounds';
import { useSettings } from '../context/SettingsContext';
import { formatKinb } from '../game/format';
import Header from '../components/Header';
import Footer from '../components/Footer';
import GameSidePanel from '../components/game/GameSidePanel';
import PhaseBar from '../components/game/PhaseBar';
import PhaseModal from '../components/game/PhaseModal';
import PrestigeConfirmModal from '../components/game/PrestigeConfirmModal';
import SettingsModal from '../components/game/SettingsModal';
import GameTutorial from '../components/game/GameTutorial';
import { ToastStack } from '../components/game/ToastStack';
import bullImg from '../bulll.png';
import '../styles/game.css';

export default function GamePage() {
  const sounds = useGameSounds();
  const game = useIdleGame(sounds);
  const { tutorialOpen, tutorialReady, finishTutorial } = useSettings();
  const [prestigeModalOpen, setPrestigeModalOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const visibleBulls = Math.min(game.bulls, 10);
  const extraBulls = game.bulls - visibleBulls;

  useEffect(() => {
    const unlock = () => {
      sounds.unlock();
      document.removeEventListener('click', unlock);
      document.removeEventListener('keydown', unlock);
    };
    document.addEventListener('click', unlock);
    document.addEventListener('keydown', unlock);
    return () => {
      document.removeEventListener('click', unlock);
      document.removeEventListener('keydown', unlock);
    };
  }, [sounds]);

  useEffect(() => {
    if (!prestigeModalOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setPrestigeModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [prestigeModalOpen]);

  const handlePrestigeClick = () => {
    if (!game.canPrestige) return;
    setPrestigeModalOpen(true);
  };

  const handlePrestigeConfirm = () => {
    setPrestigeModalOpen(false);
    game.doPrestige();
  };

  if (!game.hydrated || !tutorialReady) {
    return (
      <div className="landing landing--game">
        <Header />
        <main className="game-main game-main--loading">
          <span className="game-loading">Loading herd...</span>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="landing landing--game">
      <Header />

      <ToastStack toasts={game.toasts} onDismiss={game.dismissToast} />
      <PhaseModal modal={game.phaseModal} onDismiss={game.dismissPhaseModal} />
      <PrestigeConfirmModal
        open={prestigeModalOpen}
        prestige={game.prestige}
        onConfirm={handlePrestigeConfirm}
        onCancel={() => setPrestigeModalOpen(false)}
      />
      <SettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        onWipeSave={game.resetProgress}
      />
      <GameTutorial open={tutorialOpen} onFinish={finishTutorial} />

      <main className="game-main">
        <div className="game-topbar">
          <button
            type="button"
            className="game-settings-btn"
            onClick={() => setSettingsOpen(true)}
            aria-label="Open settings"
          >
            ⚙️ Settings
          </button>
        </div>

        <div className="game-layout">
          <section className="game-panel game-panel--farm">
            <div className="game-hud">
              <div className="game-stat game-stat--primary">
                <span className="game-stat__label">$KINB</span>
                <span className="game-stat__value">{formatKinb(game.balance)}</span>
              </div>
              <div className="game-stat">
                <span className="game-stat__label">Per sec</span>
                <span className="game-stat__value game-stat__value--cyan">+{formatKinb(game.rate)}</span>
              </div>
              <div className="game-stat">
                <span className="game-stat__label">Bulls</span>
                <span className="game-stat__value">{game.bulls}</span>
              </div>
              <div className="game-stat">
                <span className="game-stat__label">{game.prestige > 0 ? 'Prestige' : 'Farm'}</span>
                <span className="game-stat__value">
                  {game.prestige > 0 ? `P${game.prestige}` : `Lv.${game.upgradeLevel}`}
                </span>
              </div>
            </div>

            <PhaseBar phase={game.phase} progress={game.phaseProgress} />

            {game.offlineEarned > 0 && (
              <div className="game-offline">
                <span>While you were away: +{formatKinb(game.offlineEarned)} $KINB</span>
                <button type="button" className="game-offline__dismiss" onClick={game.dismissOffline}>
                  ✕
                </button>
              </div>
            )}

            <button
              type="button"
              className={`game-farm${game.tapPulse ? ' game-farm--tap' : ''}`}
              onClick={game.tapBull}
              aria-label="Tap bull for bonus"
              data-tutorial="tap"
            >
              <div className="game-farm__ground" />
              <div className="game-farm__bulls">
                {Array.from({ length: visibleBulls }, (_, i) => (
                  <span
                    key={i}
                    className="game-bull"
                    style={{ animationDelay: `${i * 0.35}s` }}
                  >
                    <img src={bullImg} alt="Bull" className="game-bull__img" draggable={false} />
                  </span>
                ))}
                {extraBulls > 0 && <span className="game-bull-more">+{extraBulls}</span>}
              </div>
              <span className="game-farm__hint">TAP THE HERD</span>
            </button>

            <div className="game-actions">
              <button
                type="button"
                className="game-action"
                onClick={game.buyBull}
                disabled={!game.canBuyBull}
                data-tutorial="buy"
              >
                <span className="game-action__icon">
                  <img src={bullImg} alt="" className="game-action__bull-img" draggable={false} />
                </span>
                <span className="game-action__body">
                  <strong>Buy Bull</strong>
                  <span>{formatKinb(game.nextBullCost)} $KINB</span>
                </span>
              </button>

              <button
                type="button"
                className="game-action game-action--upgrade"
                onClick={game.buyUpgrade}
                disabled={!game.canUpgrade}
              >
                <span className="game-action__icon">⚡</span>
                <span className="game-action__body">
                  <strong>Upgrade Farm</strong>
                  <span>{formatKinb(game.nextUpgradeCost)} $KINB · x2</span>
                </span>
              </button>
            </div>

            <Link to="/" className="game-back">
              ← Back to Home
            </Link>
          </section>

          <GameSidePanel
            skills={game.skills}
            balance={game.balance}
            onBuySkill={game.buySkill}
            achievements={game.achievements}
            leaderboard={game.leaderboard}
            playerId={game.playerId}
            phase={game.phase}
            prestige={game.prestige}
            lifetimeEarned={game.lifetimeEarned}
            canPrestige={game.canPrestige}
            onPrestige={handlePrestigeClick}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
