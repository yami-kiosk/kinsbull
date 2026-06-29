export const SAVE_VERSION = 2;

export const PHASES = [
  {
    id: 1,
    name: 'Fresh Herd',
    subtitle: 'Stack your first bulls',
    incomeBonus: 0,
    unlockHint: 'Earn 500 $KINB, get 10 bulls, or upgrade farm once',
  },
  {
    id: 2,
    name: 'The Stampede',
    subtitle: 'Prestige & achievements unlocked',
    incomeBonus: 0.05,
    unlockHint: 'Prestige once, earn 25K lifetime, or reach 35 bulls',
  },
  {
    id: 3,
    name: 'Moon Ranch',
    subtitle: 'Global leaderboard live',
    incomeBonus: 0.1,
    unlockHint: 'Max phase — dominate the herd',
  },
];

export function meetsPhase2(state) {
  return (
    state.lifetimeEarned >= 500 ||
    state.bulls >= 10 ||
    state.upgradeLevel >= 1
  );
}

export function meetsPhase3(state) {
  return state.prestige >= 1 || state.lifetimeEarned >= 25000 || state.bulls >= 35;
}

export function computePhase(state) {
  if (meetsPhase3(state)) return 3;
  if (meetsPhase2(state)) return 2;
  return 1;
}

export function getPhaseDef(phaseId) {
  return PHASES.find((p) => p.id === phaseId) ?? PHASES[0];
}

export function phaseProgress(state) {
  const current = state.phase;
  if (current >= 3) return { current: 3, next: null, pct: 100, label: 'Max phase' };

  if (current === 1) {
    const targets = [
      { label: '$KINB earned', pct: Math.min(100, (state.lifetimeEarned / 500) * 100) },
      { label: 'Bulls', pct: Math.min(100, (state.bulls / 10) * 100) },
      { label: 'Farm upgrade', pct: state.upgradeLevel >= 1 ? 100 : 0 },
    ];
    const best = targets.reduce((a, b) => (b.pct > a.pct ? b : a));
    return { current: 1, next: 2, pct: best.pct, label: `Phase 2: ${best.label}` };
  }

  const targets = [
    { label: 'Prestige', pct: state.prestige >= 1 ? 100 : 0 },
    { label: '$KINB lifetime', pct: Math.min(100, (state.lifetimeEarned / 25000) * 100) },
    { label: 'Bulls', pct: Math.min(100, (state.bulls / 35) * 100) },
  ];
  const best = targets.reduce((a, b) => (b.pct > a.pct ? b : a));
  return { current: 2, next: 3, pct: best.pct, label: `Phase 3: ${best.label}` };
}

export const PHASE_UP_BONUS = {
  2: 250,
  3: 1000,
};
