"use client";

import React, { ReactNode } from "react";
import QueryProvider from "./query-provider";
import { ThemeProvider } from "next-themes";

export default function Provider({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      themes={["light", "dark", "dim"]}
      defaultTheme="dark"
      storageKey="daily-routine-theme"
      enableSystem={false}
      disableTransitionOnChange
    >
      <QueryProvider>{children}</QueryProvider>
    </ThemeProvider>
  );
}
