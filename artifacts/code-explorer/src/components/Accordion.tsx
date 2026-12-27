import { createContext, useCallback, useContext, useState, type ReactNode } from "react";

/**
 * One accordion for the whole page: opening any collapsible section
 * (a learning layer, the step-by-step explanation, in any code box)
 * closes whichever section was open before, so a phone page never
 * grows into a half-kilometer scroll of open panels.
 */
interface AccordionState {
  openId: string | null;
  toggle: (id: string) => void;
  close: () => void;
}

const AccordionContext = createContext<AccordionState | null>(null);

export function AccordionProvider({ children }: { children: ReactNode }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const toggle = useCallback((id: string) => {
    setOpenId((cur) => (cur === id ? null : id));
  }, []);
  const close = useCallback(() => setOpenId(null), []);
  return (
    <AccordionContext.Provider value={{ openId, toggle, close }}>
      {children}
    </AccordionContext.Provider>
  );
}

/** Falls back to local state when no provider wraps the tree. */
export function useAccordion(): AccordionState {
  const ctx = useContext(AccordionContext);
  const [localOpen, setLocalOpen] = useState<string | null>(null);
  const toggle = useCallback((id: string) => {
    setLocalOpen((cur) => (cur === id ? null : id));
  }, []);
  const close = useCallback(() => setLocalOpen(null), []);
  return ctx ?? { openId: localOpen, toggle, close };
}
