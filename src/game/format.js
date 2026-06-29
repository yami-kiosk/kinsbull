export function formatKinb(value) {
  if (value < 1000) return Math.floor(value).toLocaleString();
  if (value < 1_000_000) return `${(value / 1000).toFixed(1).replace(/\.0$/, '')}K`;
  if (value < 1_000_000_000) return `${(value / 1_000_000).toFixed(2).replace(/\.?0+$/, '')}M`;
  return `${(value / 1_000_000_000).toFixed(2).replace(/\.?0+$/, '')}B`;
}
