"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { HeroFigure } from "@/components/hero-figure";
import { ArrowUpRight, CaretDown } from "@/components/icons";

const lines = [
  ["AI", "SEO", "Software", "That", "Gets"],
  ["Local", "Businesses", "Found,"],
  ["Booked", "and", "Reviewed"],
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    section.classList.add("hero-ready");
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const copy = copyRef.current;
    if (!section || !copy) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onScroll = () => {
      const rect = section.getBoundingClientRect();
      const progress = Math.min(
        1,
        Math.max(0, -rect.top / Math.max(rect.height, 1)),
      );
      copy.style.transform = `translateY(${progress * -80}px)`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  let wordIndex = 0;

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-label="Introduction"
      className="hero-stage relative isolate overflow-hidden">
      <div className="hero-haze" aria-hidden="true" />
      <div className="hero-bloom" aria-hidden="true" />
      <div className="hero-floor" aria-hidden="true" />
      <div className="frame relative flex min-h-[100dvh] flex-col pt-28 md:pt-[7.5rem]">
        <div className="relative grid flex-1 items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div
            ref={copyRef}
            className="relative z-20 max-w-[640px] will-change-transform lg:-mt-40">
            <h1 className="w-fit max-w-full font-display text-[clamp(2.3rem,3.6vw,3.6rem)] font-medium leading-[1.06] tracking-[-0.035em] text-white">
              {lines.map((line, lineIndex) => (
                <span
                  key={line.join(" ")}
                  className="block md:whitespace-nowrap">
                  {line.map((word, index) => {
                    const delay = wordIndex;
                    wordIndex += 1;
                    const accent =
                      lineIndex === lines.length - 1 &&
                      index === line.length - 1;
                    return (
                      <span key={word} className="hero-mask">
                        <span
                          className={`hero-word ${accent ? "hero-accent" : ""}`}
                          style={{ animationDelay: `${0.1 + delay * 0.045}s` }}>
                          {word}
                        </span>
                        {index < line.length - 1 ? "\u00a0" : ""}
                      </span>
                    );
                  })}
                </span>
              ))}
            </h1>
            <p
              className="hero-rise mt-6 max-w-136 text-[0.98rem] leading-relaxed text-[#ffffff9e]"
              style={{ animationDelay: "0.5s" }}>
              AI SEO For Me connects your Google Business Profile, website,
              social media, reviews and AI search into one automated system.
              Customers find you on Google, Maps and ChatGPT-style answers, AI
              agents reply and book the job, and every lead, appointment and
              payment lands in Growth OS.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/growthos-free-trial"
                className="hero-rise inline-flex h-12.5 items-center justify-center gap-2.5 rounded-full bg-white px-6 text-[0.95rem] font-medium tracking-tight text-ink transition-transform hover:shadow-[0_16px_40px_-14px_rgba(255,125,0,0.55)] active:scale-[0.97]"
                style={{ animationDelay: "0.62s" }}>
                Book a free Growth OS demo
                <ArrowUpRight />
              </Link>
              <Link
                href="/pricing#pricing"
                className="hero-rise inline-flex h-[50px] items-center justify-center gap-3 rounded-full bg-orange py-1.5 pl-5 pr-4 text-white shadow-[0_10px_28px_-12px_rgba(255,125,0,0.6)] hover:bg-orange-deep active:scale-[0.97]"
                style={{ animationDelay: "0.7s" }}>
                <span className="text-[0.95rem] font-semibold">
                  Book a free trial
                </span>
                <span className="-rotate-90">
                  <CaretDown size={14} />
                </span>
              </Link>
            </div>
          </div>

          <div className="lg:top-30 left-8 relative h-105 sm:h-130 lg:h-full lg:min-h-117.5">
            <div className="hero-figure-glow" aria-hidden="true" />
            <div className="hero-card-in absolute z-20 w-[min(280px,82%)] bottom-[4%] left-0 sm:top-[52%] sm:bottom-auto lg:top-[47%] lg:left-[-10%] lg:z-5">
              <div className="hero-card rounded-[1.4rem] p-5">
                <p className="font-display text-[1.05rem] font-medium leading-snug tracking-tight text-white">
                  AI Search Check for Your Business
                </p>
                <p className="mt-2 text-[0.78rem] leading-relaxed text-[#ffffff9e]">
                  See whether ChatGPT, Gemini, Claude and Perplexity recommend
                  you, plus the fixes to get cited.
                </p>
                <a
                  href="https://www.mygrowthos.ai/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex h-10 items-center rounded-full bg-orange px-5 text-[0.82rem] font-medium text-white hover:bg-orange-deep">
                  Check now
                </a>
              </div>
            </div>
            <HeroFigure />
          </div>
        </div>
      </div>
    </section>
  );
}
