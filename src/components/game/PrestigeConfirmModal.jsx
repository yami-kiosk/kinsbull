export default function PrestigeConfirmModal({ open, prestige, onConfirm, onCancel }) {
  if (!open) return null;

  const nextBonus = (prestige + 1) * 20;

  return (
    <div className="game-modal-overlay" onClick={onCancel} role="presentation">
      <div
        className="game-modal game-modal--prestige"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="prestige-modal-title"
      >
        <span className="game-modal__eyebrow game-modal__eyebrow--purple">Prestige</span>
        <h2 id="prestige-modal-title" className="game-modal__title game-modal__title--purple">
          Reset &amp; Ascend?
        </h2>

        <ul className="game-modal__list">
          <li className="game-modal__list-item game-modal__list-item--lose">
            Resets bulls, farm level &amp; skills
          </li>
          <li className="game-modal__list-item game-modal__list-item--keep">
            Keeps achievements, phase &amp; lifetime earnings
          </li>
          <li className="game-modal__list-item game-modal__list-item--bonus">
            +{nextBonus}% permanent income forever
          </li>
        </ul>

        <p className="game-modal__sub">
          P{prestige} → P{prestige + 1} · This cannot be undone
        </p>

        <div className="game-modal__actions">
          <button type="button" className="btn btn-outline game-modal__action" onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className="btn btn-primary game-modal__action game-modal__action--purple" onClick={onConfirm}>
            ♻️ Prestige Now
          </button>
        </div>
      </div>
    </div>
  );
}
