import { useState } from 'react';
import SkillTree from '../SkillTree';
import AchievementsPanel from './AchievementsPanel';
import LeaderboardPanel, { PrestigePanel } from './LeaderboardPanel';

const TABS = [
  { id: 'skills', label: '⚡ Skills' },
  { id: 'achievements', label: '🏆 Achi' },
  { id: 'rank', label: '📊 Rank' },
  { id: 'prestige', label: '♻️ Prestige' },
];

export default function GameSidePanel({
  tab: controlledTab,
  onTabChange,
  skills,
  balance,
  onBuySkill,
  achievements,
  leaderboard,
  playerId,
  phase,
  prestige,
  lifetimeEarned,
  canPrestige,
  onPrestige,
}) {
  const [internalTab, setInternalTab] = useState('skills');
  const tab = controlledTab ?? internalTab;
  const setTab = onTabChange ?? setInternalTab;

  const achCount = achievements.length;

  return (
    <aside className="game-panel game-panel--side" data-tutorial="skills">
      <nav className="game-side-tabs">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`game-side-tab${tab === t.id ? ' game-side-tab--active' : ''}${t.id === 'prestige' && phase < 2 ? ' game-side-tab--locked' : ''}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
            {t.id === 'achievements' && achCount > 0 && (
              <span className="game-side-tab__badge">{achCount}</span>
            )}
          </button>
        ))}
      </nav>

      <div className="game-panel__body">
        {tab === 'skills' && (
          <SkillTree skills={skills} balance={balance} onBuySkill={onBuySkill} />
        )}
        {tab === 'achievements' && <AchievementsPanel unlockedIds={achievements} />}
        {tab === 'rank' && <LeaderboardPanel entries={leaderboard} playerId={playerId} />}
        {tab === 'prestige' && (
          <PrestigePanel
            phase={phase}
            prestige={prestige}
            lifetimeEarned={lifetimeEarned}
            balance={balance}
            canPrestige={canPrestige}
            onPrestige={onPrestige}
          />
        )}
      </div>
    </aside>
  );
}
