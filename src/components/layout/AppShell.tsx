"use client";

import { type ReactNode } from "react";

/**
 * AppShell — Mobile-first layout wrapper.
 * Centers content in a max-width container for desktop viewing
 * while staying full-width on mobile.
 */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto flex min-h-dvh w-full max-w-md flex-col bg-background lg:max-w-lg">
      {/* Safe area padding for notched devices */}
      <div className="flex flex-1 flex-col" style={{ paddingBottom: "var(--nav-height)" }}>
        {children}
      </div>
    </div>
  );
}
