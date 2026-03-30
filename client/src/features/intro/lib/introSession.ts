const INTRO_SESSION_MS = 5 * 60 * 1000; // 5 minutes
const LS_KEY = "intro:lastFinishAt";

// Uses sessionStorage so:
// - refresh keeps intro rules (same tab)
// - closing the tab clears the value (intro shows again on next open)
export function isIntroExpired(now = Date.now(), storage: Storage = window.sessionStorage) {
  const last = storage.getItem(LS_KEY);
  const lastTs = last ? Number(last) : NaN;
  return !last || Number.isNaN(lastTs) || now - lastTs > INTRO_SESSION_MS;
}

export function markIntroFinished(now = Date.now(), storage: Storage = window.sessionStorage) {
  storage.setItem(LS_KEY, String(now));
}

