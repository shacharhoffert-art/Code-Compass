import { createContext, useCallback, useContext, useRef, useSyncExternalStore, type ReactNode } from "react";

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

/** Whether one exact accordion id is open. */
export function useAccordionOpen(id: string): { open: boolean; toggle: () => void } {
  const store = useStore();
  const open = useSyncExternalStore(store.subscribe, () => store.getOpenId() === id);
  const toggle = useCallback(() => store.toggle(id), [store, id]);
  return { open, toggle };
}
