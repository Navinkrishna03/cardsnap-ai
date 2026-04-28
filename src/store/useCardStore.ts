import { create } from "zustand";
import { persist } from "zustand/middleware";

/* ═══════════════════════════════════════════════════════════════════════════
   CardSnap AI — Central State Management (Zustand)
   Holds scanned contacts, current scan session, and app preferences.
   ═══════════════════════════════════════════════════════════════════════════ */

/** Shape of a single extracted contact */
export interface Contact {
  id: string;
  name: string;
  title: string;
  company: string;
  email: string;
  phone: string;
  notes: string;
  /** Base64 image of the original scanned card */
  cardImage?: string;
  createdAt: number;
}

/** Transient data for the current scan/review session */
export interface ScanSession {
  /** Raw base64 image captured from the camera */
  capturedImage: string | null;
  /** Extracted data from Gemini (before user edits) */
  extractedData: Partial<Contact> | null;
  /** Whether the AI is currently processing */
  isProcessing: boolean;
  /** Error message from the extraction pipeline */
  error: string | null;
}

interface CardStore {
  /* ── Persisted state ─────────────────────────────────────── */
  contacts: Contact[];
  
  /* ── Transient session state (not persisted) ─────────────── */
  session: ScanSession;

  /* ── Contact CRUD ────────────────────────────────────────── */
  addContact: (contact: Omit<Contact, "id" | "createdAt">) => Contact;
  updateContact: (id: string, updates: Partial<Contact>) => void;
  deleteContact: (id: string) => void;
  getContact: (id: string) => Contact | undefined;

  /* ── Scan session management ─────────────────────────────── */
  setCapturedImage: (base64: string) => void;
  setExtractedData: (data: Partial<Contact>) => void;
  setProcessing: (v: boolean) => void;
  setSessionError: (error: string | null) => void;
  clearSession: () => void;
}

const emptySession: ScanSession = {
  capturedImage: null,
  extractedData: null,
  isProcessing: false,
  error: null,
};

export const useCardStore = create<CardStore>()(
  persist(
    (set, get) => ({
      /* ── Initial state ───────────────────────────────────── */
      contacts: [],
      session: { ...emptySession },

      /* ── Contact CRUD ────────────────────────────────────── */
      addContact: (contact) => {
        const newContact: Contact = {
          ...contact,
          id: crypto.randomUUID(),
          createdAt: Date.now(),
        };
        set((s) => ({ contacts: [newContact, ...s.contacts] }));
        return newContact;
      },

      updateContact: (id, updates) =>
        set((s) => ({
          contacts: s.contacts.map((c) =>
            c.id === id ? { ...c, ...updates } : c
          ),
        })),

      deleteContact: (id) =>
        set((s) => ({
          contacts: s.contacts.filter((c) => c.id !== id),
        })),

      getContact: (id) => get().contacts.find((c) => c.id === id),

      /* ── Scan session management ─────────────────────────── */
      setCapturedImage: (base64) =>
        set((s) => ({
          session: { ...s.session, capturedImage: base64, error: null },
        })),

      setExtractedData: (data) =>
        set((s) => ({
          session: { ...s.session, extractedData: data, isProcessing: false },
        })),

      setProcessing: (v) =>
        set((s) => ({
          session: { ...s.session, isProcessing: v, error: null },
        })),

      setSessionError: (error) =>
        set((s) => ({
          session: { ...s.session, error, isProcessing: false },
        })),

      clearSession: () => set({ session: { ...emptySession } }),
    }),
    {
      name: "cardsnap-storage",
      // Only persist contacts, not the transient session
      partialize: (state) => ({ contacts: state.contacts }),
    }
  )
);
