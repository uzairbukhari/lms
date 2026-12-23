/** Spaced repetition, a compact SM-2: what happens to a card after it is rated. */
export type Rating = "again" | "hard" | "good" | "easy";
export type CardState = { intervalDays: number; ease: number; reps: number; lapses: number };
export const NEW_CARD: CardState = { intervalDays: 0, ease: 2.5, reps: 0, lapses: 0 };

export function schedule(s: CardState, rating: Rating): CardState {
  if (rating === "again") return { intervalDays: 0, ease: Math.max(1.3, s.ease - 0.2), reps: 0, lapses: s.lapses + 1 };
  const ease = Math.min(3, Math.max(1.3, s.ease + (rating === "hard" ? -0.15 : rating === "easy" ? 0.15 : 0)));
  let days: number;
  if (s.reps === 0) days = rating === "hard" ? 1 : rating === "good" ? 1 : 4;
  else if (s.reps === 1) days = rating === "hard" ? 2 : rating === "good" ? 4 : 8;
  else days = Math.round(s.intervalDays * (rating === "hard" ? 1.2 : rating === "good" ? ease : ease * 1.3));
  return { intervalDays: Math.min(365, Math.max(1, days)), ease, reps: s.reps + 1, lapses: s.lapses };
}
