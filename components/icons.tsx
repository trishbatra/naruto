export function ShurikenIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <path
        d="M50 2 L60 40 L98 50 L60 60 L50 98 L40 60 L2 50 L40 40 Z"
        fill="#8a7a60"
        stroke="#1a130c"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx="50" cy="50" r="9" fill="#1a130c" />
      <circle cx="50" cy="50" r="4" fill="#0c0906" />
    </svg>
  );
}

export function KunaiIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 100" className={className} aria-hidden>
      <path
        d="M20 2 L32 40 L20 52 L8 40 Z"
        fill="#8a7a60"
        stroke="#2a221a"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M20 2 L20 52" stroke="#5c5140" strokeWidth="1.5" />
      <rect x="16.5" y="52" width="7" height="24" rx="3" fill="#2a221a" />
      <circle
        cx="20"
        cy="85"
        r="9"
        fill="none"
        stroke="#2a221a"
        strokeWidth="4.5"
      />
    </svg>
  );
}

/** Rough horizontal ink-brush stroke, used under section titles. */
export function BrushStroke({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 14" className={className} aria-hidden preserveAspectRatio="none">
      <path
        d="M2 8 Q 30 4 70 7 T 150 6 T 230 8 T 298 6 L 297 9 Q 240 12 170 9 T 60 10 T 3 10 Z"
        fill="currentColor"
      />
    </svg>
  );
}
