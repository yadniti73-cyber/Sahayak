"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  MessageCircle,
  MessageSquareHeart,
  ShieldCheck,
  Video,
} from "lucide-react";
import { GButton, gsButtonClass } from "./gs-ui";

// "Can't find your topic?" block. It hands the text to the contact form, which already has a backend.
export function GetMatched({ domainCount = 0 }) {
  const router = useRouter();
  const [text, setText] = useState("");

  function onSubmit(e) {
    e.preventDefault();
    const params = new URLSearchParams({ topic: "Support" });
    if (text.trim()) params.set("message", text.trim().slice(0, 1000));
    router.push(`/contact?${params.toString()}#contact-form`);
  }

  const pills = [
    [ShieldCheck, "100% verified experts"],
    [Video, "Direct 1-on-1 sessions"],
    [MessageSquareHeart, "Personal reply within 24 hours"],
  ];

  return (
    <div className="mx-auto max-w-5xl">
      <form
        onSubmit={onSubmit}
        className="rounded-[1.75rem] bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.12)] sm:p-8"
      >
        <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#0b1736] sm:text-4xl">
          {"Can’t find your exact topic? "}
          <span className="bg-gradient-to-r from-blue-700 to-emerald-600 bg-clip-text text-transparent">
            Let us match you
          </span>
        </h2>
        <p className="mt-3 text-lg leading-7 text-slate-700">
          {domainCount ? `We support ${domainCount} specialized domains. ` : ""}
          Tell us what you need and our team will help match the right verified
          expert.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={1000}
            rows={2}
            aria-label="Describe your topic or question"
            placeholder="Briefly describe your topic or question (e.g., goat farming subsidies, startup ESOPs)..."
            className="min-h-[72px] flex-1 resize-none rounded-xl border border-slate-300 bg-white px-4 py-3 text-[15px] text-[#0b1736] outline-none placeholder:text-slate-400 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100"
          />
          <button
            type="submit"
            className={gsButtonClass("green", "min-h-[72px] px-8 text-lg")}
          >
            Get Matched <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </form>

      <ul className="mt-8 flex flex-wrap justify-center gap-3">
        {pills.map(([Icon, label]) => (
          <li key={label} className="gs-pill gs-pill--white font-semibold">
            <Icon size={18} className="text-emerald-600" aria-hidden="true" />
            {label}
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-sky-200 bg-white/60 px-6 py-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-xl font-bold text-[#0b1736]">
            {"Can’t find the exact topic you're looking for?"}
          </p>
          <p className="mt-1 text-slate-600">
            Just let us know what you need and we will help match the right
            guide for you.
          </p>
        </div>
        <Link
          href="/contact?topic=Support#contact-form"
          className={gsButtonClass("navy", "shrink-0")}
        >
          Request a Custom Topic / Talk to Support
          <MessageCircle size={16} aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <GButton href="/mentors" arrow>
          Browse All Mentors
        </GButton>
        <GButton href="/register?role=mentor" variant="outline">
          Join as a Guide
        </GButton>
      </div>
    </div>
  );
}
