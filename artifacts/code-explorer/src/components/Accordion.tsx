import { createContext, useCallback, useContext, useRef, useSyncExternalStore, type ReactNode } from "react";
import { flushSync } from "react-dom";

/**
 * One accordion for the whole page: opening any collapsible section
 * (a learning layer, the step-by-step explanation, in any code box)
 * closes whichever section was open before, so a phone page never
 * grows into a half-kilometer scroll of open panels.
 *
 * Backed by an external store with per-instance snapshots, so opening
 * one layer re-renders only the two code boxes involved, not every
 * guide on a 39-lesson page.
 */
interface AccordionStore {
  getOpenId: () => string | null;
  toggle: (id: string) => void;
  close: () => void;
  subscribe: (listener: () => void) => () => void;
}

function createStore(): AccordionStore {
  let openId: string | null = null;
  const listeners = new Set<() => void>();
  const emit = () => listeners.forEach((l) => l());
  return {
    getOpenId: () => openId,
    toggle: (id) => {
      openId = openId === id ? null : id;
      emit();
    },
    close: () => {
      if (openId !== null) {
        openId = null;
        emit();
      }
    },
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}

const AccordionContext = createContext<AccordionStore | null>(null);

export function AccordionProvider({ children }: { children: ReactNode }) {
  const storeRef = useRef<AccordionStore | null>(null);
  if (!storeRef.current) storeRef.current = createStore();
  return <AccordionContext.Provider value={storeRef.current}>{children}</AccordionContext.Provider>;
}

function useStore(): AccordionStore {
  const ctx = useContext(AccordionContext);
  const localRef = useRef<AccordionStore | null>(null);
  if (!localRef.current) localRef.current = createStore();
  return ctx ?? localRef.current;
}

/**
 * Open section inside one instance (the part after "instanceId:"),
 * or null. Re-renders only when this instance's open section changes.
 */
export function useAccordionSection(instanceId: string): { open: string | null; toggle: (id: string) => void } {
  const store = useStore();
  const open = useSyncExternalStore(store.subscribe, () => {
    const id = store.getOpenId();
    return id?.startsWith(`${instanceId}:`) ? id.slice(instanceId.length + 1) : null;
  });
  const toggle = useCallback((id: string) => store.toggle(`${instanceId}:${id}`), [store, instanceId]);
  return { open, toggle };
}

/**
 * Toggle a section while pinning the tapped button to its exact spot
 * on screen. Opening one layer closes whichever was open before, and
 * when that closing panel sits above the tap, its collapsing height
 * used to yank the whole page up and the button vanished off screen.
 * So: remember where the button sits in the viewport, toggle, then
 * for the length of the height animation keep nudging the scroll so
 * the button never moves. The new panel opens right under the finger.
 */
export function toggleAnchored(anchor: HTMLElement | null, toggle: () => void) {
  if (!anchor || typeof window === "undefined") {
    toggle();
    return;
  }
  const pinnedTop = anchor.getBoundingClientRect().top;
  // Render the toggle synchronously and correct the scroll before the
  // browser paints, so the button never visibly jumps at all. The
  // closing panel then animates its height and the hold below keeps
  // compensating frame by frame.
  flushSync(toggle);
  const immediateDrift = anchor.getBoundingClientRect().top - pinnedTop;
  if (Math.abs(immediateDrift) > 0.5) {
    window.scrollBy({ top: immediateDrift, behavior: "instant" as ScrollBehavior });
  }
  const started = performance.now();
  const hold = () => {
    const drift = anchor.getBoundingClientRect().top - pinnedTop;
    if (Math.abs(drift) > 0.5) {
      window.scrollBy({ top: drift, behavior: "instant" as ScrollBehavior });
    }
    // The closing panel animates its height for ~250ms; hold the
    // anchor through that plus a margin, then let go.
    if (performance.now() - started < 420) requestAnimationFrame(hold);
  };
  requestAnimationFrame(hold);
}

/** Whether one exact accordion id is open. */
export function useAccordionOpen(id: string): { open: boolean; toggle: () => void } {
  const store = useStore();
  const open = useSyncExternalStore(store.subscribe, () => store.getOpenId() === id);
  const toggle = useCallback(() => store.toggle(id), [store, id]);
  return { open, toggle };
}
