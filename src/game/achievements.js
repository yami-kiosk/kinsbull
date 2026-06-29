export const ACHIEVEMENTS = [
  {
    id: 'first_bull',
    name: 'First Bull',
    icon: '🐂',
    description: 'Buy your second bull',
    check: (s) => s.bulls >= 2,
    reward: { type: 'kinb', value: 50 },
  },
  {
    id: 'ten_bulls',
    name: 'Herd of Ten',
    icon: '🐮',
    description: 'Own 10 bulls',
    check: (s) => s.bulls >= 10,
    reward: { type: 'income', value: 0.05 },
  },
  {
    id: 'fifty_bulls',
    name: 'Bull Army',
    icon: '🏇',
    description: 'Own 50 bulls',
    check: (s) => s.bulls >= 50,
    reward: { type: 'income', value: 0.1 },
  },
  {
    id: 'first_upgrade',
    name: 'Farm Hand',
    icon: '⚡',
    description: 'Upgrade your farm once',
    check: (s) => s.upgradeLevel >= 1,
    reward: { type: 'kinb', value: 100 },
  },
  {
    id: 'farm_max',
    name: 'Mega Farm',
    icon: '🌾',
    description: 'Reach farm level 5',
    check: (s) => s.upgradeLevel >= 5,
    reward: { type: 'income', value: 0.08 },
  },
  {
    id: 'tap_100',
    name: 'Tap Master',
    icon: '👆',
    description: 'Tap the herd 100 times',
    check: (s) => s.totalTaps >= 100,
    reward: { type: 'tap', value: 0.05 },
  },
  {
    id: 'tap_1000',
    name: 'Finger Bull',
    icon: '💪',
    description: 'Tap the herd 1,000 times',
    check: (s) => s.totalTaps >= 1000,
    reward: { type: 'tap', value: 0.1 },
  },
  {
    id: 'earn_1k',
    name: 'Thousandaire',
    icon: '💰',
    description: 'Earn 1,000 $KINB lifetime',
    check: (s) => s.lifetimeEarned >= 1000,
    reward: { type: 'kinb', value: 200 },
  },
  {
    id: 'earn_100k',
    name: 'Whale',
    icon: '🐋',
    description: 'Earn 100,000 $KINB lifetime',
    check: (s) => s.lifetimeEarned >= 100000,
    reward: { type: 'income', value: 0.15 },
  },
  {
    id: 'max_pump',
    name: 'Pump King',
    icon: '🚀',
    description: 'Max Bull Pump skill',
    check: (s) => (s.skills?.bullPump ?? 0) >= 5,
    reward: { type: 'kinb', value: 500 },
  },
  {
    id: 'first_prestige',
    name: 'Reborn Bull',
    icon: '♻️',
    description: 'Prestige for the first time',
    check: (s) => s.prestige >= 1,
    reward: { type: 'income', value: 0.1 },
  },
  {
    id: 'prestige_5',
    name: 'Eternal Herd',
    icon: '👑',
    description: 'Reach prestige level 5',
    check: (s) => s.prestige >= 5,
    reward: { type: 'income', value: 0.2 },
  },
  {
    id: 'phase_3',
    name: 'Moon Walker',
    icon: '🌙',
    description: 'Reach Phase 3',
    check: (s) => s.phase >= 3,
    reward: { type: 'kinb', value: 1000 },
  },
];

export function getUnlockedAchievements(unlockedIds) {
  return ACHIEVEMENTS.filter((a) => unlockedIds.includes(a.id));
}

export function computeAchievementBonuses(unlockedIds) {
  const unlocked = getUnlockedAchievements(unlockedIds);
  let income = 0;
  let tap = 0;
  for (const a of unlocked) {
    if (a.reward.type === 'income') income += a.reward.value;
    if (a.reward.type === 'tap') tap += a.reward.value;
  }
  return { income, tap };
}

export function checkNewAchievements(state) {
  const unlocked = state.achievements ?? [];
  const fresh = [];
  for (const ach of ACHIEVEMENTS) {
    if (unlocked.includes(ach.id)) continue;
    if (ach.check(state)) fresh.push(ach);
  }
  return fresh;
}

export function applyAchievementRewards(state, newAchievements) {
  let balance = state.balance;
  for (const ach of newAchievements) {
    if (ach.reward.type === 'kinb') balance += ach.reward.value;
  }
  const newIds = [...(state.achievements ?? []), ...newAchievements.map((a) => a.id)];
  return {
    ...state,
    balance,
    achievements: newIds,
    lifetimeEarned: state.lifetimeEarned + newAchievements
      .filter((a) => a.reward.type === 'kinb')
      .reduce((sum, a) => sum + a.reward.value, 0),
  };
}
