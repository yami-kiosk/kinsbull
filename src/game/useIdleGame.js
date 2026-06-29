import { useCallback, useEffect, useRef, useState } from 'react';
import { SAVE_KEY, TICK_MS } from './constants';
import { SKILLS, skillCost } from './skills';
import {
  addEarnings,
  applyPhaseUpBonus,
  createFreshState,
  effectiveBullCost,
  incomePerSec,
  loadOfflineEarnings,
  migrateSave,
  processPostAction,
  tapBonus,
  upgradeCost,
} from './gameEngine';
import { canPrestige, getPrestigeResetState } from './prestige';
import { getPhaseDef, phaseProgress } from './phases';
import { syncLeaderboard, loadLeaderboard } from './leaderboard';

function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) {
      return { state: createFreshState(), offlineEarned: 0, newAchievements: [], phaseUp: null };
    }
    const saved = migrateSave(JSON.parse(raw));
    const { state, offlineEarned, newAchievements, phaseUp } = loadOfflineEarnings(saved);
    return { state, offlineEarned, newAchievements, phaseUp };
  } catch {
    return { state: createFreshState(), offlineEarned: 0, newAchievements: [], phaseUp: null };
  }
}

let toastId = 0;

export function useIdleGame(sounds) {
  const [state, setState] = useState(() => createFreshState());
  const [offlineEarned, setOfflineEarned] = useState(0);
  const [tapPulse, setTapPulse] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [phaseModal, setPhaseModal] = useState(null);
  const [leaderboard, setLeaderboard] = useState([]);
  const stateRef = useRef(state);
  stateRef.current = state;

  const pushToast = useCallback((message, type = 'info') => {
    const id = ++toastId;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const commitState = useCallback(
    (updater, sfx = null) => {
      setState((prev) => {
        let next = typeof updater === 'function' ? updater(prev) : updater;
        if (next === prev) return prev;

        const phaseBefore = prev.phase;
        let result = processPostAction(next);
        next = result.state;

        if (result.phaseUp && result.phaseUp > phaseBefore) {
          const phaseId = result.phaseUp;
          next = applyPhaseUpBonus(next, phaseId);
          result = processPostAction(next);
          next = result.state;
          setTimeout(() => {
            sounds?.play('phase');
            const def = getPhaseDef(phaseId);
            setPhaseModal({ phase: phaseId, name: def.name, subtitle: def.subtitle });
            pushToast(`Phase ${phaseId} — ${def.name}!`, 'phase');
          }, 0);
        }

        const newAchievements = result.newAchievements;
        if (newAchievements.length) {
          setTimeout(() => {
            sounds?.play('achievement');
            for (const ach of newAchievements) {
              pushToast(`🏆 ${ach.name} unlocked!`, 'achievement');
            }
          }, 0);
        }

        if (sfx) sounds?.play(sfx);
        return next;
      });
    },
    [pushToast, sounds],
  );

  useEffect(() => {
    const loaded = loadSave();
    setState(loaded.state);
    setOfflineEarned(loaded.offlineEarned);
    setLeaderboard(loadLeaderboard());
    if (loaded.newAchievements?.length) {
      for (const ach of loaded.newAchievements) {
        pushToast(`🏆 ${ach.name} unlocked!`, 'achievement');
      }
    }
    if (loaded.phaseUp) {
      const def = getPhaseDef(loaded.phaseUp);
      setPhaseModal({ phase: loaded.phaseUp, name: def.name, subtitle: def.subtitle });
    }
    setHydrated(true);
  }, [pushToast]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    setLeaderboard(syncLeaderboard(state));
  }, [state, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    const id = setInterval(() => {
      setState((prev) => {
        const rate = incomePerSec(prev);
        const next = addEarnings({ ...prev, lastTick: Date.now() }, rate);
        const result = processPostAction(next);
        if (result.phaseUp && result.phaseUp > prev.phase) {
          const phaseId = result.phaseUp;
          setTimeout(() => {
            sounds?.play('phase');
            const def = getPhaseDef(phaseId);
            setPhaseModal({ phase: phaseId, name: def.name, subtitle: def.subtitle });
            pushToast(`Phase ${phaseId} — ${def.name}!`, 'phase');
          }, 0);
          const withBonus = applyPhaseUpBonus(result.state, phaseId);
          return processPostAction(withBonus).state;
        }
        return result.state;
      });
    }, TICK_MS);
    return () => clearInterval(id);
  }, [hydrated, pushToast, sounds]);

  const rate = incomePerSec(state);
  const nextBullCost = effectiveBullCost(state.bulls, state.skills);
  const nextUpgradeCost = upgradeCost(state.upgradeLevel);
  const progress = phaseProgress(state);

  const buyBull = useCallback(() => {
    commitState((prev) => {
      const cost = effectiveBullCost(prev.bulls, prev.skills);
      if (prev.balance < cost) return prev;
      return {
        ...prev,
        balance: prev.balance - cost,
        bulls: prev.bulls + 1,
        lastTick: Date.now(),
      };
    }, 'buy');
  }, [commitState]);

  const buyUpgrade = useCallback(() => {
    commitState((prev) => {
      const cost = upgradeCost(prev.upgradeLevel);
      if (prev.balance < cost) return prev;
      return {
        ...prev,
        balance: prev.balance - cost,
        upgradeLevel: prev.upgradeLevel + 1,
        lastTick: Date.now(),
      };
    }, 'upgrade');
  }, [commitState]);

  const buySkill = useCallback(
    (skillId) => {
      const skill = SKILLS.find((s) => s.id === skillId);
      if (!skill) return;
      commitState((prev) => {
        const level = prev.skills[skillId] ?? 0;
        const cost = skillCost(skill, level);
        if (cost === null || prev.balance < cost) return prev;
        return {
          ...prev,
          balance: prev.balance - cost,
          skills: { ...prev.skills, [skillId]: level + 1 },
          lastTick: Date.now(),
        };
      }, 'upgrade');
    },
    [commitState],
  );

  const tapBull = useCallback(() => {
    commitState((prev) => {
      const bonus = tapBonus(prev);
      return addEarnings(
        { ...prev, totalTaps: prev.totalTaps + 1, lastTick: Date.now() },
        bonus,
      );
    }, 'tap');
    setTapPulse(true);
    setTimeout(() => setTapPulse(false), 150);
  }, [commitState]);

  const doPrestige = useCallback(() => {
    if (!canPrestige(stateRef.current)) return;
    commitState((prev) => {
      if (!canPrestige(prev)) return prev;
      const reset = getPrestigeResetState(prev);
      return {
        ...prev,
        ...reset,
        phase: Math.max(prev.phase, 2),
        achievements: prev.achievements,
        lifetimeEarned: prev.lifetimeEarned,
        totalTaps: prev.totalTaps,
        playerId: prev.playerId,
        playerName: prev.playerName,
        highestRate: prev.highestRate,
      };
    }, 'prestige');
    pushToast('♻️ Prestige complete — +20% permanent income!', 'prestige');
  }, [commitState, pushToast]);

  const dismissOffline = useCallback(() => setOfflineEarned(0), []);
  const dismissPhaseModal = useCallback(() => setPhaseModal(null), []);
  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const resetProgress = useCallback(() => {
    localStorage.removeItem(SAVE_KEY);
    const fresh = createFreshState();
    setState(fresh);
    setOfflineEarned(0);
    setPhaseModal(null);
    setToasts([]);
    setLeaderboard(syncLeaderboard(fresh));
    pushToast('Save wiped — fresh herd started!', 'info');
  }, [pushToast]);

  return {
    balance: state.balance,
    bulls: state.bulls,
    upgradeLevel: state.upgradeLevel,
    skills: state.skills,
    phase: state.phase,
    prestige: state.prestige,
    lifetimeEarned: state.lifetimeEarned,
    totalTaps: state.totalTaps,
    achievements: state.achievements,
    playerId: state.playerId,
    playerName: state.playerName,
    rate,
    nextBullCost,
    nextUpgradeCost,
    canBuyBull: state.balance >= nextBullCost,
    canUpgrade: state.balance >= nextUpgradeCost,
    canPrestige: canPrestige(state),
    phaseProgress: progress,
    offlineEarned,
    tapPulse,
    toasts,
    phaseModal,
    leaderboard,
    buyBull,
    buyUpgrade,
    buySkill,
    tapBull,
    doPrestige,
    dismissOffline,
    dismissPhaseModal,
    dismissToast,
    resetProgress,
    hydrated,
  };
}
