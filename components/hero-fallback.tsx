export function HeroFallback() {
  return (
    <svg
      viewBox="0 0 600 600"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="deck-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.16" />
          <stop offset="70%" stopColor="var(--accent)" stopOpacity="0.02" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="300" cy="310" r="250" fill="url(#deck-glow)" />

      <g
        fill="none"
        stroke="var(--accent)"
        strokeOpacity="0.22"
        strokeWidth="1"
      >
        <ellipse cx="300" cy="310" rx="80" ry="33" />
        <ellipse cx="300" cy="310" rx="150" ry="62" />
        <ellipse cx="300" cy="310" rx="220" ry="91" />
        <ellipse cx="300" cy="310" rx="280" ry="116" />
      </g>

      <g stroke="var(--accent)" strokeOpacity="0.16" strokeWidth="1">
        {Array.from({ length: 12 }, (_, i) => {
          const angle = (i / 12) * Math.PI * 2;
          return (
            <line
              key={i}
              x1="300"
              y1="310"
              x2={300 + Math.cos(angle) * 280}
              y2={310 + Math.sin(angle) * 116}
            />
          );
        })}
      </g>

      <ellipse
        cx="300"
        cy="310"
        rx="292"
        ry="121"
        fill="none"
        stroke="var(--accent)"
        strokeOpacity="0.55"
        strokeWidth="1"
      />

      <g fill="none" stroke="var(--accent)" strokeOpacity="0.5" strokeWidth="1.2">
        <path d="M300 310 Q 372 250 405 283" />
        <path d="M300 310 Q 232 236 175 351" />
        <path d="M300 310 Q 352 362 438 372" />
      </g>

      <g fill="var(--accent)">
        <circle cx="405" cy="283" r="3" opacity="0.95" />
        <circle cx="175" cy="351" r="3" opacity="0.95" />
        <circle cx="438" cy="372" r="3" opacity="0.95" />
        <circle cx="262" cy="288" r="2.4" opacity="0.7" />
        <circle cx="345" cy="327" r="2.4" opacity="0.7" />
        <circle cx="226" cy="331" r="2.4" opacity="0.7" />
        <circle cx="372" cy="347" r="2.4" opacity="0.7" />
        <circle cx="318" cy="272" r="2.4" opacity="0.7" />
      </g>

      <circle
        cx="300"
        cy="310"
        r="12"
        fill="none"
        stroke="var(--accent)"
        strokeOpacity="0.9"
        strokeWidth="1.5"
      />
      <circle cx="300" cy="310" r="3.5" fill="var(--accent)" />
    </svg>
  );
}
