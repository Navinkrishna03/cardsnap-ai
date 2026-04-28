"use client";

import { useTheme } from "@/components/providers/ThemeProvider";
import { useCardStore } from "@/store/useCardStore";
import { Logo } from "@/components/ui/Logo";
import { useState } from "react";

export default function SettingsPage() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const contacts = useCardStore((s) => s.contacts);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  return (
    <div className="flex flex-1 flex-col px-5 pt-6">
      {/* Header */}
      <header className="mb-6">
        <h1 className="text-xl font-bold text-text-primary">Settings</h1>
        <p className="text-sm text-text-secondary">
          Customize your CardSnap AI experience
        </p>
      </header>

      {/* Settings sections */}
      <div className="flex flex-col gap-4">
        {/* ── Appearance ───────────────────────────────────── */}
        <SettingsSection title="Appearance">
          <div className="flex flex-col gap-2">
            <label className="text-xs font-medium text-text-secondary uppercase tracking-wide">
              Theme
            </label>
            <div className="flex gap-2">
              {(["light", "dark", "system"] as const).map((t) => (
                <button
                  key={t}
                  id={`theme-${t}-btn`}
                  onClick={() => setTheme(t)}
                  className={`flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl text-sm font-medium capitalize transition-all duration-200 active:scale-[0.97] ${
                    theme === t
                      ? "bg-accent text-white shadow-md"
                      : "bg-surface-hover text-text-secondary hover:text-text-primary"
                  }`}
                >
                  {t === "light" && (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="5" />
                      <line x1="12" y1="1" x2="12" y2="3" />
                      <line x1="12" y1="21" x2="12" y2="23" />
                      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                      <line x1="1" y1="12" x2="3" y2="12" />
                      <line x1="21" y1="12" x2="23" y2="12" />
                      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                    </svg>
                  )}
                  {t === "dark" && (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                    </svg>
                  )}
                  {t === "system" && (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                      <line x1="8" y1="21" x2="16" y2="21" />
                      <line x1="12" y1="17" x2="12" y2="21" />
                    </svg>
                  )}
                  {t}
                </button>
              ))}
            </div>
          </div>
        </SettingsSection>

        {/* ── Data ─────────────────────────────────────────── */}
        <SettingsSection title="Data">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-primary">
                Saved Contacts
              </p>
              <p className="text-xs text-text-secondary">
                {contacts.length} cards stored locally
              </p>
            </div>
            <span
              className="rounded-full px-3 py-1 text-xs font-semibold"
              style={{
                background: "var(--accent-primary-soft)",
                color: "var(--accent-primary)",
              }}
            >
              {contacts.length}
            </span>
          </div>

          {contacts.length > 0 && (
            <>
              {!showClearConfirm ? (
                <button
                  onClick={() => setShowClearConfirm(true)}
                  id="clear-data-btn"
                  className="mt-2 flex h-10 w-full items-center justify-center rounded-xl text-sm font-medium text-error transition-all duration-200 hover:bg-error/10 active:scale-[0.97]"
                >
                  Clear All Data
                </button>
              ) : (
                <div className="animate-scale-in mt-2 flex gap-2">
                  <button
                    onClick={() => {
                      useCardStore.getState().contacts.forEach(() => {});
                      useCardStore.setState({ contacts: [] });
                      setShowClearConfirm(false);
                    }}
                    className="flex h-10 flex-1 items-center justify-center rounded-xl bg-error text-sm font-medium text-white transition-all duration-200 active:scale-[0.97]"
                  >
                    Confirm Delete
                  </button>
                  <button
                    onClick={() => setShowClearConfirm(false)}
                    className="flex h-10 flex-1 items-center justify-center rounded-xl bg-surface-hover text-sm font-medium text-text-secondary transition-all duration-200 active:scale-[0.97]"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </>
          )}
        </SettingsSection>

        {/* ── About ────────────────────────────────────────── */}
        <SettingsSection title="About">
          <div className="flex items-center gap-3">
            <Logo size="sm" showText={false} />
            <div>
              <p className="text-sm font-semibold text-text-primary">
                CardSnap AI
              </p>
              <p className="text-xs text-text-secondary">
                v0.1.0 · Google Solution Challenge 2026
              </p>
            </div>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-text-tertiary">
            AI-powered business card scanner using Google Gemini Vision.
            Scan, extract, and follow up — all from your browser.
          </p>
        </SettingsSection>
      </div>
    </div>
  );
}

/* ── Settings Section wrapper ────────────────────────────────────────────── */

function SettingsSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      className="animate-fade-in rounded-2xl p-4"
      style={{
        background: "var(--card-bg)",
        boxShadow: "var(--shadow-sm)",
      }}
    >
      <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-text-tertiary">
        {title}
      </h2>
      {children}
    </section>
  );
}
