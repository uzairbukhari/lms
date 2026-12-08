import type { Context } from "hono";

/** Runs background work after the response is sent (waitUntil), or simply starts it where there is no execution context (tests). Errors are logged, never thrown. */
export function defer(c: Context, work: Promise<unknown>): void {
  const safe = work.catch((err) => console.error("background task failed", err));
  try { c.executionCtx.waitUntil(safe); } catch { void safe; }
}
