export const SKILLS = [
  {
    id: 'bullPump',
    name: 'Bull Pump',
    icon: '🐂',
    description: '+15% passive income per level',
    maxLevel: 5,
    baseCost: 50,
    costMult: 2.2,
  },
  {
    id: 'grassAccess',
    name: 'Grass Access',
    icon: '🌿',
    description: '-8% bull buy cost per level',
    maxLevel: 5,
    baseCost: 75,
    costMult: 2.2,
  },
  {
    id: 'tapPower',
    name: 'Tap Power',
    icon: '👆',
    description: '+5% tap bonus per level',
    maxLevel: 5,
    baseCost: 40,
    costMult: 2,
  },
  {
    id: 'afkBoost',
    name: 'AFK Boost',
    icon: '💤',
    description: '+25% offline earnings per level',
    maxLevel: 5,
    baseCost: 100,
    costMult: 2.5,
  },
  {
    id: 'herdSpeed',
    name: 'Herd Speed',
    icon: '⚡',
    description: '+10% global income per level',
    maxLevel: 5,
    baseCost: 120,
    costMult: 2.5,
  },
];

export const INITIAL_SKILLS = Object.fromEntries(SKILLS.map((s) => [s.id, 0]));

export function skillCost(skill, level) {
  if (level >= skill.maxLevel) return null;
  return Math.floor(skill.baseCost * skill.costMult ** level);
}

export function bullPumpMult(level) {
  return 1 + level * 0.15;
}

export function grassAccessMult(level) {
  return Math.max(0.6, 1 - level * 0.08);
}

export function tapPowerMult(level) {
  return 0.1 + level * 0.05;
}

export function afkBoostMult(level) {
  return 1 + level * 0.25;
}

export function herdSpeedMult(level) {
  return 1 + level * 0.1;
}
