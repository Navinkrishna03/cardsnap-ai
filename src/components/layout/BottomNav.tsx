"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/* ═══════════════════════════════════════════════════════════════════════════
   BottomNav — Persistent bottom navigation bar
   Three items: Contacts (left) | FAB Camera (center) | Settings (right)
   ═══════════════════════════════════════════════════════════════════════════ */

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 mx-auto flex w-full max-w-md items-end justify-around lg:max-w-lg"
      style={{ height: "var(--nav-height)" }}
      role="navigation"
      aria-label="Main navigation"
    >
      {/* Frosted glass background */}
      <div
        className="glass absolute inset-0 border-t"
        style={{
          background: "var(--nav-bg)",
          borderColor: "var(--border-subtle)",
        }}
      />

      {/* ── Contacts tab ───────────────────────────────────── */}
      <NavItem
        href="/contacts"
        label="Contacts"
        isActive={pathname === "/contacts"}
        icon={
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
        }
      />

      {/* ── Central FAB (Camera) ───────────────────────────── */}
      <div className="relative z-10 -mt-5 flex flex-col items-center">
        <Link
          href="/scan"
          id="fab-scan-btn"
          className="group relative flex items-center justify-center rounded-full bg-accent text-white transition-all duration-200 hover:bg-accent-hover active:scale-[0.93]"
          style={{
            width: "var(--fab-size)",
            height: "var(--fab-size)",
            boxShadow: "var(--fab-shadow)",
          }}
          aria-label="Scan business card"
        >
          {/* Pulse ring animation on hover */}
          <span
            className="absolute inset-0 rounded-full bg-accent opacity-0 transition-opacity group-hover:opacity-100"
            style={{ animation: "pulse-ring 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite" }}
          />
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="relative z-10"
          >
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
            <circle cx="12" cy="13" r="4" />
          </svg>
        </Link>
        <span className="mt-1 text-[10px] font-medium text-accent">Scan</span>
      </div>

      {/* ── Settings tab ───────────────────────────────────── */}
      <NavItem
        href="/settings"
        label="Settings"
        isActive={pathname === "/settings"}
        icon={
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
          </svg>
        }
      />
    </nav>
  );
}

/* ── Individual Nav Item ─────────────────────────────────────────────────── */

interface NavItemProps {
  href: string;
  label: string;
  isActive: boolean;
  icon: React.ReactNode;
}

function NavItem({ href, label, isActive, icon }: NavItemProps) {
  return (
    <Link
      href={href}
      id={`nav-${label.toLowerCase()}-btn`}
      className={`relative z-10 flex min-h-[44px] min-w-[44px] flex-col items-center justify-center gap-0.5 px-3 pt-2 pb-1 transition-colors duration-200 ${
        isActive
          ? "text-accent"
          : "text-text-tertiary hover:text-text-secondary"
      }`}
      aria-current={isActive ? "page" : undefined}
    >
      {/* Active indicator dot */}
      {isActive && (
        <span className="animate-scale-in absolute top-1.5 h-1 w-1 rounded-full bg-accent" />
      )}
      {icon}
      <span className="text-[10px] font-medium">{label}</span>
    </Link>
  );
}
