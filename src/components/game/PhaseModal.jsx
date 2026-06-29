export default function PhaseModal({ modal, onDismiss }) {
  if (!modal) return null;

  return (
    <div className="game-modal-overlay" onClick={onDismiss} role="presentation">
      <div className="game-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <span className="game-modal__eyebrow">Phase Up!</span>
        <h2 className="game-modal__title">Phase {modal.phase}</h2>
        <p className="game-modal__name">{modal.name}</p>
        <p className="game-modal__sub">{modal.subtitle}</p>
        <button type="button" className="btn btn-primary game-modal__btn" onClick={onDismiss}>
          Let&apos;s Grow!
        </button>
      </div>
    </div>
  );
}
