import { createContext, useContext, type ReactNode } from "react";
import { siteContextValue } from "../data/context";
import type { SiteContext } from "../data/types";

/**
 * The global context provider for React islands.
 * Read or change it with `useSite()` - never by importing the value directly
 * inside a .tsx component.
 */
const SiteContextReact = createContext<SiteContext>(siteContextValue);

export function SiteProvider({
  value = siteContextValue,
  children,
}: {
  value?: SiteContext;
  children: ReactNode;
}) {
  return (
    <SiteContextReact.Provider value={value}>
      {children}
    </SiteContextReact.Provider>
  );
}

export function useSite(): SiteContext {
  return useContext(SiteContextReact);
}
