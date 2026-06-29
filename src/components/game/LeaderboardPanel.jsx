import { formatKinb } from '../../game/format';
import { PRESTIGE_MIN_BALANCE, PRESTIGE_MIN_LIFETIME } from '../../game/prestige';

export default function LeaderboardPanel({ entries, playerId }) {
  return (
    <div className="game-side-panel">
      <div className="game-side-panel__header">
        <h2>Leaderboard</h2>
        <p>Local rankings — score by lifetime $KINB earned</p>
      </div>
      {entries.length === 0 ? (
        <p className="game-side-panel__empty">No entries yet. Keep stacking!</p>
      ) : (
        <ol className="lb-list">
          {entries.map((entry, i) => (
            <li
              key={entry.id}
              className={`lb-row${entry.id === playerId ? ' lb-row--you' : ''}`}
            >
              <span className="lb-row__rank">#{i + 1}</span>
              <span className="lb-row__name">{entry.name}</span>
              <span className="lb-row__meta">P{entry.prestige}</span>
              <span className="lb-row__score">{formatKinb(entry.score)}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

export function PrestigePanel({ phase, prestige, lifetimeEarned, balance, canPrestige, onPrestige }) {
  const locked = phase < 2;

  return (
    <div className="game-side-panel">
      <div className="game-side-panel__header">
        <h2>Prestige</h2>
        <p>Reset farm for +20% permanent income per prestige</p>
      </div>

      {locked ? (
        <div className="prestige-locked">
          <span>🔒</span>
          <p>Reach Phase 2 to unlock Prestige</p>
        </div>
      ) : (
        <>
          <div className="prestige-stats">
            <div className="prestige-stat">
              <span>Current</span>
              <strong>P{prestige}</strong>
            </div>
            <div className="prestige-stat">
              <span>Next bonus</span>
              <strong>+{Math.round((prestige + 1) * 20)}% income</strong>
            </div>
            <div className="prestige-stat">
              <span>Total bonus</span>
              <strong>+{Math.round(prestige * 20)}% income</strong>
            </div>
          </div>

          <ul className="prestige-reqs">
            <li className={lifetimeEarned >= PRESTIGE_MIN_LIFETIME ? 'met' : ''}>
              {formatKinb(PRESTIGE_MIN_LIFETIME)} lifetime $KINB
            </li>
            <li className={balance >= PRESTIGE_MIN_BALANCE ? 'met' : ''}>
              {formatKinb(PRESTIGE_MIN_BALANCE)} current balance
            </li>
            <li>Either requirement works</li>
          </ul>

          <button
            type="button"
            className="prestige-btn"
            onClick={onPrestige}
            disabled={!canPrestige}
          >
            {canPrestige ? '♻️ Prestige Now' : 'Requirements not met'}
          </button>
          <p className="prestige-warn">Resets bulls, farm & skills. Keeps achievements & phase.</p>
        </>
      )}
    </div>
  );
}
