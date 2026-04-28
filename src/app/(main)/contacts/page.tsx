"use client";

import { useCardStore } from "@/store/useCardStore";
import { Logo } from "@/components/ui/Logo";

export default function ContactsPage() {
  const contacts = useCardStore((s) => s.contacts);

  return (
    <div className="flex flex-1 flex-col px-5 pt-6">
      {/* Header */}
      <header className="mb-6 flex items-center justify-between">
        <div>
          <Logo size="sm" />
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
            {contacts.length} {contacts.length === 1 ? "Card" : "Cards"}
          </span>
        </div>
      </header>

      {/* Search bar */}
      <div className="relative mb-5">
        <svg
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-tertiary"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="search"
          id="search-contacts-input"
          placeholder="Search contacts..."
          className="h-11 w-full rounded-2xl border-none bg-surface pl-10 pr-4 text-sm text-text-primary outline-none transition-shadow duration-200 placeholder:text-text-tertiary focus:ring-2"
          style={{
            boxShadow: "var(--shadow-sm)",
            "--tw-ring-color": "var(--input-focus-ring)",
          } as React.CSSProperties}
        />
      </div>

      {/* Contacts list or empty state */}
      {contacts.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="flex flex-col gap-3">
          {contacts.map((contact, i) => (
            <ContactCard key={contact.id} contact={contact} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}

/* ── Empty State ─────────────────────────────────────────────────────────── */

function EmptyState() {
  return (
    <div className="animate-fade-in flex flex-1 flex-col items-center justify-center pb-20 text-center">
      {/* Illustration */}
      <div
        className="animate-float mb-6 flex h-28 w-28 items-center justify-center rounded-3xl"
        style={{ background: "var(--accent-primary-soft)" }}
      >
        <svg
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--accent-primary)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="4" width="20" height="16" rx="3" />
          <circle cx="8" cy="10" r="2" />
          <path d="M5 16c0-1.5 1.5-3 3-3s3 1.5 3 3" />
          <line x1="14" y1="9" x2="20" y2="9" />
          <line x1="14" y1="12" x2="18" y2="12" />
          <line x1="14" y1="15" x2="19" y2="15" />
        </svg>
      </div>

      <h2 className="mb-2 text-lg font-semibold text-text-primary">
        No cards scanned yet
      </h2>
      <p className="mb-6 max-w-[240px] text-sm leading-relaxed text-text-secondary">
        Tap the <span className="font-semibold text-accent">camera button</span>{" "}
        below to scan your first business card with AI.
      </p>

      {/* Animated arrow pointing to FAB */}
      <div className="flex flex-col items-center text-accent">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-bounce"
        >
          <line x1="12" y1="5" x2="12" y2="19" />
          <polyline points="19 12 12 19 5 12" />
        </svg>
      </div>
    </div>
  );
}

/* ── Contact Card ────────────────────────────────────────────────────────── */

interface ContactCardProps {
  contact: {
    id: string;
    name: string;
    title: string;
    company: string;
    email: string;
    phone: string;
    createdAt: number;
  };
  index: number;
}

function ContactCard({ contact, index }: ContactCardProps) {
  const initials = contact.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div
      className="animate-fade-in-up flex items-center gap-3.5 rounded-2xl bg-card-bg p-4 transition-all duration-200 hover:bg-surface-hover active:scale-[0.98]"
      style={{
        boxShadow: "var(--shadow-sm)",
        animationDelay: `${index * 0.05}s`,
      }}
    >
      {/* Avatar */}
      <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-white">
        {initials || "?"}
      </div>

      {/* Info */}
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-sm font-semibold text-text-primary">
          {contact.name}
        </span>
        {(contact.title || contact.company) && (
          <span className="truncate text-xs text-text-secondary">
            {[contact.title, contact.company].filter(Boolean).join(" · ")}
          </span>
        )}
      </div>

      {/* Chevron */}
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="var(--text-tertiary)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="9 18 15 12 9 6" />
      </svg>
    </div>
  );
}
