"use client";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  className?: string;
}

const sizeMap = {
  sm: { icon: 32, text: "text-lg" },
  md: { icon: 40, text: "text-xl" },
  lg: { icon: 56, text: "text-3xl" },
};

export function Logo({ size = "md", showText = true, className = "" }: LogoProps) {
  const s = sizeMap[size];

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* Animated card icon */}
      <div
        className="relative flex items-center justify-center rounded-2xl bg-accent"
        style={{ width: s.icon, height: s.icon }}
      >
        {/* Card shape */}
        <svg
          width={s.icon * 0.55}
          height={s.icon * 0.55}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="2"
            y="4"
            width="20"
            height="16"
            rx="3"
            stroke="white"
            strokeWidth="2"
          />
          <circle cx="8" cy="10" r="2" fill="white" />
          <path
            d="M5 16c0-1.5 1.5-3 3-3s3 1.5 3 3"
            stroke="white"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <line x1="14" y1="9" x2="20" y2="9" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="14" y1="12" x2="18" y2="12" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="14" y1="15" x2="19" y2="15" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
        </svg>

        {/* AI sparkle */}
        <div className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent shadow-sm">
          <svg width="10" height="10" viewBox="0 0 16 16" fill="none">
            <path
              d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z"
              fill="white"
            />
          </svg>
        </div>
      </div>

      {showText && (
        <div className="flex flex-col leading-tight">
          <span className={`${s.text} font-bold tracking-tight text-text-primary`}>
            CardSnap
          </span>
          <span className="text-xs font-medium tracking-widest text-accent uppercase">
            AI
          </span>
        </div>
      )}
    </div>
  );
}
