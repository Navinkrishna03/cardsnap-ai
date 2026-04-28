"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { CameraView } from "@/components/scanner/CameraView";
import { ProcessingScreen } from "@/components/scanner/ProcessingScreen";
import { processCard } from "@/app/_actions/processCard";
import { useCardStore } from "@/store/useCardStore";

/* ═══════════════════════════════════════════════════════════════════════════
   Scan Page — Orchestrates the Camera → Processing → Review flow
   States: idle | camera | processing | error
   ═══════════════════════════════════════════════════════════════════════════ */

type ScanState = "idle" | "camera" | "processing" | "error";

export default function ScanPage() {
  const router = useRouter();
  const [scanState, setScanState] = useState<ScanState>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    setCapturedImage,
    setExtractedData,
    setProcessing,
    setSessionError,
    clearSession,
  } = useCardStore();

  const handleOpenCamera = useCallback(() => {
    clearSession();
    setScanState("camera");
  }, [clearSession]);

  const handleCloseCamera = useCallback(() => {
    setScanState("idle");
  }, []);

  const handleCapture = useCallback(
    async (base64Image: string) => {
      // Save the captured image to state
      setCapturedImage(base64Image);
      setScanState("processing");
      setProcessing(true);

      try {
        const result = await processCard(base64Image);

        if (result.success && result.data) {
          setExtractedData({
            name: result.data.Name,
            title: result.data.Title,
            company: result.data.Company,
            email: result.data.Email,
            phone: result.data.Phone,
          });
          // Navigate to review screen (will be built in Step 4)
          router.push("/review");
        } else {
          setSessionError(result.error || "Failed to extract card data");
          setErrorMessage(result.error || "Failed to extract card data");
          setScanState("error");
        }
      } catch (err) {
        const msg =
          err instanceof Error ? err.message : "An unexpected error occurred";
        setSessionError(msg);
        setErrorMessage(msg);
        setScanState("error");
      }
    },
    [
      setCapturedImage,
      setProcessing,
      setExtractedData,
      setSessionError,
      router,
    ]
  );

  const handleRetry = useCallback(() => {
    clearSession();
    setErrorMessage(null);
    setScanState("camera");
  }, [clearSession]);

  // ── Camera State ─────────────────────────────────────
  if (scanState === "camera") {
    return <CameraView onCapture={handleCapture} onClose={handleCloseCamera} />;
  }

  // ── Processing State ─────────────────────────────────
  if (scanState === "processing") {
    return <ProcessingScreen />;
  }

  // ── Error State ──────────────────────────────────────
  if (scanState === "error") {
    return (
      <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
        <div
          className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl"
          style={{ background: "rgba(239, 68, 68, 0.1)" }}
        >
          <svg
            width="36"
            height="36"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--error)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>
        <h2 className="mb-2 text-lg font-semibold text-text-primary">
          Extraction Failed
        </h2>
        <p className="mb-6 max-w-xs text-sm leading-relaxed text-text-secondary">
          {errorMessage}
        </p>
        <div className="flex gap-3">
          <button
            onClick={handleRetry}
            className="flex h-11 items-center justify-center rounded-full bg-accent px-6 text-sm font-semibold text-white transition-all hover:bg-accent-hover active:scale-[0.97]"
            style={{ boxShadow: "var(--shadow-accent)" }}
            id="retry-scan-btn"
          >
            Try Again
          </button>
          <button
            onClick={() => setScanState("idle")}
            className="flex h-11 items-center justify-center rounded-full border border-border px-6 text-sm font-medium text-text-primary transition-all hover:bg-surface-hover active:scale-[0.97]"
            id="cancel-scan-btn"
          >
            Cancel
          </button>
        </div>
      </div>
    );
  }

  // ── Idle State (default) ─────────────────────────────
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-5 text-center">
      <div
        className="animate-float mb-6 flex h-24 w-24 items-center justify-center rounded-3xl"
        style={{ background: "var(--accent-primary-soft)" }}
      >
        <svg
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--accent-primary)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
          <circle cx="12" cy="13" r="4" />
        </svg>
      </div>
      <h2 className="mb-2 text-lg font-semibold text-text-primary">
        Scan a Business Card
      </h2>
      <p className="mb-6 max-w-[260px] text-sm leading-relaxed text-text-secondary">
        Point your camera at a business card and our AI will extract the contact
        details instantly.
      </p>

      <button
        onClick={handleOpenCamera}
        className="flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-8 text-base font-semibold text-white transition-all hover:bg-accent-hover active:scale-[0.97]"
        style={{ boxShadow: "var(--shadow-accent)" }}
        id="open-camera-btn"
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
        Open Camera
      </button>
    </div>
  );
}
