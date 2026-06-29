import { getPhaseDef } from '../../game/phases';

export default function PhaseBar({ phase, progress }) {
  const def = getPhaseDef(phase);

  return (
    <div className="phase-bar" data-tutorial="phase">
      <div className="phase-bar__head">
        <span className="phase-bar__badge">Phase {phase}</span>
        <strong className="phase-bar__name">{def.name}</strong>
        <span className="phase-bar__sub">{def.subtitle}</span>
      </div>
      {progress.next && (
        <div className="phase-bar__track-wrap">
          <div className="phase-bar__track">
            <div className="phase-bar__fill" style={{ width: `${progress.pct}%` }} />
          </div>
          <span className="phase-bar__hint">{progress.label}</span>
        </div>
      )}
      {!progress.next && <span className="phase-bar__max">MAX PHASE</span>}
    </div>
  );
}
