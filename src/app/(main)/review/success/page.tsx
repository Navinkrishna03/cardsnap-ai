"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, Suspense } from "react";
import { useCardStore } from "@/store/useCardStore";

/* ═══════════════════════════════════════════════════════════════════════════
   Success Screen — Step 4C
   Animated checkmark, auto-redirect after 3s, View Contact / Scan Another
   ═══════════════════════════════════════════════════════════════════════════ */

function SuccessContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const contactId = searchParams.get("id");
  const getContact = useCardStore((s) => s.getContact);
  const [show, setShow] = useState(false);

  // Trigger entrance animation
  useEffect(() => {
    const t = setTimeout(() => setShow(true), 50);
    return () => clearTimeout(t);
  }, []);

  // Auto-redirect after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/contacts");
    }, 3000);
    return () => clearTimeout(timer);
  }, [router]);

  const contact = contactId ? getContact(contactId) : null;

  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
      {/* Checkmark animation */}
      <div
        className="success-checkmark-container mb-6"
        style={{ opacity: show ? 1 : 0, transform: show ? "scale(1)" : "scale(0.3)" }}
      >
        {/* Outer glow ring */}
        <div className="success-ring" />

        {/* Checkmark circle */}
        <div className="success-circle">
          <svg
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="success-check-svg"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
      </div>

      {/* Success text */}
      <h1
        className="mb-2 text-2xl font-bold text-text-primary"
        style={{
          opacity: show ? 1 : 0,
          transform: show ? "translateY(0)" : "translateY(12px)",
          transition: "all 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.3s",
        }}
      >
        Contact Saved!
      </h1>

      {contact && (
        <p
          className="mb-1 text-sm text-text-secondary"
          style={{
            opacity: show ? 1 : 0,
            transform: show ? "translateY(0)" : "translateY(12px)",
            transition: "all 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.4s",
          }}
        >
          {contact.name}{contact.company ? ` · ${contact.company}` : ""}
        </p>
      )}

      <p
        className="mb-8 text-xs text-text-tertiary"
        style={{
          opacity: show ? 1 : 0,
          transform: show ? "translateY(0)" : "translateY(12px)",
          transition: "all 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.5s",
        }}
      >
        Redirecting to contacts in a moment...
      </p>

      {/* Action buttons */}
      <div
        className="flex w-full max-w-xs flex-col gap-2.5"
        style={{
          opacity: show ? 1 : 0,
          transform: show ? "translateY(0)" : "translateY(16px)",
          transition: "all 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.6s",
        }}
      >
        {contactId && (
          <button
            onClick={() => router.push(`/contacts/${contactId}`)}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-accent text-base font-semibold text-white transition-all hover:bg-accent-hover active:scale-[0.97]"
            style={{ boxShadow: "var(--shadow-accent)" }}
            id="view-contact-btn"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            View Contact
          </button>
        )}
        <button
          onClick={() => router.push("/scan")}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-full border-2 border-border text-base font-medium text-text-primary transition-all hover:bg-surface-hover active:scale-[0.97]"
          id="scan-another-btn"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
            <circle cx="12" cy="13" r="4" />
          </svg>
          Scan Another Card
        </button>
      </div>

      {/* CSS keyframe animations — no external library */}
      <style jsx>{`
        .success-checkmark-container {
          position: relative;
          width: 120px;
          height: 120px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1),
                      transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .success-ring {
          position: absolute;
          inset: -8px;
          border-radius: 9999px;
          background: var(--success);
          opacity: 0.15;
          animation: successPulse 2s ease-in-out infinite;
        }

        .success-circle {
          width: 96px;
          height: 96px;
          border-radius: 9999px;
          background: var(--success);
          display: flex;
          align-items: center;
          justify-content: center;
          animation: successScaleIn 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.1s both;
          box-shadow: 0 8px 32px rgba(16, 185, 129, 0.35);
        }

        .success-check-svg {
          animation: successCheckDraw 0.4s ease-out 0.5s both;
        }

        @keyframes successScaleIn {
          from {
            opacity: 0;
            transform: scale(0.3);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes successCheckDraw {
          from {
            opacity: 0;
            transform: scale(0.5);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes successPulse {
          0%, 100% { transform: scale(1); opacity: 0.15; }
          50% { transform: scale(1.15); opacity: 0.08; }
        }
      `}</style>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={
      <div className="flex flex-1 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-3 border-accent/20 border-t-accent" />
      </div>
    }>
      <SuccessContent />
    </Suspense>
  );
}
