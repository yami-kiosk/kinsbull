export const LEADERBOARD_KEY = 'kinsbull-leaderboard';
export const MAX_ENTRIES = 20;

export function generatePlayerId() {
  return `bull-${Math.random().toString(36).slice(2, 8)}`;
}

export function generatePlayerName(id) {
  const num = parseInt(id.replace(/\D/g, ''), 36) % 9000 + 1000;
  return `Bull #${num}`;
}

export function loadLeaderboard() {
  try {
    const raw = localStorage.getItem(LEADERBOARD_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveLeaderboard(entries) {
  localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(entries.slice(0, MAX_ENTRIES)));
}

export function upsertLeaderboardEntry(entries, entry) {
  const filtered = entries.filter((e) => e.id !== entry.id);
  filtered.push(entry);
  filtered.sort((a, b) => b.score - a.score || b.prestige - a.prestige);
  return filtered.slice(0, MAX_ENTRIES);
}

export function syncLeaderboard(state) {
  const entries = loadLeaderboard();
  const entry = {
    id: state.playerId,
    name: state.playerName,
    score: Math.floor(state.lifetimeEarned),
    prestige: state.prestige,
    phase: state.phase,
    updatedAt: Date.now(),
  };
  const next = upsertLeaderboardEntry(entries, entry);
  saveLeaderboard(next);
  return next;
}

export function getPlayerRank(entries, playerId) {
  const idx = entries.findIndex((e) => e.id === playerId);
  return idx === -1 ? null : idx + 1;
}
