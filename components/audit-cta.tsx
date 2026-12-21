"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "@/components/icons";

const checks = ["Free", "No login", "No credit card"];

const floats = [
  { label: "ChatGPT", left: "14%", top: "16%", delay: "0s" },
  { label: "Gemini", left: "70%", top: "10%", delay: "1.2s" },
  { label: "Google", left: "2%", top: "52%", delay: "0.6s" },
  { label: "Perplexity", left: "78%", top: "60%", delay: "1.8s" },
  { label: "Maps", left: "26%", top: "82%", delay: "0.9s" },
];

function CheckIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" fill="currentColor" viewBox="0 0 256 256">
      <path d="M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" />
    </svg>
  );
}

export function AuditCta() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [offscreen, setOffscreen] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(([entry]) => {
      setOffscreen(!entry.isIntersecting);
    });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={rootRef}
      id="gos-start"
      data-offscreen={offscreen || undefined}
      className="frame scroll-mt-24 py-20 md:py-28"
    >
      <div className="relative isolate mx-auto max-w-[1400px] overflow-hidden rounded-[2rem] bg-[#07051f] text-white lg:min-h-[600px]">
        <img
          alt=""
          src="/img/home/growthos-audit-scan.webp"
          width={1800}
          height={1007}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[78%_50%] opacity-60 lg:object-[70%_50%] lg:opacity-100"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(7,5,31,0.55),rgba(7,5,31,0.9))] lg:bg-[linear-gradient(90deg,rgba(7,5,31,0.92)_0%,rgba(7,5,31,0.7)_38%,rgba(7,5,31,0)_60%)]"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 lg:block">
          {floats.map((item) => (
            <span
              key={item.label}
              className="gos-float absolute inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0b0830]/70 px-3.5 py-1.5 text-[0.85rem] font-medium text-white/90 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.8)] backdrop-blur-md"
              style={{ left: item.left, top: item.top, animationDelay: item.delay }}
            >
              <span className="size-1.5 rounded-full bg-orange shadow-[0_0_8px_var(--color-orange)]" />
              {item.label}
            </span>
          ))}
          <span className="absolute left-[44%] top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-white/25 bg-[#0b0830]/75 px-4 py-3 text-center shadow-[0_20px_50px_-20px_rgba(255,125,0,0.6)] backdrop-blur-md">
            <span className="block font-mono text-[0.66rem] tracking-[0.16em] text-white/60 uppercase">Growth Score</span>
            <span className="mt-1 block font-display text-[1.5rem] font-semibold leading-none">
              0<span className="text-white/45"> to </span>100
            </span>
          </span>
        </div>
        <div className="relative flex min-h-[inherit] items-center px-6 py-14 sm:px-10 md:px-16 md:py-20">
          <div className="max-w-[36rem]">
            <h3
              data-sr="true"
              className="mt-5 font-display text-[clamp(2.2rem,4vw,3.6rem)] font-semibold leading-[0.98] tracking-[-0.04em] [text-wrap:balance]"
            >
              How Visible Is Your Business in <span className="text-orange">AI Search?</span>
            </h3>
            <p data-sr="true" className="mt-5 text-[1.04rem] leading-relaxed text-white/75">
              Run the free AI SEO audit. No login, results in minutes, and a clear list of what to fix first.
            </p>
            <ul data-sr="true" className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {checks.map((item) => (
                <li key={item} className="inline-flex items-center gap-2 text-[0.95rem] font-medium text-white/90">
                  <span className="grid size-5 place-items-center rounded-full bg-orange text-white" aria-hidden="true">
                    <CheckIcon />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div data-sr="true">
              <div className="mt-8 w-full max-w-[38rem]">
                <a
                  id="home-gos-start"
                  href="https://www.mygrowthos.ai/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-14 items-center justify-center gap-2.5 rounded-2xl bg-orange px-7 py-3 text-[1.05rem] font-semibold text-white shadow-[0_18px_40px_-18px_rgba(255,125,0,0.7)] transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-[var(--ease-out)] hover:bg-orange-deep active:scale-[0.97]"
                >
                  Run the free AI SEO audit
                  <span className="inline-flex transition-transform duration-200 ease-[var(--ease-out)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    <ArrowUpRight size={18} />
                  </span>
                </a>
                <p className="mt-3 text-[0.92rem] text-white/65">Opens the free audit on mygrowthos.ai.</p>
              </div>
              <Link
                className="group mt-5 inline-flex items-center gap-2 text-[0.98rem] font-medium text-white/85 transition-colors duration-200 hover:text-orange"
                href="/growthos"
              >
                <span className="link-line">See how GrowthOS scores your business</span>
                <span className="inline-flex transition-transform duration-200 ease-[var(--ease-out)] group-hover:-translate-y-px group-hover:translate-x-px">
                  <ArrowUpRight size={15} />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
