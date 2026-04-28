"use client";

/* ═══════════════════════════════════════════════════════════════════════════
   ProcessingScreen — Shimmer skeleton displayed during Gemini API call
   ═══════════════════════════════════════════════════════════════════════════ */

export function ProcessingScreen() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 py-8">
      {/* Animated icon */}
      <div className="relative mb-8">
        <div
          className="flex h-20 w-20 items-center justify-center rounded-3xl"
          style={{ background: "var(--accent-primary-soft)" }}
        >
          <svg
            width="36"
            height="36"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--accent-primary)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="animate-pulse"
          >
            <path d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z" />
          </svg>
        </div>
        {/* Orbiting dots */}
        <div
          className="absolute inset-[-12px] rounded-full border-2 border-dashed"
          style={{
            borderColor: "var(--accent-primary)",
            opacity: 0.2,
            animation: "spin 8s linear infinite",
          }}
        />
      </div>

      {/* Status text */}
      <h2 className="mb-2 text-lg font-semibold text-text-primary">
        Analyzing Card...
      </h2>
      <p className="mb-8 text-center text-sm text-text-secondary">
        Gemini AI is extracting contact details
      </p>

      {/* Skeleton card preview */}
      <div
        className="w-full max-w-sm rounded-2xl p-5"
        style={{
          background: "var(--card-bg)",
          boxShadow: "var(--shadow-md)",
        }}
      >
        {/* Avatar skeleton */}
        <div className="mb-4 flex items-center gap-3">
          <div className="animate-shimmer h-11 w-11 flex-shrink-0 rounded-full" />
          <div className="flex flex-1 flex-col gap-2">
            <div className="animate-shimmer h-4 w-32 rounded-lg delay-1" />
            <div className="animate-shimmer h-3 w-24 rounded-lg delay-2" />
          </div>
        </div>

        {/* Field skeletons */}
        <div className="flex flex-col gap-3">
          {[
            { label: "Company", width: "w-40" },
            { label: "Email", width: "w-48" },
            { label: "Phone", width: "w-32" },
          ].map((field, i) => (
            <div key={field.label} className="flex flex-col gap-1.5">
              <div
                className="animate-shimmer h-3 w-14 rounded"
                style={{ animationDelay: `${(i + 2) * 0.1}s` }}
              />
              <div
                className={`animate-shimmer h-4 ${field.width} rounded-lg`}
                style={{ animationDelay: `${(i + 2) * 0.15}s` }}
              />
            </div>
          ))}
        </div>

        {/* Progress dots */}
        <div className="mt-5 flex items-center justify-center gap-1.5">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-1.5 w-1.5 rounded-full bg-accent"
              style={{
                animation: "pulse 1.4s ease-in-out infinite",
                animationDelay: `${i * 0.2}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Spinning keyframe */}
      <style jsx>{`
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes pulse {
          0%,
          100% {
            opacity: 0.3;
            transform: scale(0.8);
          }
          50% {
            opacity: 1;
            transform: scale(1.2);
          }
        }
      `}</style>
    </div>
  );
}
