type BrandLogoProps = {
  className?: string;
};

export function BrandLogo({ className }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      role="img"
      aria-label="Quran and Sunnah Nexus Academy logo"
      className={className}
    >
      <defs>
        <linearGradient id="qsna-mark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#174C3A" />
          <stop offset="100%" stopColor="#0B2A20" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="46" height="46" rx="13" fill="url(#qsna-mark)" />
      <rect
        x="1.75"
        y="1.75"
        width="44.5"
        height="44.5"
        rx="12.25"
        fill="none"
        stroke="#D9B25A"
        strokeOpacity="0.85"
        strokeWidth="1.5"
      />
      <g stroke="#D9B25A" strokeWidth="1.1" strokeOpacity="0.95" fill="none">
        <path d="M24 6.5 30 14 39.5 14 34.2 21.2 39.5 28.4 30 28.4 24 35.9 18 28.4 8.5 28.4 13.8 21.2 8.5 14 18 14Z" />
      </g>
      <path
        d="M18.2 32.6V25.2c0-3.4 2.6-5.8 5.8-5.8s5.8 2.4 5.8 5.8v7.4"
        fill="none"
        stroke="#F7F4EC"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M14.8 34.2c3.1-1.8 6.3-1.8 9.2-.4 2.9-1.4 6.1-1.4 9.2.4"
        fill="none"
        stroke="#F7F4EC"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path d="M24 33.8v3.4" stroke="#D9B25A" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="24" cy="15.2" r="1.6" fill="#D9B25A" />
    </svg>
  );
}
