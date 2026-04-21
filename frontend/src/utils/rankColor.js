export function getRankColor(score = 5) {
  const s = Math.min(Math.max(score, 0), 10);
  if (s >= 7) {
    const t = (s - 7) / 3;
    const r = Math.round(0x2E + (0xA0 - 0x2E) * (1 - t));
    const g = Math.round(0x7F + (0x88 - 0x7F) * (1 - t));
    const b = Math.round(0x18 + (0x00 - 0x18) * (1 - t));
    return `rgb(${r},${g},${b})`;
  } else {
    const t = s / 7;
    const r = Math.round(0xC8 + (0xA0 - 0xC8) * t);
    const g = Math.round(0x25 + (0x88 - 0x25) * t);
    const b = Math.round(0x38 + (0x00 - 0x38) * t);
    return `rgb(${r},${g},${b})`;
  }
}

export const RANK_LABELS = {
  high:   { label: "Transparente", min: 7.0 },
  medium: { label: "Atencao",      min: 5.0 },
  low:    { label: "Risco Alto",   min: 0.0 },
};
