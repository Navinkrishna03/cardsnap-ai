"use client";

import { useCardStore } from "@/store/useCardStore";
import { useRouter } from "next/navigation";
import { useEffect, useState, useCallback } from "react";
import { draftEmail } from "@/app/_actions/draftEmail";

/* ═══════════════════════════════════════════════════════════════════════════
   Review Contact Page — Step 4A + 4B
   Editable extracted fields, AI Notes, Save, Draft Follow-Up Email
   ═══════════════════════════════════════════════════════════════════════════ */

interface FormData {
  name: string;
  title: string;
  company: string;
  email: string;
  phone: string;
  notes: string;
}

export default function ReviewPage() {
  const router = useRouter();
  const session = useCardStore((s) => s.session);
  const addContact = useCardStore((s) => s.addContact);
  const clearSession = useCardStore((s) => s.clearSession);

  const [form, setForm] = useState<FormData>({
    name: "",
    title: "",
    company: "",
    email: "",
    phone: "",
    notes: "",
  });

  const [showImageModal, setShowImageModal] = useState(false);

  // Email draft state
  const [emailDraft, setEmailDraft] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);

  // Redirect to scan if no data
  useEffect(() => {
    if (!session.extractedData) {
      router.replace("/scan");
    } else {
      setForm({
        name: session.extractedData.name || "",
        title: session.extractedData.title || "",
        company: session.extractedData.company || "",
        email: session.extractedData.email || "",
        phone: session.extractedData.phone || "",
        notes: "",
      });
    }
  }, [session.extractedData, router]);

  const updateField = useCallback(
    (field: keyof FormData, value: string) => {
      setForm((prev) => ({ ...prev, [field]: value }));
    },
    []
  );

  const handleSave = useCallback(() => {
    const saved = addContact({
      name: form.name,
      title: form.title,
      company: form.company,
      email: form.email,
      phone: form.phone,
      notes: form.notes,
      cardImage: session.capturedImage || undefined,
    });
    clearSession();
    router.push(`/review/success?id=${saved.id}`);
  }, [form, session.capturedImage, addContact, clearSession, router]);

  const handleDraftEmail = useCallback(async () => {
    setIsGenerating(true);
    setEmailError(null);
    setEmailDraft(null);

    const result = await draftEmail({
      name: form.name || "the contact",
      company: form.company || "their company",
      aiNotes: form.notes || "We recently connected at a professional event.",
    });

    if (result.success && result.email) {
      setEmailDraft(result.email);
    } else {
      setEmailError(result.error || "Failed to generate email.");
    }
    setIsGenerating(false);
  }, [form.name, form.company, form.notes]);

  const handleSendEmail = useCallback(() => {
    if (!emailDraft) return;
    const mailtoLink = `mailto:${encodeURIComponent(form.email)}?body=${encodeURIComponent(emailDraft)}`;
    window.open(mailtoLink, "_blank");
  }, [emailDraft, form.email]);

  if (!session.extractedData) return null;

  const fields: { key: keyof FormData; label: string; icon: string; type?: string }[] = [
    { key: "name", label: "Name", icon: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" },
    { key: "title", label: "Title", icon: "M20 7H4M16 3H8M5 21h14a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2z" },
    { key: "company", label: "Company", icon: "M3 21h18M3 7v14M21 7v14M6 11h2M6 15h2M14 11h2M14 15h2M10 21V11h4v10" },
    { key: "email", label: "Email", icon: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z", type: "email" },
    { key: "phone", label: "Phone", icon: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07", type: "tel" },
  ];

  return (
    <div className="flex flex-1 flex-col px-5 pt-6 pb-4">
      {/* Header */}
      <header className="mb-5 flex items-center gap-3">
        <button
          onClick={() => { clearSession(); router.push("/scan"); }}
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface transition-all hover:bg-surface-hover active:scale-95"
          id="review-back-btn"
          aria-label="Go back"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <div>
          <h1 className="text-lg font-bold text-text-primary">Review Contact</h1>
          <p className="text-xs text-text-secondary">Verify extracted details</p>
        </div>
      </header>

      {/* Scrollable content */}
      <div className="flex flex-1 flex-col gap-4 overflow-y-auto pb-4" style={{ scrollbarWidth: "thin" }}>
        {/* Card thumbnail */}
        {session.capturedImage && (
          <div className="animate-fade-in">
            <button
              onClick={() => setShowImageModal(true)}
              className="group relative w-full overflow-hidden rounded-2xl"
              style={{ boxShadow: "var(--shadow-md)" }}
              id="view-original-btn"
            >
              <img
                src={session.capturedImage}
                alt="Scanned business card"
                className="h-32 w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity group-hover:opacity-100">
                <span className="flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  View Original
                </span>
              </div>
              <div className="absolute bottom-2 left-2">
                <span className="flex items-center gap-1 rounded-full bg-black/40 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur-sm">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  View Original
                </span>
              </div>
            </button>
          </div>
        )}

        {/* Editable fields */}
        <div
          className="animate-fade-in-up rounded-2xl p-4"
          style={{ background: "var(--card-bg)", boxShadow: "var(--shadow-sm)" }}
        >
          <div className="flex flex-col gap-3.5">
            {fields.map((f) => (
              <div key={f.key}>
                <label
                  htmlFor={`field-${f.key}`}
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-text-tertiary"
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={f.icon} />
                    {f.key === "name" && <circle cx="12" cy="7" r="4" />}
                  </svg>
                  {f.label}
                </label>
                <input
                  id={`field-${f.key}`}
                  type={f.type || "text"}
                  value={form[f.key]}
                  onChange={(e) => updateField(f.key, e.target.value)}
                  placeholder={`Enter ${f.label.toLowerCase()}`}
                  className="review-input h-11 w-full rounded-xl border-none bg-surface px-3.5 text-sm text-text-primary outline-none transition-shadow duration-200 placeholder:text-text-tertiary"
                  style={{ boxShadow: "none" }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* AI Notes */}
        <div
          className="animate-fade-in-up delay-1 rounded-2xl p-4"
          style={{ background: "var(--card-bg)", boxShadow: "var(--shadow-sm)" }}
        >
          <label
            htmlFor="ai-notes"
            className="mb-1.5 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-text-tertiary"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z" />
            </svg>
            AI Notes
          </label>
          <p className="mb-2 text-[11px] text-text-tertiary">
            Add context about this person for AI-powered follow-ups
          </p>
          <textarea
            id="ai-notes"
            value={form.notes}
            onChange={(e) => updateField("notes", e.target.value)}
            placeholder="e.g., Met at TechFlow 2026, discussing Q3 partnership"
            rows={3}
            className="review-input w-full resize-none rounded-xl border-none bg-surface px-3.5 py-3 text-sm leading-relaxed text-text-primary outline-none transition-shadow duration-200 placeholder:text-text-tertiary"
          />
        </div>

        {/* Email Draft Section (4B) */}
        {emailDraft && (
          <div
            className="animate-scale-in rounded-2xl p-4"
            style={{ background: "var(--card-bg)", boxShadow: "var(--shadow-md)" }}
          >
            <div className="mb-3 flex items-center justify-between">
              <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                Draft Email
              </h3>
              <button
                onClick={handleDraftEmail}
                disabled={isGenerating}
                className="flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-medium text-accent transition-all hover:bg-accent-soft active:scale-95 disabled:opacity-50"
                id="regenerate-email-btn"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="23 4 23 10 17 10" />
                  <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
                </svg>
                Regenerate
              </button>
            </div>
            <div
              className="max-h-40 overflow-y-auto rounded-xl bg-surface p-3.5 text-sm leading-relaxed text-text-primary"
              style={{ scrollbarWidth: "thin" }}
            >
              {emailDraft}
            </div>
            <button
              onClick={handleSendEmail}
              className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-full border-2 border-accent text-sm font-semibold text-accent transition-all hover:bg-accent hover:text-white active:scale-[0.97]"
              id="send-email-btn"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
              Send via Email
            </button>
          </div>
        )}

        {emailError && (
          <div className="animate-scale-in rounded-2xl bg-error/10 p-4 text-center text-sm text-error">
            {emailError}
          </div>
        )}
      </div>

      {/* CTA Buttons — sticky bottom */}
      <div className="flex flex-col gap-2.5 pt-3">
        <button
          onClick={handleSave}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-accent text-base font-semibold text-white transition-all hover:bg-accent-hover active:scale-[0.97]"
          style={{ boxShadow: "var(--shadow-accent)" }}
          id="save-contact-btn"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          Save Contact
        </button>
        <button
          onClick={handleDraftEmail}
          disabled={isGenerating}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-full border-2 border-accent text-base font-semibold text-accent transition-all hover:bg-accent hover:text-white active:scale-[0.97] disabled:opacity-50"
          id="draft-email-btn"
        >
          {isGenerating ? (
            <>
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
              Generating...
            </>
          ) : (
            <>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              Draft Follow-Up Email
            </>
          )}
        </button>
      </div>

      {/* Image Modal */}
      {showImageModal && session.capturedImage && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 p-6 backdrop-blur-sm"
          onClick={() => setShowImageModal(false)}
        >
          <div className="animate-scale-in relative max-h-[80vh] max-w-lg overflow-hidden rounded-2xl" onClick={(e) => e.stopPropagation()}>
            <img src={session.capturedImage} alt="Original business card" className="h-full w-full object-contain" />
            <button
              onClick={() => setShowImageModal(false)}
              className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-colors hover:bg-black/70"
              aria-label="Close image"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
