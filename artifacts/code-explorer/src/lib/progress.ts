import { useEffect, useState } from "react";

/**
 * Where the learner stopped, saved on this device only.
 * No account, no server: one localStorage entry keyed by track route,
 * plus the most recent position across tracks for the home page.
 */
export interface TrackPosition {
  trackId: string;
  lessonId: string;
  index: number;
  updatedAt: number;
}

interface ProgressStore {
  tracks: Record<string, TrackPosition>;
  last: TrackPosition | null;
}

const STORAGE_KEY = "code-compass-progress-v1";
const EVENT = "code-compass-progress";

function readStore(): ProgressStore {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { tracks: {}, last: null };
    const parsed = JSON.parse(raw) as Partial<ProgressStore>;
    return {
      tracks: parsed.tracks && typeof parsed.tracks === "object" ? parsed.tracks : {},
      last: parsed.last ?? null,
    };
  } catch {
    return { tracks: {}, last: null };
  }
}

export function getTrackPosition(trackId: string): TrackPosition | null {
  if (typeof window === "undefined") return null;
  return readStore().tracks[trackId] ?? null;
}

export function getLastPosition(): TrackPosition | null {
  if (typeof window === "undefined") return null;
  return readStore().last;
}

export function saveTrackPosition(trackId: string, lessonId: string, index: number) {
  try {
    const store = readStore();
    const position: TrackPosition = { trackId, lessonId, index, updatedAt: Date.now() };
    store.tracks[trackId] = position;
    store.last = position;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    window.dispatchEvent(new CustomEvent(EVENT));
  } catch {
    // storage unavailable: learning still works, position just is not kept
  }
}

/** Live position for one track, updates when it is saved anywhere. */
export function useTrackPosition(trackId: string): TrackPosition | null {
  const [position, setPosition] = useState<TrackPosition | null>(() => getTrackPosition(trackId));
  useEffect(() => {
    const refresh = () => setPosition(getTrackPosition(trackId));
    refresh();
    window.addEventListener(EVENT, refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener(EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, [trackId]);
  return position;
}

/** Most recent position across all tracks, for the home continue button. */
export function useLastPosition(): TrackPosition | null {
  const [position, setPosition] = useState<TrackPosition | null>(() => getLastPosition());
  useEffect(() => {
    const refresh = () => setPosition(getLastPosition());
    refresh();
    window.addEventListener(EVENT, refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener(EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);
  return position;
}
