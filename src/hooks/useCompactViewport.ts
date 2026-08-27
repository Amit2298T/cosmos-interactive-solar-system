"use client";

import { useSyncExternalStore } from "react";

const COMPACT_VIEWPORT_QUERY = "(max-width: 1023px)";
const MOBILE_DPR: [number, number] = [1, 1.4];
const DESKTOP_DPR: [number, number] = [1, 2];

function subscribe(callback: () => void) {
  const mediaQuery = window.matchMedia(COMPACT_VIEWPORT_QUERY);

  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getSnapshot() {
  return window.matchMedia(COMPACT_VIEWPORT_QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

export function useCompactViewport() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function useCanvasDpr() {
  return useCompactViewport() ? MOBILE_DPR : DESKTOP_DPR;
}
