// Per-device reading comfort: text size (3 steps) and an "easy-read" letter style. Kept in localStorage; failure is harmless.
export type TextSize = "s" | "m" | "l";
const SIZE_KEY = "lms.textSize";
const FONT_KEY = "lms.easyFont";

function read(key: string): string | null {
  try { return localStorage.getItem(key); } catch { return null; }
}
function write(key: string, value: string) {
  try { localStorage.setItem(key, value); } catch { /* private mode: the setting lasts until reload */ }
}

export const getTextSize = (): TextSize => { const v = read(SIZE_KEY); return v === "s" || v === "l" ? v : "m"; };
export const getEasyFont = (): boolean => read(FONT_KEY) === "1";

export function applyDisplay(size: TextSize = getTextSize(), easy: boolean = getEasyFont()) {
  const el = document.documentElement;
  el.dataset.textSize = size;
  el.dataset.easyFont = easy ? "1" : "0";
}
export function setTextSize(size: TextSize) { write(SIZE_KEY, size); applyDisplay(size, getEasyFont()); }
export function setEasyFont(on: boolean) { write(FONT_KEY, on ? "1" : "0"); applyDisplay(getTextSize(), on); }
export const nextTextSize = (s: TextSize): TextSize => (s === "m" ? "l" : s === "l" ? "s" : "m");
export const TEXT_SIZE_LABEL: Record<TextSize, string> = { s: "Smaller", m: "Normal", l: "Bigger" };
