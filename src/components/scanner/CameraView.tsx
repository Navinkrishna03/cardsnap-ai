"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import Webcam from "react-webcam";

/* ═══════════════════════════════════════════════════════════════════════════
   CameraView — WebRTC camera with alignment overlay
   Uses react-webcam with facingMode:"environment" for rear camera.
   Gracefully handles mount/unmount to prevent iOS/Android browser freezing.
   ═══════════════════════════════════════════════════════════════════════════ */

interface CameraViewProps {
  onCapture: (base64: string) => void;
  onClose: () => void;
}

const VIDEO_CONSTRAINTS: MediaTrackConstraints = {
  facingMode: { ideal: "environment" },
  width: { ideal: 1920 },
  height: { ideal: 1080 },
};

export function CameraView({ onCapture, onClose }: CameraViewProps) {
  const webcamRef = useRef<Webcam>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [cameraReady, setCameraReady] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);

  // Delayed mount for smoother transitions
  useEffect(() => {
    const timer = setTimeout(() => setIsMounted(true), 100);
    return () => {
      clearTimeout(timer);
      setIsMounted(false);
    };
  }, []);

  const handleUserMedia = useCallback(() => {
    setCameraReady(true);
    setCameraError(null);
  }, []);

  const handleUserMediaError = useCallback((error: string | DOMException) => {
    const msg =
      typeof error === "string"
        ? error
        : error.message || "Camera access denied";
    setCameraError(msg);
    setCameraReady(false);
  }, []);

  const handleCapture = useCallback(() => {
    if (!webcamRef.current || isCapturing) return;

    setIsCapturing(true);

    // Use requestAnimationFrame for smooth capture timing
    requestAnimationFrame(() => {
      const imageSrc = webcamRef.current?.getScreenshot({
        width: 1920,
        height: 1080,
      });

      if (imageSrc) {
        // Brief flash effect, then pass image
        setTimeout(() => {
          onCapture(imageSrc);
          setIsCapturing(false);
        }, 150);
      } else {
        setIsCapturing(false);
      }
    });
  }, [onCapture, isCapturing]);

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-black">
      {/* ── Camera Feed ──────────────────────────────────── */}
      <div className="relative flex flex-1 items-center justify-center overflow-hidden">
        {isMounted && !cameraError && (
          <Webcam
            ref={webcamRef}
            audio={false}
            screenshotFormat="image/jpeg"
            screenshotQuality={0.92}
            videoConstraints={VIDEO_CONSTRAINTS}
            onUserMedia={handleUserMedia}
            onUserMediaError={handleUserMediaError}
            className="h-full w-full object-cover"
            mirrored={false}
          />
        )}

        {/* Loading state */}
        {isMounted && !cameraReady && !cameraError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black">
            <div className="mb-4 h-10 w-10 animate-spin rounded-full border-3 border-white/20 border-t-white" />
            <p className="text-sm text-white/60">Starting camera...</p>
          </div>
        )}

        {/* Error state */}
        {cameraError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black px-8 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-500/20">
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ef4444"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="15" y1="9" x2="9" y2="15" />
                <line x1="9" y1="9" x2="15" y2="15" />
              </svg>
            </div>
            <p className="text-base font-medium text-white">
              Camera Unavailable
            </p>
            <p className="max-w-xs text-sm text-white/60">{cameraError}</p>
            <button
              onClick={onClose}
              className="mt-2 h-11 rounded-full bg-white/10 px-6 text-sm font-medium text-white transition-colors hover:bg-white/20"
            >
              Go Back
            </button>
          </div>
        )}

        {/* ── Alignment Overlay ───────────────────────────── */}
        {cameraReady && (
          <div className="animate-fade-in absolute inset-0 flex items-center justify-center">
            {/* Dimmed border regions */}
            <div className="absolute inset-0 bg-black/40" />

            {/* Clear card area */}
            <div className="relative mx-6 aspect-[1.75/1] w-full max-w-sm">
              {/* Cut-out effect */}
              <div
                className="absolute inset-0 rounded-2xl"
                style={{
                  boxShadow: "0 0 0 9999px rgba(0,0,0,0.45)",
                }}
              />

              {/* Corner brackets */}
              <CornerBracket position="top-left" />
              <CornerBracket position="top-right" />
              <CornerBracket position="bottom-left" />
              <CornerBracket position="bottom-right" />

              {/* Subtle border */}
              <div className="absolute inset-0 rounded-2xl border-2 border-white/30" />

              {/* Scanning line animation */}
              <div
                className="absolute left-4 right-4 h-0.5 rounded-full bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-60"
                style={{
                  animation: "scanLine 2.5s ease-in-out infinite",
                }}
              />
            </div>

            {/* Instruction text */}
            <div className="absolute bottom-32 left-0 right-0 text-center">
              <p className="text-sm font-medium text-white/90">
                Align the business card within the frame
              </p>
              <p className="mt-1 text-xs text-white/50">
                Hold steady for best results
              </p>
            </div>
          </div>
        )}

        {/* Capture flash effect */}
        {isCapturing && (
          <div className="absolute inset-0 z-50 bg-white/80 transition-opacity" />
        )}
      </div>

      {/* ── Bottom Controls ──────────────────────────────── */}
      <div className="safe-area-bottom flex items-center justify-between bg-black px-6 pb-8 pt-4">
        {/* Close button */}
        <button
          onClick={onClose}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20 active:scale-95"
          aria-label="Close camera"
          id="camera-close-btn"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {/* Shutter button */}
        <button
          onClick={handleCapture}
          disabled={!cameraReady || isCapturing}
          className="group relative flex h-[72px] w-[72px] items-center justify-center rounded-full transition-transform active:scale-90 disabled:opacity-40"
          aria-label="Capture business card"
          id="camera-shutter-btn"
        >
          {/* Outer ring */}
          <div className="absolute inset-0 rounded-full border-[3px] border-white" />
          {/* Inner circle */}
          <div className="h-[58px] w-[58px] rounded-full bg-white transition-all group-hover:bg-white/90 group-active:scale-90" />
        </button>

        {/* Placeholder for symmetry */}
        <div className="h-12 w-12" />
      </div>

      {/* Scanning line keyframe */}
      <style jsx>{`
        @keyframes scanLine {
          0%,
          100% {
            top: 10%;
            opacity: 0;
          }
          10% {
            opacity: 0.6;
          }
          50% {
            top: 85%;
            opacity: 0.6;
          }
          90% {
            opacity: 0.6;
          }
        }
      `}</style>
    </div>
  );
}

/* ── Corner Bracket SVG ──────────────────────────────────────────────────── */

function CornerBracket({
  position,
}: {
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}) {
  const posClasses = {
    "top-left": "-left-0.5 -top-0.5",
    "top-right": "-right-0.5 -top-0.5 rotate-90",
    "bottom-left": "-bottom-0.5 -left-0.5 -rotate-90",
    "bottom-right": "-bottom-0.5 -right-0.5 rotate-180",
  };

  return (
    <div className={`absolute ${posClasses[position]}`}>
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M2 26V8C2 4.68629 4.68629 2 8 2H26"
          stroke="white"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
