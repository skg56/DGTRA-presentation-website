// Remembers where a visitor stopped, in place of the SCORM LMS bookmark
// (cmi.core.lesson_location) the original package used.

export function loadPosition(key: string, total: number): number {
  try {
    const saved = Number.parseInt(window.localStorage.getItem(key) ?? "", 10);
    return Number.isInteger(saved) && saved >= 0 && saved < total ? saved : 0;
  } catch {
    return 0;
  }
}

export function savePosition(key: string, index: number): void {
  try {
    window.localStorage.setItem(key, String(index));
  } catch {
    // Storage blocked (e.g. some private modes): resuming is best-effort.
  }
}

export function clearPosition(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // See savePosition.
  }
}
