import { createContext, useCallback, useContext, useRef, useSyncExternalStore, type ReactNode } from "react";

/**
 * Open/closed state for the collapsible sections inside a lesson:
 * the step-by-step explanation and the learning layers (name
 * dictionary, why this way, ...) under every code box.
 *
 * Sections are independent: opening one never closes another, and a
 * section closes only when its own button is tapped again. This is
 * deliberate. When opening "who is who" used to close the explanation
 * above it, the collapsing height yanked the page and the tapped
 * button vanished off screen on a real iPhone, and scroll anchoring
 * could not hold it there. With independent sections nothing above
 * the tap ever changes height, so the page cannot jump.
 *
 * Backed by an external store with per-instance snapshots, so
 * toggling one layer re-renders only the code box involved, not
 * every guide on a 47-lesson page.
 */
interface AccordionStore {
  getOpenIds: () => ReadonlySet<string>;
  toggle: (id: string) => void;
  subscribe: (listener: () => void) => () => void;
}

function createStore(): AccordionStore {
  let openIds: ReadonlySet<string> = new Set();
  const listeners = new Set<() => void>();
  const emit = () => listeners.forEach((l) => l());
  return {
    getOpenIds: () => openIds,
    toggle: (id) => {
      const next = new Set(openIds);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      openIds = next;
      emit();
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
 * Open sections inside one instance (the part after "instanceId:").
 * Several may be open at once. Re-renders only when this instance's
 * open set changes: the filtered snapshot is cached against the
 * store's set reference, so toggles in other code boxes keep the
 * same snapshot object and React skips the re-render.
 */
export function useAccordionSection(instanceId: string): { openSections: ReadonlySet<string>; toggle: (id: string) => void } {
  const store = useStore();
  const cacheRef = useRef<{ source: ReadonlySet<string>; filtered: ReadonlySet<string> } | null>(null);
  const openSections = useSyncExternalStore(store.subscribe, () => {
    const all = store.getOpenIds();
    if (cacheRef.current?.source === all) return cacheRef.current.filtered;
    const prefix = `${instanceId}:`;
    const filtered = new Set<string>();
    all.forEach((id) => {
      if (id.startsWith(prefix)) filtered.add(id.slice(prefix.length));
    });
    // Keep the previous object when this instance's set is unchanged,
    // so a toggle elsewhere does not re-render this guide.
    const prev = cacheRef.current?.filtered;
    const same =
      prev !== undefined &&
      prev.size === filtered.size &&
      [...filtered].every((id) => prev.has(id));
    const result = same ? prev : filtered;
    cacheRef.current = { source: all, filtered: result };
    return result;
  });
  const toggle = useCallback((id: string) => store.toggle(`${instanceId}:${id}`), [store, instanceId]);
  return { openSections, toggle };
}

/** Whether one exact accordion id is open. */
export function useAccordionOpen(id: string): { open: boolean; toggle: () => void } {
  const store = useStore();
  const open = useSyncExternalStore(store.subscribe, () => store.getOpenIds().has(id));
  const toggle = useCallback(() => store.toggle(id), [store, id]);
  return { open, toggle };
}
