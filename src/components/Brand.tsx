export function BrandMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      aria-hidden
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M10 22 L24 10 L38 22 V38 A4 4 0 0 1 34 42 H14 A4 4 0 0 1 10 38 Z"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
        className="text-primary"
      />
      {/* dog */}
      <ellipse cx="19" cy="31" rx="5" ry="4.2" fill="currentColor" className="text-primary" />
      <circle cx="16.2" cy="26.5" r="2.4" fill="currentColor" className="text-primary" />
      {/* cat */}
      <ellipse cx="29.5" cy="32" rx="4.2" ry="3.6" fill="currentColor" className="text-sky" />
      <path
        d="M26.2 27.2 L27.6 24.2 L29 27.2 M30 27.2 L31.4 24.2 L32.8 27.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-sky"
      />
      <circle cx="29.5" cy="23.2" r="2.1" fill="currentColor" className="text-sky" />
      {/* heart */}
      <path
        d="M24 8.2 C24 8.2 21.2 5.6 19.4 7.2 C17.8 8.6 18.2 11 19.8 12.2 L24 15.2 L28.2 12.2 C29.8 11 30.2 8.6 28.6 7.2 C26.8 5.6 24 8.2 24 8.2 Z"
        fill="currentColor"
        className="text-sky"
      />
    </svg>
  );
}

export function BrandWordmark({
  className = "",
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}) {
  const sizes = {
    sm: "text-xl",
    md: "text-2xl",
    lg: "text-4xl",
    xl: "text-5xl md:text-7xl lg:text-8xl",
  };

  return (
    <span className={`font-display inline-flex items-baseline tracking-tight ${sizes[size]} ${className}`}>
      <span className="text-primary">pet</span>
      <span className="text-sky">&nbsp;care</span>
    </span>
  );
}
