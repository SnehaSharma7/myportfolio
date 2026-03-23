export const MOTION_MODE_STORAGE_KEY = "portfolio-motion-mode";
export const MOTION_MODE_EVENT = "portfolio:motion-mode";

export type MotionMode = "default" | "lite";

export function getStoredMotionMode(): MotionMode {
  if (typeof window === "undefined") {
    return "default";
  }

  const mode = window.localStorage.getItem(MOTION_MODE_STORAGE_KEY);
  return mode === "lite" ? "lite" : "default";
}

export function setStoredMotionMode(mode: MotionMode) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(MOTION_MODE_STORAGE_KEY, mode);
  document.documentElement.dataset.motionMode = mode;
  window.dispatchEvent(new CustomEvent(MOTION_MODE_EVENT, { detail: mode }));
}

export function syncMotionModeFromStorage() {
  if (typeof window === "undefined") {
    return;
  }

  document.documentElement.dataset.motionMode = getStoredMotionMode();
}
