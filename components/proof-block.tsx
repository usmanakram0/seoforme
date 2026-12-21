"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { AnswerCore } from "@/components/answer-core";

const intro =
  "Most local businesses lose jobs between the first search and the follow-up call. AI SEO For Me closes that gap with automations that run day and night, so no lead waits and no finished job goes without a review request.";

const queries = [
  { q: "best roofer in Denver after hail", engine: "ChatGPT", cited: "Ridgeline Roofing Co." },
  { q: "dentist in Lakewood that takes Saturday walk-ins", engine: "Claude", cited: "Juniper Lane Dental" },
  { q: "who fixes a furnace same day in Aurora", engine: "Gemini", cited: "Tallgrass Heating & Air" },
  { q: "top car accident lawyer in Denver", engine: "Perplexity", cited: "Marrow & Vance Law" },
  { q: "emergency plumber Capitol Hill open now", engine: "AI Overviews", cited: "Pinewick Plumbing" },
  { q: "chiropractor near me open Saturday", engine: "Copilot", cited: "Fernbrook Chiropractic" },
];

const stats = [
  { value: "$257", label: "plans start per month" },
  { value: "0", label: "contracts or setup fees" },
  { value: "24/7", label: "AI agents working for you" },
];

function Sparkle() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" viewBox="0 0 256 256" className="text-navy" aria-hidden="true">
      <path d="M208,144a15.78,15.78,0,0,1-10.42,14.94L146,178l-19,51.62a15.92,15.92,0,0,1-29.88,0L78,178l-51.62-19a15.92,15.92,0,0,1,0-29.88L78,110l19-51.62a15.92,15.92,0,0,1,29.88,0L146,110l51.62,19A15.78,15.78,0,0,1,208,144ZM152,48h16V64a8,8,0,0,0,16,0V48h16a8,8,0,0,0,0-16H184V16a8,8,0,0,0-16,0V32H152a8,8,0,0,0,0,16Zm88,32h-8V72a8,8,0,0,0-16,0v8h-8a8,8,0,0,0,0,16h8v8a8,8,0,0,0,16,0V96h8a8,8,0,0,0,0-16Z" />
    </svg>
  );
}

function QueryCard({ q, engine, cited }: { q: string; engine: string; cited: string }) {
  return (
    <li className="ui-card spot w-[19rem] shrink-0 p-4 md:w-[22rem]">
      <p className="text-[0.95rem] leading-snug text-ink">“{q}”</p>
      <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-[0.8rem]">
        <span className="inline-flex items-center gap-1.5 text-ink-soft">
          <Sparkle /> {engine}
        </span>
        <span className="inline-flex items-center gap-1.5 font-medium text-orange-deep">
          <span className="size-1.5 rounded-full bg-orange" /> {cited}
        </span>
      </div>
    </li>
  );
}

function QueryMarquee({ reverse = false }: { reverse?: boolean }) {
  const items = reverse ? [...queries].reverse() : queries;
  return (
    <div className="marquee overflow-hidden py-3 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <ul
        className="marquee-track flex w-max gap-4 motion-reduce:animate-none"
        style={{ animationDuration: reverse ? "70s" : "58s", animationDirection: reverse ? "reverse" : "normal" }}
      >
        {items.map((item) => (
          <QueryCard key={item.q} {...item} />
        ))}
        {items.map((item) => (
          <QueryCard key={`dup-${item.q}`} {...item} />
        ))}
      </ul>
    </div>
  );
}

function readProgress(node: HTMLElement) {
  const rect = node.getBoundingClientRect();
  const start = window.innerHeight * 0.8;
  const end = window.innerHeight * 0.4;
  const range = start - end + rect.height;
  if (range <= 0) return 1;
  return Math.min(1, Math.max(0, (start - rect.top) / range));
}

export function ProofBlock() {
  const copyRef = useRef<HTMLParagraphElement>(null);
  const progress = useRef(0);

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      const card = (event.target as Element | null)?.closest?.(".spot");
      if (!(card instanceof HTMLElement)) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useEffect(() => {
    const copy = copyRef.current;
    if (!copy) return;
    const words = [...copy.querySelectorAll<HTMLElement>("[data-word]")];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      words.forEach((word) => {
        word.style.opacity = "1";
      });
      progress.current = 1;
      return;
    }

    const update = () => {
      const next = readProgress(copy);
      progress.current = next;
      const lit = next * words.length;
      words.forEach((word, index) => {
        const amount = Math.min(1, Math.max(0, lit - index));
        word.style.opacity = String(0.14 + 0.86 * amount);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <>
      <section id="answer" aria-label="About AI SEO For Me" className="answer-panel py-24 md:py-36">
        <span aria-hidden="true" className="answer-grid" />
        <div aria-hidden="true" className="answer-orbit hidden md:block">
          <span className="answer-ring-soft" />
          <span className="answer-core" />
          <span className="answer-ring" />
          <span className="answer-planet" />
        </div>
        <div className="frame relative">
          <div className="mx-auto max-w-[1400px]">
            <p
              data-sr="true"
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-[0.82rem] font-medium text-white/80"
            >
              <span className="size-1.5 rounded-full bg-orange shadow-[0_0_10px_var(--color-orange)]" aria-hidden="true" />
              AI SEO For Me
            </p>
            <p
              data-sr="true"
              className="max-w-[54rem] text-[clamp(1.35rem,2.5vw,2.25rem)] font-medium leading-[1.3] tracking-[-0.02em] text-white/90 [text-wrap:pretty]"
            >
              <span className="answer-shine">AI SEO For Me is AI SEO software for local service businesses,</span> based at
              1500 N Grant St, Denver, CO 80203.{" "}
              <Link
                className="font-medium text-orange underline decoration-orange/40 decoration-1 underline-offset-[6px] transition-[color,text-decoration-color] duration-200 hover:text-white hover:decoration-white focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange"
                href="/growthos"
              >
                Growth OS
              </Link>{" "}
              and four AI tools get you found online, reply to leads, book appointments, request reviews and track every job
              and payment in one dashboard. Run a{" "}
              <a
                href="https://www.mygrowthos.ai/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-orange underline decoration-orange/40 decoration-1 underline-offset-[6px] transition-[color,text-decoration-color] duration-200 hover:text-white hover:decoration-white focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange"
              >
                free AI SEO audit
              </a>{" "}
              in minutes. Plans are $257, $425 and $675 a month, month to month, with no contracts or setup fees.
            </p>
            <ul data-sr="stagger" className="mt-14 grid max-w-[54rem] gap-4 sm:grid-cols-3">
              {stats.map((stat) => (
                <li key={stat.value} className="answer-chip rounded-2xl px-5 py-5">
                  <span className="block font-display text-[2.1rem] font-semibold leading-none tracking-[-0.03em] text-white">
                    {stat.value}
                  </span>
                  <span className="mt-2 block text-[0.9rem] leading-snug text-white/65">{stat.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        id="shift"
        className="relative overflow-hidden rounded-b-[2.5rem] bg-[#07051f] py-24 md:rounded-b-[4rem] md:py-36"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(rgba(201,198,255,0.22)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_25%_40%,#000_10%,transparent_60%)]"
          aria-hidden="true"
        />
        <div className="frame relative">
          <div className="mx-auto grid max-w-[1400px] items-center gap-6 lg:grid-cols-[1fr_1.05fr] lg:gap-10">
            <div className="relative h-[340px] sm:h-[420px] lg:h-[560px]">
              <AnswerCore progress={progress} className="absolute inset-0" />
              <p className="absolute bottom-2 left-0 text-[0.9rem] text-white/55">
                Every lead in. <span className="text-orange">Nothing lost.</span>
              </p>
            </div>
            <p
              ref={copyRef}
              data-read="true"
              className="font-display text-[clamp(1.9rem,3.5vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.035em] text-white"
            >
              {intro.split(" ").map((word, index) => (
                <span key={`${word}-${index}`} data-word="true" className="opacity-[0.14]">
                  {word}{" "}
                </span>
              ))}
            </p>
          </div>
          <p className="mx-auto mt-16 max-w-[1400px] text-[1rem] text-white/60">
            <span className="mr-3 inline-flex items-center rounded-full bg-white/10 px-2 py-0.5 align-middle text-[0.68rem] font-medium uppercase tracking-[0.08em] text-white/80 ring-1 ring-white/15">
              Example
            </span>
            Example questions local customers ask AI assistants, and the kind of business that gets named.
          </p>
        </div>
        <div className="mt-6 space-y-1">
          <QueryMarquee />
          <QueryMarquee reverse />
        </div>
      </section>
    </>
  );
}
