"use client";

import { useParams, useRouter } from "next/navigation";
import { useCardStore } from "@/store/useCardStore";

/* ═══════════════════════════════════════════════════════════════════════════
   Contact Detail — View a saved contact
   ═══════════════════════════════════════════════════════════════════════════ */

export default function ContactDetailPage() {
  const params = useParams();
  const router = useRouter();
  const getContact = useCardStore((s) => s.getContact);
  const deleteContact = useCardStore((s) => s.deleteContact);

  const contact = getContact(params.id as string);

  if (!contact) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
        <p className="mb-4 text-sm text-text-secondary">Contact not found</p>
        <button
          onClick={() => router.push("/contacts")}
          className="h-10 rounded-full bg-accent px-6 text-sm font-semibold text-white"
        >
          Back to Contacts
        </button>
      </div>
    );
  }

  const initials = contact.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const details = [
    { label: "Title", value: contact.title, icon: "M20 7H4M16 3H8M5 21h14a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2z" },
    { label: "Company", value: contact.company, icon: "M3 21h18M3 7v14M21 7v14M6 11h2M6 15h2M14 11h2M14 15h2M10 21V11h4v10" },
    { label: "Email", value: contact.email, href: `mailto:${contact.email}`, icon: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" },
    { label: "Phone", value: contact.phone, href: `tel:${contact.phone}`, icon: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07" },
  ];

  return (
    <div className="flex flex-1 flex-col px-5 pt-6 pb-4">
      {/* Header */}
      <header className="mb-5 flex items-center gap-3">
        <button
          onClick={() => router.push("/contacts")}
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface transition-all hover:bg-surface-hover active:scale-95"
          id="detail-back-btn"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <h1 className="text-lg font-bold text-text-primary">Contact</h1>
      </header>

      {/* Profile card */}
      <div
        className="animate-fade-in-up mb-4 flex flex-col items-center rounded-2xl p-6"
        style={{ background: "var(--card-bg)", boxShadow: "var(--shadow-md)" }}
      >
        <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-accent text-xl font-bold text-white">
          {initials || "?"}
        </div>
        <h2 className="text-lg font-bold text-text-primary">{contact.name}</h2>
        {contact.title && (
          <p className="text-sm text-text-secondary">{contact.title}</p>
        )}
        {contact.company && (
          <p className="text-xs text-text-tertiary">{contact.company}</p>
        )}
      </div>

      {/* Details */}
      <div
        className="animate-fade-in-up delay-1 mb-4 flex flex-col gap-3 rounded-2xl p-4"
        style={{ background: "var(--card-bg)", boxShadow: "var(--shadow-sm)" }}
      >
        {details.map((d) =>
          d.value ? (
            <div key={d.label} className="flex items-start gap-3">
              <div className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg" style={{ background: "var(--accent-primary-soft)" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d={d.icon} />
                </svg>
              </div>
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="text-[10px] font-medium uppercase tracking-wider text-text-tertiary">{d.label}</span>
                {d.href ? (
                  <a href={d.href} className="truncate text-sm font-medium text-accent hover:underline">{d.value}</a>
                ) : (
                  <span className="truncate text-sm font-medium text-text-primary">{d.value}</span>
                )}
              </div>
            </div>
          ) : null
        )}
      </div>

      {/* Notes */}
      {contact.notes && (
        <div
          className="animate-fade-in-up delay-2 mb-4 rounded-2xl p-4"
          style={{ background: "var(--card-bg)", boxShadow: "var(--shadow-sm)" }}
        >
          <h3 className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-text-tertiary">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z" />
            </svg>
            AI Notes
          </h3>
          <p className="text-sm leading-relaxed text-text-secondary">{contact.notes}</p>
        </div>
      )}

      {/* Card image */}
      {contact.cardImage && (
        <div
          className="animate-fade-in-up delay-3 mb-4 overflow-hidden rounded-2xl"
          style={{ boxShadow: "var(--shadow-sm)" }}
        >
          <img src={contact.cardImage} alt="Scanned card" className="h-40 w-full object-cover" />
        </div>
      )}

      {/* Delete */}
      <div className="mt-auto pt-4">
        <button
          onClick={() => { deleteContact(contact.id); router.push("/contacts"); }}
          className="flex h-10 w-full items-center justify-center gap-2 rounded-xl text-sm font-medium text-error transition-all hover:bg-error/10 active:scale-[0.97]"
          id="delete-contact-btn"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          </svg>
          Delete Contact
        </button>
      </div>
    </div>
  );
}
