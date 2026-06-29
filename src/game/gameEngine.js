import { SAVE_VERSION, INITIAL_STATE } from './constants';
import { INITIAL_SKILLS } from './skills';
import { computePhase, getPhaseDef, PHASE_UP_BONUS } from './phases';
import {
  applyAchievementRewards,
  checkNewAchievements,
  computeAchievementBonuses,
} from './achievements';
import { prestigeMultiplier } from './prestige';
import {
  effectiveBullCost,
  incomePerSec as baseIncomePerSec,
  offlineCapMs,
  offlineMult,
  tapBonus as baseTapBonus,
  upgradeCost,
} from './constants';
import { generatePlayerId, generatePlayerName } from './leaderboard';

export function normalizeSkills(raw) {
  return { ...INITIAL_SKILLS, ...(raw ?? {}) };
}

export function getMetaBonuses(state) {
  const ach = computeAchievementBonuses(state.achievements ?? []);
  const phaseDef = getPhaseDef(state.phase);
  return {
    achievementIncomeBonus: ach.income,
    achievementTapBonus: ach.tap,
    phaseIncomeBonus: phaseDef.incomeBonus,
    prestige: state.prestige,
  };
}

export function incomePerSec(state) {
  const meta = getMetaBonuses(state);
  const base = baseIncomePerSec(state.bulls, state.upgradeLevel, state.skills);
  const prestige = prestigeMultiplier(meta.prestige);
  const ach = 1 + meta.achievementIncomeBonus;
  const phase = 1 + meta.phaseIncomeBonus;
  return base * prestige * ach * phase;
}

export function tapBonus(state) {
  const meta = getMetaBonuses(state);
  const rate = incomePerSec(state);
  const base = baseTapBonus(rate, state.skills);
  return base * (1 + meta.achievementTapBonus);
}

export function createFreshState(overrides = {}) {
  const playerId = overrides.playerId ?? generatePlayerId();
  return {
    ...INITIAL_STATE,
    skills: { ...INITIAL_SKILLS },
    version: SAVE_VERSION,
    phase: 1,
    prestige: 0,
    lifetimeEarned: 10,
    totalTaps: 0,
    achievements: [],
    playerId,
    playerName: overrides.playerName ?? generatePlayerName(playerId),
    highestRate: 0,
    ...overrides,
  };
}

export function migrateSave(raw) {
  if (!raw || typeof raw !== 'object') return createFreshState();

  const skills = normalizeSkills(raw.skills);
  const playerId = raw.playerId ?? generatePlayerId();

  const base = {
    balance: raw.balance ?? INITIAL_STATE.balance,
    bulls: raw.bulls ?? INITIAL_STATE.bulls,
    upgradeLevel: raw.upgradeLevel ?? INITIAL_STATE.upgradeLevel,
    skills,
    lastTick: raw.lastTick ?? Date.now(),
    version: SAVE_VERSION,
    phase: raw.phase ?? 1,
    prestige: raw.prestige ?? 0,
    lifetimeEarned: raw.lifetimeEarned ?? raw.balance ?? INITIAL_STATE.balance,
    totalTaps: raw.totalTaps ?? 0,
    achievements: Array.isArray(raw.achievements) ? raw.achievements : [],
    playerId,
    playerName: raw.playerName ?? generatePlayerName(playerId),
    highestRate: raw.highestRate ?? 0,
  };

  base.phase = Math.max(base.phase, computePhase(base));
  return base;
}

export function addEarnings(state, amount) {
  if (amount <= 0) return state;
  return {
    ...state,
    balance: state.balance + amount,
    lifetimeEarned: state.lifetimeEarned + amount,
  };
}

export function processPostAction(state) {
  let next = { ...state, phase: Math.max(state.phase, computePhase(state)) };
  const newAchievements = checkNewAchievements(next);
  if (newAchievements.length) {
    next = applyAchievementRewards(next, newAchievements);
  }
  const rate = incomePerSec(next);
  if (rate > next.highestRate) next.highestRate = rate;
  return { state: next, newAchievements, phaseUp: detectPhaseUp(state, next) };
}

function detectPhaseUp(before, after) {
  if (after.phase <= before.phase) return null;
  return after.phase;
}

export function applyPhaseUpBonus(state, newPhase) {
  const bonus = PHASE_UP_BONUS[newPhase] ?? 0;
  if (!bonus) return state;
  return addEarnings({ ...state, phase: newPhase }, bonus);
}

export function loadOfflineEarnings(state) {
  const now = Date.now();
  const elapsed = Math.min(now - state.lastTick, offlineCapMs(state.skills));
  const rate = incomePerSec(state);
  const earned = elapsed > 1000 ? (elapsed / 1000) * rate * offlineMult(state.skills) : 0;
  if (earned <= 0) {
    const processed = processPostAction({ ...state, lastTick: now });
    return { state: processed.state, offlineEarned: 0, ...processed };
  }
  const updated = addEarnings({ ...state, lastTick: now }, earned);
  const processed = processPostAction(updated);
  return { state: processed.state, offlineEarned: earned, ...processed };
}

export { effectiveBullCost, upgradeCost, offlineCapMs };
