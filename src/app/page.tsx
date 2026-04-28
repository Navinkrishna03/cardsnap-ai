"use client";

import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { useTheme } from "@/components/providers/ThemeProvider";

export default function Home() {
  const { resolvedTheme, toggleTheme } = useTheme();

  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-background px-6">
      {/* Background decorative elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Gradient orb top-right */}
        <div
          className="absolute -right-20 -top-20 h-72 w-72 rounded-full opacity-20 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, var(--accent-primary) 0%, transparent 70%)",
          }}
        />
        {/* Gradient orb bottom-left */}
        <div
          className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full opacity-15 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, var(--accent-primary) 0%, transparent 70%)",
          }}
        />
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(var(--text-primary) 1px, transparent 1px),
              linear-gradient(90deg, var(--text-primary) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Theme toggle — top right */}
      <button
        onClick={toggleTheme}
        className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-surface transition-all duration-200 hover:bg-surface-hover active:scale-95"
        style={{ boxShadow: "var(--shadow-sm)" }}
        aria-label="Toggle theme"
        id="theme-toggle-btn"
      >
        {resolvedTheme === "light" ? (
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        ) : (
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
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
      </button>

      {/* Hero content */}
      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Logo */}
        <div className="animate-fade-in-up mb-8">
          <Logo size="lg" />
        </div>

        {/* Tagline */}
        <h1 className="animate-fade-in-up delay-1 mb-4 max-w-sm text-3xl font-bold leading-tight tracking-tight text-text-primary sm:text-4xl">
          Scan. Connect.{" "}
          <span className="bg-gradient-to-r from-accent to-[#60A5FA] bg-clip-text text-transparent">
            Follow Up.
          </span>
        </h1>

        <p className="animate-fade-in-up delay-2 mb-10 max-w-xs text-base leading-relaxed text-text-secondary sm:max-w-sm">
          AI-powered business card scanning with instant contact extraction and
          smart follow-up email drafting.
        </p>

        {/* CTA Buttons */}
        <div className="animate-fade-in-up delay-3 flex flex-col items-center gap-3 sm:flex-row">
          <Link
            href="/contacts"
            className="flex h-12 w-56 items-center justify-center gap-2 rounded-full bg-accent text-base font-semibold text-white shadow-lg transition-all duration-200 hover:bg-accent-hover hover:shadow-xl active:scale-[0.97]"
            style={{ boxShadow: "var(--shadow-accent)" }}
            id="get-started-btn"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
              <circle cx="12" cy="13" r="4" />
            </svg>
            Get Started
          </Link>

          <button
            className="flex h-12 w-56 items-center justify-center gap-2 rounded-full border border-border text-base font-medium text-text-primary transition-all duration-200 hover:bg-surface-hover active:scale-[0.97]"
            id="learn-more-btn"
          >
            Learn More
          </button>
        </div>

        {/* Feature pills */}
        <div className="animate-fade-in-up delay-4 mt-12 flex flex-wrap justify-center gap-2">
          {[
            { icon: "⚡", label: "Instant OCR" },
            { icon: "🤖", label: "Gemini AI" },
            { icon: "✉️", label: "Auto Emails" },
            { icon: "📱", label: "Works Offline" },
          ].map((f) => (
            <span
              key={f.label}
              className="flex items-center gap-1.5 rounded-full bg-surface px-3.5 py-1.5 text-xs font-medium text-text-secondary"
              style={{ boxShadow: "var(--shadow-sm)" }}
            >
              <span>{f.icon}</span>
              {f.label}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-50" />
    </div>
  );
}
