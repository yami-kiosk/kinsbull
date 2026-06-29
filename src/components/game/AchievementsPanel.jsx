import { ACHIEVEMENTS } from '../../game/achievements';

export default function AchievementsPanel({ unlockedIds }) {
  const unlocked = new Set(unlockedIds);

  return (
    <div className="game-side-panel">
      <div className="game-side-panel__header">
        <h2>Achievements</h2>
        <p>
          {unlocked.size}/{ACHIEVEMENTS.length} unlocked — permanent bonuses stack
        </p>
      </div>
      <div className="game-side-panel__list">
        {ACHIEVEMENTS.map((ach) => {
          const done = unlocked.has(ach.id);
          const rewardLabel =
            ach.reward.type === 'kinb'
              ? `+${ach.reward.value} $KINB`
              : ach.reward.type === 'income'
                ? `+${Math.round(ach.reward.value * 100)}% income`
                : `+${Math.round(ach.reward.value * 100)}% tap`;

          return (
            <div key={ach.id} className={`ach-card${done ? ' ach-card--done' : ''}`}>
              <span className="ach-card__icon">{ach.icon}</span>
              <div className="ach-card__body">
                <strong>{ach.name}</strong>
                <p>{ach.description}</p>
                <span className="ach-card__reward">{rewardLabel}</span>
              </div>
              <span className="ach-card__status">{done ? '✓' : '🔒'}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
