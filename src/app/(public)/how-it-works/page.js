import { Check, MapPin, Phone, Video } from "lucide-react";
import { PublicShell } from "@/components";
import { HowItWorksJourney } from "@/components/HowItWorksJourney";
import { HeroIconBackdrop } from "@/components/HeroIconBackdrop";
import { Reveal } from "@/components/Reveal";
import { Dot, Ring, Sparkle } from "@/components/decor";
import { Hl } from "@/components/gs-ui";

export const metadata = {
  title: "How it works | GuideShala",
  description:
    "Four steps for seekers and four for guides, plus everything you need to know before, during, and after your first session.",
};

const modes = [
  [Video, "Video session", "Talk one to one from home, with no travel."],
  [MapPin, "In person", "Meet at the guide's office or your own place for hands-on help."],
  [Phone, "Phone call", "A voice call for when video is hard: low bandwidth or an older phone."],
];

const statuses = [
  ["Requested", "amber", "Awaiting reply"],
  ["Rescheduled", "purple", "New time proposed"],
  ["Confirmed", "green", "Time & mode fixed"],
  ["Completed", "blue", "Time to review"],
];

const prep = [
  "Write your question in a sentence or two before you start.",
  "Pick the mode that suits you: video from home or in person.",
  "Choose a guide who speaks the language you are comfortable in.",
  "Add a short note to your request so the guide can prepare.",
  "Speak in the language you think in. The guide is there to understand you.",
];

export default async function HowItWorksPage({ searchParams }) {
  const sp = (await searchParams) || {};
  const initialRole = sp.role === "guide" || sp.role === "mentor" ? "guide" : "seeker";

  return (
    <PublicShell>
      <HowItWorksJourney initialRole={initialRole} />

      {/* Session success guide */}
      <section className="relative overflow-hidden border-t border-slate-200/60 pb-20 pt-14">
        <HeroIconBackdrop />
        <div className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden="true">
          <Sparkle size={40} className="absolute left-[9%] top-12" />
          <Sparkle size={22} className="absolute left-[7.5%] top-24" />
          <Dot size={10} className="absolute left-[10%] top-8" />
          <Ring size={24} className="absolute left-[8%] top-32" />
          <Dot size={16} className="absolute left-[11%] top-44" />
          <Sparkle size={44} className="absolute right-[9%] top-10" />
          <Sparkle size={22} className="absolute right-[13%] top-24" />
          <Ring size={32} className="absolute right-[7%] top-32" />
          <Dot size={14} className="absolute right-[11%] top-44" />
        </div>

        <div className="relative mx-auto w-full max-w-[1280px] px-6 lg:px-10">
          <Reveal className="text-center">
            <p className="text-lg font-bold uppercase tracking-wide text-emerald-700">Session success guide</p>
            <h2 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight text-[#0b1736] sm:text-6xl">
              Make the most of <Hl>your sessions</Hl>
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-lg text-slate-600 sm:text-xl">
              Everything you need to know before, during, and after your first conversation.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
            <div>
              <Reveal>
                <h3 className="text-3xl font-bold text-[#0b1736]">Pick the way you want to meet</h3>
              </Reveal>
              <div className="mt-6 grid gap-5 sm:grid-cols-3">
                {modes.map(([Icon, title, text], i) => (
                  <Reveal key={title} delay={i * 100}>
                    <div className="gs-card group h-full p-5 transition duration-200 hover:-translate-y-1">
                      <span className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-[#e4effb] text-[#2b6cc4]">
                        <Icon size={24} aria-hidden="true" />
                      </span>
                      <h4 className="mt-6 text-xl font-bold text-[#0b1736]">{title}</h4>
                      <p className="mt-2 text-[15px] leading-6 text-slate-700">{text}</p>
                    </div>
                  </Reveal>
                ))}
              </div>

              <hr className="my-10 border-slate-300/60" />

              <Reveal>
                <h3 className="text-3xl font-bold text-[#0b1736]">What the request status means</h3>
                <ul className="mt-6 flex flex-wrap gap-4">
                  {statuses.map(([label, tone, text]) => (
                    <li key={label} className={`gs-pill gs-pill--${tone} text-lg`}>
                      <span><b>{label}:</b> {text}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-slate-600">
                  A guide can also decline a request, and either side can cancel before the session.
                </p>
              </Reveal>
            </div>

            <div>
              <Reveal>
                <h3 className="text-3xl font-bold leading-tight text-[#0b1736]">Small things that make a session better</h3>
              </Reveal>
              <Reveal delay={120}>
                <div className="gs-card mt-6 p-6">
                  <ul className="grid gap-5">
                    {prep.map((item) => (
                      <li key={item} className="flex gap-4 text-lg leading-7 text-[#0b1736]">
                        <Check size={22} strokeWidth={2.2} className="mt-1 shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
