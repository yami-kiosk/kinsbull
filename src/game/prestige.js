export const PRESTIGE_MIN_LIFETIME = 10000;
export const PRESTIGE_MIN_BALANCE = 5000;
export const PRESTIGE_INCOME_PER_LEVEL = 0.2;
export const PRESTIGE_START_BALANCE_BASE = 10;

export function canPrestige(state) {
  if (state.phase < 2) return false;
  return state.lifetimeEarned >= PRESTIGE_MIN_LIFETIME || state.balance >= PRESTIGE_MIN_BALANCE;
}

export function prestigeMultiplier(prestigeLevel) {
  return 1 + prestigeLevel * PRESTIGE_INCOME_PER_LEVEL;
}

export function prestigeStartingBalance(prestigeLevel) {
  return Math.floor(PRESTIGE_START_BALANCE_BASE * (1 + prestigeLevel * 0.5));
}

export function getPrestigeResetState(state) {
  const newPrestige = state.prestige + 1;
  return {
    balance: prestigeStartingBalance(newPrestige),
    bulls: 1,
    upgradeLevel: 0,
    skills: Object.fromEntries(Object.keys(state.skills).map((k) => [k, 0])),
    prestige: newPrestige,
    lastTick: Date.now(),
  };
}
