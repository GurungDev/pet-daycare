import Image from "next/image";

type BrandLogoProps = {
  className?: string;
  /** Height of the logo in pixels (width scales automatically) */
  height?: number;
  priority?: boolean;
};

export function BrandLogo({ className = "", height = 48, priority = false }: BrandLogoProps) {
  const width = Math.round(height * 1.65);

  return (
    <span className={`inline-flex items-center ${className}`}>
      <Image
        src="/logo-new.png"
        alt="pet care"
        width={width}
        height={height}
        priority={priority}
        className="h-full w-auto object-contain"
        style={{ height: "100%", maxHeight: height, width: "auto" }}
      />
    </span>
  );
}

/** @deprecated Prefer BrandLogo — kept for text-only accents */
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
