"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"

// Wrapper provider next-themes.
// NOTE: belum dipakai — tema dikelola manual via ThemeToggle.
export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}
