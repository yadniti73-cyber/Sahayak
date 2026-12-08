// Decorative pieces shared by every page: gold sparkles, rings, dots.
// Purely visual; all are aria-hidden and pointer-events-none.

export function Sparkle({ size = 28, className = "", style, twinkle = true }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      style={style}
      className={`${twinkle ? "gs-twinkle" : ""} ${className}`}
    >
      <path
        d="M12 1.5c.9 5.6 4.9 9.6 10.5 10.5-5.6.9-9.6 4.9-10.5 10.5C11.1 16.9 7.1 12.9 1.5 12 7.1 11.1 11.1 7.1 12 1.5Z"
        fill="#fbbf24"
        stroke="#0b1736"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Soft white four-point star used in the bottom-right corner of the screenshots.
export function GhostSparkle({ size = 72, className = "" }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" className={className}>
      <path
        d="M12 1c.9 6 5 10.1 11 11-6 .9-10.1 5-11 11-.9-6-5-10.1-11-11 6-.9 10.1-5 11-11Z"
        fill="rgba(255,255,255,0.55)"
      />
    </svg>
  );
}

export function Ring({ size = 18, className = "", style }) {
  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size, ...style }}
      className={`absolute rounded-full border-[3px] border-amber-400 ${className}`}
    />
  );
}

export function Dot({ size = 12, className = "", style, color = "bg-amber-400" }) {
  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size, ...style }}
      className={`absolute rounded-full ${color} ${className}`}
    />
  );
}

// Sparkle clusters that frame a hero: one on each side of the headline.
export function HeroSparkles() {
  return (
    <div className="pointer-events-none absolute inset-0 hidden overflow-hidden md:block" aria-hidden="true">
      <Sparkle size={40} className="absolute left-[22%] top-[14%]" />
      <Sparkle size={22} className="absolute left-[20%] top-[34%]" style={{ animationDelay: ".8s" }} />
      <Dot size={10} className="absolute left-[21%] top-[10%]" />
      <Ring size={24} className="absolute left-[19%] top-[56%]" />
      <Dot size={16} className="absolute left-[24%] top-[74%]" />
      <Sparkle size={44} className="absolute right-[23%] top-[8%]" style={{ animationDelay: "1.2s" }} />
      <Sparkle size={22} className="absolute right-[27%] top-[22%]" style={{ animationDelay: ".4s" }} />
      <Ring size={32} className="absolute right-[20%] top-[34%]" />
      <Dot size={14} className="absolute right-[24%] top-[62%]" />
    </div>
  );
}

export function CornerSparkle() {
  return (
    <GhostSparkle
      size={90}
      className="pointer-events-none absolute bottom-4 right-6 hidden lg:block"
    />
  );
}
