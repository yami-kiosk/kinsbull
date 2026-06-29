export const BASE_BULL_COST = 10;
export const BULL_COST_MULT = 1.15;
export const BASE_INCOME_PER_BULL = 1;
export const UPGRADE_BASE_COST = 100;
export const UPGRADE_COST_MULT = 5;
export const UPGRADE_INCOME_MULT = 2;
export const OFFLINE_CAP_MS = 4 * 60 * 60 * 1000;
export const SAVE_KEY = 'kinsbull-idle-save';
export const SAVE_VERSION = 2;
export const TICK_MS = 1000;

export const INITIAL_STATE = {
  balance: 10,
  bulls: 1,
  upgradeLevel: 0,
  skills: {},
  lastTick: Date.now(),
};

export function bullCost(bulls) {
  return Math.floor(BASE_BULL_COST * BULL_COST_MULT ** (bulls - 1));
}

export function upgradeCost(level) {
  return Math.floor(UPGRADE_BASE_COST * UPGRADE_COST_MULT ** level);
}

export function incomePerSec(bulls, upgradeLevel, skills = {}) {
  const base = bulls * BASE_INCOME_PER_BULL * UPGRADE_INCOME_MULT ** upgradeLevel;
  const pump = 1 + (skills.bullPump ?? 0) * 0.15;
  const herd = 1 + (skills.herdSpeed ?? 0) * 0.1;
  return base * pump * herd;
}

export function effectiveBullCost(bulls, skills = {}) {
  const discount = Math.max(0.6, 1 - (skills.grassAccess ?? 0) * 0.08);
  return Math.floor(bullCost(bulls) * discount);
}

export function tapBonus(rate, skills = {}) {
  const mult = 0.1 + (skills.tapPower ?? 0) * 0.05;
  return Math.max(1, rate * mult);
}

export function offlineCapMs(skills = {}) {
  return OFFLINE_CAP_MS * (1 + (skills.afkBoost ?? 0) * 0.25);
}

export function offlineMult(skills = {}) {
  return 1 + (skills.afkBoost ?? 0) * 0.25;
}
