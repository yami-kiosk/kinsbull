export const SETTINGS_KEY = 'kinsbull-settings';
export const TUTORIAL_KEY = 'kinsbull-tutorial-done';

export const DEFAULT_SETTINGS = {
  music: true,
  sfx: true,
  reduceMotion: false,
};

export function loadSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(settings) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

export function isTutorialDone() {
  return localStorage.getItem(TUTORIAL_KEY) === '1';
}

export function markTutorialDone() {
  localStorage.setItem(TUTORIAL_KEY, '1');
}

export function resetTutorialFlag() {
  localStorage.removeItem(TUTORIAL_KEY);
}

export function applyReduceMotion(on) {
  document.documentElement.classList.toggle('reduce-motion', on);
}
