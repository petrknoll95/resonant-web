"use client";

import { ReactNode } from "react";
import { HeaderHeightProvider } from "@/hooks/use-header-height";

export function Providers({ children }: { children: ReactNode }) {
  return <HeaderHeightProvider>{children}</HeaderHeightProvider>;
}
