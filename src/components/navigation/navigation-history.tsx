"use client";

import { createContext, useContext, useEffect, useMemo, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";

type NavigationHistoryValue = {
  getPreviousInternalPath: () => string | null;
};

const NavigationHistoryContext = createContext<NavigationHistoryValue | null>(null);

export function NavigationHistoryProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const currentPathRef = useRef(pathname);
  const previousPathRef = useRef<string | null>(null);

  useEffect(() => {
    if (currentPathRef.current !== pathname) {
      previousPathRef.current = currentPathRef.current;
      currentPathRef.current = pathname;
    }
  }, [pathname]);

  const value = useMemo<NavigationHistoryValue>(() => ({
    getPreviousInternalPath: () => previousPathRef.current,
  }), []);

  return <NavigationHistoryContext.Provider value={value}>{children}</NavigationHistoryContext.Provider>;
}

export function useNavigationHistory() {
  const context = useContext(NavigationHistoryContext);
  if (!context) throw new Error("useNavigationHistory must be used within NavigationHistoryProvider.");
  return context;
}
