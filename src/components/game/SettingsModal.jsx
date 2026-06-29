import { useState } from 'react';
import { useSettings } from '../../context/SettingsContext';

function SettingToggle({ label, description, checked, onChange }) {
  return (
    <label className="setting-row">
      <span className="setting-row__text">
        <strong>{label}</strong>
        <span>{description}</span>
      </span>
      <input
        type="checkbox"
        className="setting-row__input"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span className="setting-row__switch" aria-hidden="true" />
    </label>
  );
}

export default function SettingsModal({ open, onClose, onWipeSave }) {
  const { settings, updateSetting, replayTutorial } = useSettings();
  const [wipeOpen, setWipeOpen] = useState(false);
  const [wipeText, setWipeText] = useState('');

  if (!open) return null;

  const handleWipe = () => {
    if (wipeText !== 'RESET') return;
    setWipeOpen(false);
    setWipeText('');
    onWipeSave();
    onClose();
  };

  return (
    <>
      <div className="game-modal-overlay" onClick={onClose} role="presentation">
        <div
          className="game-modal game-modal--settings"
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-labelledby="settings-title"
        >
          <span className="game-modal__eyebrow">Options</span>
          <h2 id="settings-title" className="game-modal__title game-modal__title--settings">
            Settings
          </h2>

          <div className="settings-list">
            <SettingToggle
              label="Music"
              description="Background tracks"
              checked={settings.music}
              onChange={(v) => updateSetting('music', v)}
            />
            <SettingToggle
              label="Sound FX"
              description="Tap, upgrade & prestige sounds"
              checked={settings.sfx}
              onChange={(v) => updateSetting('sfx', v)}
            />
            <SettingToggle
              label="Reduce motion"
              description="Less animation & transitions"
              checked={settings.reduceMotion}
              onChange={(v) => updateSetting('reduceMotion', v)}
            />
          </div>

          <button
            type="button"
            className="settings-replay"
            onClick={() => {
              replayTutorial();
              onClose();
            }}
          >
            📖 Replay tutorial
          </button>

          <button type="button" className="settings-wipe" onClick={() => setWipeOpen(true)}>
            🗑 Wipe save
          </button>

          <button type="button" className="btn btn-outline game-modal__btn settings-close" onClick={onClose}>
            Close
          </button>
        </div>
      </div>

      {wipeOpen && (
        <div className="game-modal-overlay game-modal-overlay--top" role="presentation">
          <div className="game-modal game-modal--wipe" role="dialog" aria-modal="true">
            <h2 className="game-modal__title game-modal__title--settings">Wipe Save?</h2>
            <p className="game-modal__sub">
              Deletes all progress locally. Type <strong>RESET</strong> to confirm.
            </p>
            <input
              type="text"
              className="settings-wipe-input"
              value={wipeText}
              onChange={(e) => setWipeText(e.target.value.toUpperCase())}
              placeholder="RESET"
              autoComplete="off"
            />
            <div className="game-modal__actions">
              <button type="button" className="btn btn-outline game-modal__action" onClick={() => setWipeOpen(false)}>
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-primary game-modal__action settings-wipe-confirm"
                onClick={handleWipe}
                disabled={wipeText !== 'RESET'}
              >
                Wipe Save
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
