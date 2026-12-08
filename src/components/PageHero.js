import { SectionHeading } from "./app-primitives";
import { Reveal } from "./Reveal";
import { HeroIconBackdrop } from "./HeroIconBackdrop";
import { CornerSparkle, HeroSparkles } from "./decor";

// Shared top-of-page block so every route opens like the design screenshots:
// faint category icons, gold sparkles, eyebrow, gradient headline, optional
// illustration (`aside`) and optional extra controls (`children`).
//   align="center"  centred headline (default, as in "Make the most of your sessions")
//   align="left"    left headline with `aside` on the right (as in "Four steps to a ...")
//   serif           use the serif display face for the headline
export function PageHero({
  eyebrow,
  eyebrowTone = "green",
  title,
  highlight,
  description,
  children,
  aside,
  align,
  serif = false,
  sparkles,
  size = "lg",
}) {
  const left = (align || (aside ? "left" : "center")) === "left";
  const showSparkles = sparkles ?? !left;
  return (
    <section className="relative overflow-hidden border-b border-slate-200/60 py-12 lg:py-16">
      <HeroIconBackdrop />
      {showSparkles ? <HeroSparkles /> : null}
      <CornerSparkle />
      <div
        className={`app-container relative grid items-center gap-10 ${
          aside ? "lg:grid-cols-[1.05fr_0.95fr]" : ""
        }`}
      >
        <div className={left ? "lg:pl-10" : ""}>
          <Reveal>
            <SectionHeading
              eyebrow={eyebrow}
              eyebrowTone={eyebrowTone}
              title={title}
              highlight={highlight}
              description={description}
              align={left ? "left" : "center"}
              serif={serif}
              size={size}
            />
          </Reveal>
          {children ? (
            <Reveal
              delay={150}
              className={`mt-7 ${left ? "" : "flex flex-wrap justify-center"}`}
            >
              {children}
            </Reveal>
          ) : null}
        </div>
        {aside ? <Reveal delay={200}>{aside}</Reveal> : null}
      </div>
    </section>
  );
}

const tones = {
  white: "",
  blue: "bg-section-blue",
  green: "bg-section-green",
  wash: "bg-section-blue",
};

// A page section with an optional animated heading.
export function Section({ id, tone = "white", eyebrow, title, highlight, description, align = "left", className = "", children }) {
  return (
    <section id={id} className={`${tones[tone]} py-12 ${className}`}>
      <div className="app-container">
        {title ? (
          <Reveal>
            <SectionHeading as="h2" size="sm" eyebrow={eyebrow} title={title} highlight={highlight} description={description} align={align} />
          </Reveal>
        ) : null}
        <div className={title ? "mt-8" : ""}>{children}</div>
      </div>
    </section>
  );
}

export function IconTile({ Icon, label, detail }) {
  return (
    <div className="app-card group flex h-full items-center gap-3 p-4 transition duration-200 hover:-translate-y-1 hover:shadow-soft">
      <span className="shrink-0 rounded-full bg-[#eceff5] p-2.5 text-[#0b1736] transition group-hover:bg-emerald-50 group-hover:text-emerald-700">
        <Icon size={20} aria-hidden="true" />
      </span>
      <div>
        <p className="text-sm font-semibold text-[#0b1736]">{label}</p>
        {detail ? <p className="text-xs leading-5 text-slate-600">{detail}</p> : null}
      </div>
    </div>
  );
}

export function NumberDot({ n }) {
  return (
    <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#0b1736] text-base font-bold text-white shadow-[0_4px_10px_rgba(11,23,54,0.3)]">
      {n}
    </span>
  );
}
