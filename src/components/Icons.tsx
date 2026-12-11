type P = { className?: string; size?: number; style?: React.CSSProperties };

const base = (size = 20) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});

export const IconArrow = ({ size = 18, className }: P) => (
  <svg {...base(size)} className={className} aria-hidden="true">
    <path d="M19 12H5" />
    <path d="m11 18-6-6 6-6" />
  </svg>
);

export const IconPlay = ({ size = 18, className }: P) => (
  <svg {...base(size)} className={className} aria-hidden="true">
    <path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none" />
  </svg>
);

export const IconPause = ({ size = 18, className }: P) => (
  <svg {...base(size)} className={className} aria-hidden="true">
    <rect x="7" y="5" width="3.5" height="14" rx="1" fill="currentColor" stroke="none" />
    <rect x="13.5" y="5" width="3.5" height="14" rx="1" fill="currentColor" stroke="none" />
  </svg>
);

export const IconCheck = ({ size = 14, className }: P) => (
  <svg {...base(size)} className={className} aria-hidden="true" strokeWidth={2.6}>
    <path d="m4 12.5 5 5L20 6.5" />
  </svg>
);

export const IconX = ({ size = 14, className }: P) => (
  <svg {...base(size)} className={className} aria-hidden="true" strokeWidth={2.6}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const IconPlus = ({ size = 16, className }: P) => (
  <svg {...base(size)} className={className} aria-hidden="true">
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const IconClock = ({ size = 14, className }: P) => (
  <svg {...base(size)} className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3.5 2" />
  </svg>
);

export const IconBook = ({ size = 14, className }: P) => (
  <svg {...base(size)} className={className} aria-hidden="true">
    <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v15H6.5A2.5 2.5 0 0 0 4 20.5z" />
    <path d="M4 18.5V5.5" />
  </svg>
);

export const IconLayers = ({ size = 14, className }: P) => (
  <svg {...base(size)} className={className} aria-hidden="true">
    <path d="m12 3 8 4.5-8 4.5-8-4.5z" />
    <path d="m4 12.5 8 4.5 8-4.5" />
    <path d="m4 17 8 4.5 8-4.5" />
  </svg>
);

export const IconSpark = ({ size = 14, className }: P) => (
  <svg {...base(size)} className={className} aria-hidden="true">
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />
  </svg>
);

export const IconTarget = ({ size = 14, className }: P) => (
  <svg {...base(size)} className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="8.5" />
    <circle cx="12" cy="12" r="4.5" />
    <circle cx="12" cy="12" r="1" fill="currentColor" />
  </svg>
);

export const IconHeadphones = ({ size = 14, className }: P) => (
  <svg {...base(size)} className={className} aria-hidden="true">
    <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
    <rect x="2.5" y="13.5" width="4" height="6.5" rx="2" />
    <rect x="17.5" y="13.5" width="4" height="6.5" rx="2" />
  </svg>
);

export const IconGlobe = ({ size = 16, className }: P) => (
  <svg {...base(size)} className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.5 2.5 2.5 15 0 18M12 3c-2.5 2.5-2.5 15 0 18" />
  </svg>
);

export const IconMail = ({ size = 16, className }: P) => (
  <svg {...base(size)} className={className} aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="3" />
    <path d="m4 7 8 6 8-6" />
  </svg>
);

export const IconPin = ({ size = 16, className }: P) => (
  <svg {...base(size)} className={className} aria-hidden="true">
    <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" />
    <circle cx="12" cy="10" r="2.6" />
  </svg>
);

export const IconSearch = ({ size = 16, className }: P) => (
  <svg {...base(size)} className={className} aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <path d="m16.5 16.5 4 4" />
  </svg>
);

export const IconQuote = ({ size = 30, className }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M9.5 6C6.4 7.4 4.5 10 4.5 13.2c0 2.6 1.6 4.3 3.7 4.3 1.9 0 3.3-1.3 3.3-3.1 0-1.7-1.2-2.9-2.8-2.9-.3 0-.6 0-.8.1.4-1.6 1.7-3 3.3-3.7zM19 6c-3.1 1.4-5 4-5 7.2 0 2.6 1.6 4.3 3.7 4.3 1.9 0 3.3-1.3 3.3-3.1 0-1.7-1.2-2.9-2.8-2.9-.3 0-.6 0-.8.1.4-1.6 1.7-3 3.3-3.7z" />
  </svg>
);

/* chapter glyphs */
export const glyphs: Record<string, (p: P) => React.ReactElement> = {
  hex: ({ size = 26 }) => (
    <svg {...base(size)} aria-hidden="true">
      <path d="m12 2.6 8 4.6v9.6l-8 4.6-8-4.6V7.2z" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 9V5.4M14.6 13.5l3.2 1.9M9.4 13.5l-3.2 1.9" />
    </svg>
  ),
  balance: ({ size = 26 }) => (
    <svg {...base(size)} aria-hidden="true">
      <path d="M12 3v18M6 21h12" />
      <path d="M4 8h16" />
      <path d="M4 8 1.5 14h5zM20 8l-2.5 6h5z" />
    </svg>
  ),
  bolt: ({ size = 26 }) => (
    <svg {...base(size)} aria-hidden="true">
      <path d="M13 2 4.5 13.5H11l-1 8.5 8.5-11.5H12z" />
    </svg>
  ),
  flame: ({ size = 26 }) => (
    <svg {...base(size)} aria-hidden="true">
      <path d="M12 2.5c3.5 4 6 6.7 6 10.2A6 6 0 0 1 6 12.7c0-2 1-3.4 2.5-5 .3 1.4 1 2.2 2 2.6.4-2.6.7-5 1.5-7.8z" />
    </svg>
  ),
  atom: ({ size = 26 }) => (
    <svg {...base(size)} aria-hidden="true">
      <circle cx="12" cy="12" r="2.2" />
      <ellipse cx="12" cy="12" rx="9.5" ry="4.2" />
      <ellipse cx="12" cy="12" rx="9.5" ry="4.2" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9.5" ry="4.2" transform="rotate(120 12 12)" />
    </svg>
  ),
  flask: ({ size = 26 }) => (
    <svg {...base(size)} aria-hidden="true">
      <path d="M9 3h6M10 3v6.5L5.2 18a2.4 2.4 0 0 0 2.1 3.5h9.4a2.4 2.4 0 0 0 2.1-3.5L14 9.5V3" />
      <path d="M7.2 15h9.6" />
    </svg>
  ),
};

export const BrandMark = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m12 3.4 7 4v9.2l-7 4-7-4V7.4z" opacity="0.95" />
    <circle cx="12" cy="12" r="2.6" />
    <circle cx="12" cy="6.6" r="1.15" fill="#fff" stroke="none" />
    <circle cx="16.6" cy="14.8" r="1.15" fill="#fff" stroke="none" />
    <circle cx="7.4" cy="14.8" r="1.15" fill="#fff" stroke="none" />
  </svg>
);
