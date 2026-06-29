import { useCallback, useEffect, useState } from 'react';
import { TUTORIAL_STEPS } from '../../game/tutorialSteps';

export default function GameTutorial({ open, onFinish }) {
  const [step, setStep] = useState(0);
  const [rect, setRect] = useState(null);

  const current = TUTORIAL_STEPS[step];
  const isLast = step >= TUTORIAL_STEPS.length - 1;

  const measure = useCallback(() => {
    if (!open || !current) return;
    const el = document.querySelector(current.target);
    if (!el) {
      setRect(null);
      return;
    }
    const r = el.getBoundingClientRect();
    setRect({
      top: r.top,
      left: r.left,
      width: r.width,
      height: r.height,
    });
  }, [open, current]);

  useEffect(() => {
    if (!open) {
      setStep(0);
      setRect(null);
      return undefined;
    }
    measure();
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', measure, true);
    const id = setInterval(measure, 400);
    return () => {
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', measure, true);
      clearInterval(id);
    };
  }, [open, step, measure]);

  if (!open || !current) return null;

  const pad = 8;
  const spotlight = rect
    ? {
        top: rect.top - pad,
        left: rect.left - pad,
        width: rect.width + pad * 2,
        height: rect.height + pad * 2,
      }
    : null;

  const position =
    current.id === 'skills' && window.innerWidth < 720 ? 'top' : current.position;

  const tooltipStyle = spotlight ? getTooltipStyle(spotlight, position) : {
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
  };

  const handleNext = () => {
    if (isLast) onFinish();
    else setStep((s) => s + 1);
  };

  return (
    <div className="game-tutorial" role="dialog" aria-modal="true" aria-label="Game tutorial">
      {spotlight && (
        <div
          className="game-tutorial__spotlight"
          style={{
            top: spotlight.top,
            left: spotlight.left,
            width: spotlight.width,
            height: spotlight.height,
          }}
        />
      )}

      <div className="game-tutorial__tooltip" style={tooltipStyle}>
        <span className="game-tutorial__step">
          {step + 1} / {TUTORIAL_STEPS.length}
        </span>
        <h3 className="game-tutorial__title">{current.title}</h3>
        <p className="game-tutorial__body">{current.body}</p>
        <div className="game-tutorial__actions">
          <button type="button" className="game-tutorial__skip" onClick={onFinish}>
            Skip
          </button>
          <button type="button" className="btn btn-primary game-tutorial__next" onClick={handleNext}>
            {isLast ? 'Got it!' : 'Next →'}
          </button>
        </div>
      </div>
    </div>
  );
}

function getTooltipStyle(spotlight, position) {
  const gap = 14;
  const style = { position: 'fixed' };

  if (position === 'bottom') {
    style.top = spotlight.top + spotlight.height + gap;
    style.left = spotlight.left + spotlight.width / 2;
    style.transform = 'translateX(-50%)';
  } else if (position === 'top') {
    style.bottom = window.innerHeight - spotlight.top + gap;
    style.left = spotlight.left + spotlight.width / 2;
    style.transform = 'translateX(-50%)';
  } else if (position === 'left') {
    style.top = spotlight.top + spotlight.height / 2;
    style.right = window.innerWidth - spotlight.left + gap;
    style.transform = 'translateY(-50%)';
    style.maxWidth = '260px';
  } else {
    style.top = spotlight.top + spotlight.height + gap;
    style.left = spotlight.left;
  }

  return style;
}
