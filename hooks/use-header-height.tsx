"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";

interface HeaderHeightContextValue {
  height: number;
  setHeight: (height: number) => void;
}

const HeaderHeightContext = createContext<HeaderHeightContextValue>({
  height: 0,
  setHeight: () => {},
});

export function HeaderHeightProvider({ children }: { children: ReactNode }) {
  const [height, setHeightState] = useState(0);

  const setHeight = useCallback((h: number) => {
    setHeightState(h);
  }, []);

  return (
    <HeaderHeightContext.Provider value={{ height, setHeight }}>
      {children}
    </HeaderHeightContext.Provider>
  );
}

export function useHeaderHeight() {
  return useContext(HeaderHeightContext);
}
