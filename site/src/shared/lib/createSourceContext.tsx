import { createContext, useContext, type ReactNode } from "react";

/**
 * Dependency injection for data sources: slices depend on an interface and read the
 * implementation from context; the app layer decides which implementation to provide.
 */
export function createSourceContext<T>(name: string) {
  const Context = createContext<T | null>(null);

  function Provider({ source, children }: { source: T; children: ReactNode }) {
    return <Context.Provider value={source}>{children}</Context.Provider>;
  }

  function useSource(): T {
    const source = useContext(Context);
    if (!source) throw new Error(`${name} is not provided. Wrap the app in its provider.`);
    return source;
  }

  return [Provider, useSource] as const;
}
