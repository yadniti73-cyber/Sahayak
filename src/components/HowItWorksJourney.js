"use client";

import { useState } from "react";
import {
  Bell,
  CalendarCheck,
  GraduationCap,
  Repeat,
  Search,
  ShieldCheck,
  TrendingUp,
  UserRound,
  Settings2,
} from "lucide-react";
import { PageHero } from "./PageHero";
import { StepFlow } from "./StepFlow";
import { Reveal } from "./Reveal";
import { JourneyIllustration } from "./JourneyIllustration";
import { Sparkle } from "./decor";

const seekerSteps = [
  { Icon: Search, title: "Search with intent", text: "Find mentors by category, city, language, session mode, rating, price, and availability." },
  { Icon: ShieldCheck, title: "Evaluate trust", text: "Review profile photo, verification, experience, languages, ratings, and completed sessions." },
  { Icon: CalendarCheck, title: "Request guidance", text: "Choose a date, time, session mode, and optional note. The mentor confirms or suggests a reschedule." },
  { Icon: Repeat, title: "Continue relationship", text: "Track sessions, leave reviews, save mentors, and return when you need the next conversation." },
];

const guideSteps = [
  { Icon: UserRound, label: "Profile", title: "Build your profile", text: "Highlight your expertise, connect your bank account, and get your verification badge." },
  { Icon: Settings2, label: "Set terms & pricing", title: "Set availability & pricing", text: "Control your own schedule, define session lengths, and set your consultation fees." },
  { Icon: Bell, label: "Review & accept", title: "Review & accept requests", text: "Get notified of session requests, review seeker's intent, and confidently confirm." },
  { Icon: TrendingUp, label: "Earn & grow", title: "Guide, earn & grow", text: "Host secure 1-on-1 sessions, receive direct payments, and build your digital reputation." },
];

const tabs = [
  { id: "seeker", label: "I need guidance" },
  { id: "guide", label: "I want to guide", Icon: GraduationCap },
];

export function HowItWorksJourney({ initialRole = "seeker" }) {
  const [role, setRole] = useState(initialRole === "guide" ? "guide" : "seeker");
  const guide = role === "guide";

  return (
    <>
      <PageHero
        eyebrow={guide ? "For mentors" : "For seekers"}
        eyebrowTone={guide ? "blue" : "green"}
        title="Four steps to a"
        highlight={guide ? "rewarding journey" : "successful journey"}
        serif
        align="left"
        aside={<JourneyIllustration role={role} className="mx-auto w-full max-w-[620px]" />}
      >
        <div role="tablist" aria-label="Choose your journey" className="gs-toggle">
          {tabs.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              role="tab"
              id={`journey-tab-${id}`}
              aria-selected={role === id}
              aria-controls="journey-panel"
              onClick={() => setRole(id)}
            >
              {label}
              {Icon && id === role ? <Icon size={18} className="ml-2 inline -translate-y-px text-amber-300" aria-hidden="true" /> : null}
            </button>
          ))}
        </div>
      </PageHero>

      <section
        id="journey-panel"
        role="tabpanel"
        aria-labelledby={`journey-tab-${role}`}
        className="relative pb-16 pt-10"
      >
        <Sparkle size={34} className="absolute left-6 top-0 hidden lg:block" />
        <Sparkle size={30} className="absolute bottom-6 right-8 hidden lg:block" />
        <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10">
          <Reveal key={role}>
            <StepFlow steps={guide ? guideSteps : seekerSteps} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
