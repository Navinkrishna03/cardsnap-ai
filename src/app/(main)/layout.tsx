import { AppShell } from "@/components/layout/AppShell";
import { BottomNav } from "@/components/layout/BottomNav";

/**
 * (main) route group layout.
 * Wraps all primary app screens (contacts, settings, scan, review)
 * with the mobile-first AppShell and persistent BottomNav.
 */
export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppShell>
      {children}
      <BottomNav />
    </AppShell>
  );
}
