export function PlaceholderImage({ title, className }: { title?: string; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 9"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="placeholder-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop
            offset="0%"
            className="[stop-color:var(--color-gray-200)]"
            stopColor="oklch(var(--color-gray-200))"
          />
          <stop
            offset="100%"
            className="[stop-color:var(--color-gray-100)]"
            stopColor="oklch(var(--color-gray-100))"
          />
        </linearGradient>
        <pattern id="placeholder-grid" width="1" height="0.5625" patternUnits="userSpaceOnUse">
          <path
            d="M 1 0 L 0 0 0 0.5625"
            fill="none"
            stroke="oklch(var(--color-gray-400))"
            strokeOpacity="0.15"
            strokeWidth="0.02"
          />
        </pattern>
      </defs>
      <rect width="16" height="9" fill="url(#placeholder-grad)" />
      <rect width="16" height="9" fill="url(#placeholder-grid)" />
      <g transform="translate(8, 4.5)" textAnchor="middle">
        <rect
          x="-1.2"
          y="-1.2"
          width="2.4"
          height="2.4"
          rx="0.3"
          fill="oklch(var(--color-gray-500))"
          fillOpacity="0.1"
        />
        <path
          d="M -0.6 0.4 L -0.2 -0.1 L 0.1 0.2 L 0.4 -0.4 L 0.7 0.4 Z"
          fill="oklch(var(--color-gray-500))"
          fillOpacity="0.4"
        />
        <circle cx="-0.4" cy="-0.5" r="0.2" fill="oklch(var(--color-gray-400))" fillOpacity="0.5" />
      </g>
      {title && (
        <text
          x="8"
          y="7.5"
          textAnchor="middle"
          fontSize="0.5"
          fontFamily="system-ui, sans-serif"
          fill="oklch(var(--color-gray-500))"
          fillOpacity="0.6">
          {title}
        </text>
      )}
    </svg>
  );
}
