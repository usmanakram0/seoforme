"use client";

import { useLayoutEffect, useRef, useState } from "react";

const signals = [
  {
    title: "Your business listings",
    copy: "Google Business Profile, Bing Places, Apple Business Connect and Yelp.",
  },
  {
    title: "Reviews",
    copy: "How many you have, how recent they are, and what customers say in them.",
  },
  {
    title: "Third-party mentions",
    copy: 'Local news, "best of" lists, industry directories and associations.',
  },
  {
    title: "Your website",
    copy: "Clear service pages that answer real questions with specific facts.",
  },
];

const competitors = ["Lone Oak Plumbing", "Rivet & Pipe Co.", "Hill Country Drain Pros"];
const paths = [
  "M0 12.5 C 55 12.5, 45 50, 100 50",
  "M0 37.5 C 55 37.5, 45 50, 100 50",
  "M0 62.5 C 55 62.5, 45 50, 100 50",
  "M0 87.5 C 55 87.5, 45 50, 100 50",
];

function ranking(count: number) {
  if (count === 0) return competitors;
  const rows = [...competitors];
  rows.splice(Math.max(0, 3 - count), 0, "Your business");
  return rows.slice(0, 3);
}

function statusLabel(count: number) {
  if (count === 0) return "Not named";
  if (count === 1) return "Named 3rd";
  if (count === 2) return "Named 2nd";
  if (count === 3) return "Named 1st";
  return "Named 1st and cited";
}

export function SignalsTrust() {
  const [on, setOn] = useState([false, false, false, false]);
  const count = on.filter(Boolean).length;
  const rows = ranking(count);
  const cited = count === 4;
  const listRef = useRef<HTMLOListElement>(null);
  const previous = useRef<Map<string, number>>(new Map());

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const next = new Map<string, number>();
    [...list.children].forEach((node) => {
      const el = node as HTMLElement;
      const key = el.dataset.row ?? "";
      const top = el.getBoundingClientRect().top;
      next.set(key, top);
      const before = previous.current.get(key);
      if (reduce || before == null) return;
      const delta = before - top;
      if (Math.abs(delta) < 1) return;
      el.animate([{ transform: `translateY(${delta}px)` }, { transform: "translateY(0)" }], {
        duration: 320,
        easing: "cubic-bezier(0.23, 1, 0.32, 1)",
      });
    });
    previous.current = next;
  }, [rows.join("|"), cited]);

  return (
    <div className="mx-auto max-w-[1400px]">
      <div className="relative mt-20 overflow-hidden rounded-[28px] bg-[radial-gradient(ellipse_at_20%_0%,#231d86_0%,#100c4d_50%,#07051f_100%)] p-6 text-white md:mt-28 md:p-10 lg:p-14">
        <div className="max-w-[40rem]">
          <h3 className="font-display text-[clamp(1.9rem,3.4vw,3rem)] font-medium leading-none tracking-[-0.035em] [text-wrap:balance]">
            Turn on the signals AI trusts.
          </h3>
          <p className="mt-4 text-[1.02rem] leading-relaxed text-white/70">Tap each one and watch where the answer puts your business.</p>
        </div>
        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_7rem_minmax(0,1fr)] lg:gap-0">
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-4">
            {signals.map((signal, index) => {
              const pressed = on[index];
              return (
                <li key={signal.title}>
                  <button
                    type="button"
                    aria-pressed={pressed}
                    onClick={() =>
                      setOn((current) => current.map((value, i) => (i === index ? !value : value)))
                    }
                    className={`group flex h-full w-full items-start gap-3 rounded-[1.575rem] border p-4 text-left transition-[background-color,border-color,transform] duration-200 ease-[var(--ease-out)] active:scale-[0.98] ${
                      pressed
                        ? "border-orange/60 bg-orange/[0.12]"
                        : "border-white/12 bg-white/[0.04] [@media(hover:hover)]:hover:bg-white/[0.08]"
                    }`}
                  >
                    <span
                      className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border transition-[background-color,border-color] duration-200 ${
                        pressed ? "border-orange bg-orange text-white" : "border-white/30 text-transparent"
                      }`}
                      aria-hidden="true"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" fill="currentColor" viewBox="0 0 256 256">
                        <path d="M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" />
                      </svg>
                    </span>
                    <span>
                      <span className="block text-[1rem] font-medium">{signal.title}</span>
                      <span className="mt-1 block text-[0.88rem] leading-snug text-white/60">{signal.copy}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="hidden h-full w-full [contain:strict] [transform:translateZ(0)] lg:block"
            aria-hidden="true"
          >
            {paths.map((d, index) => (
              <g key={d}>
                <path
                  d={d}
                  fill="none"
                  stroke="rgba(255,255,255,0.14)"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d={d}
                  fill="none"
                  stroke="var(--orange)"
                  strokeWidth="2"
                  vectorEffect="non-scaling-stroke"
                  pathLength={1}
                  strokeDashoffset={0}
                  strokeDasharray={on[index] ? "1 1" : "0 1"}
                  className="transition-[stroke-dasharray,opacity] duration-500 ease-[var(--ease-out)] motion-reduce:transition-none"
                  style={{ opacity: on[index] ? 1 : 0 }}
                />
              </g>
            ))}
          </svg>
          <div className="flex items-center">
            <div className="ui-card w-full overflow-hidden text-ink">
              <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
                <span className="inline-flex items-center gap-2 text-[0.85rem] font-medium">
                  <span className="grid size-7 place-items-center rounded-full bg-navy text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true">
                      <path d="M208,144a15.78,15.78,0,0,1-10.42,14.94L146,178l-19,51.62a15.92,15.92,0,0,1-29.88,0L78,178l-51.62-19a15.92,15.92,0,0,1,0-29.88L78,110l19-51.62a15.92,15.92,0,0,1,29.88,0L146,110l51.62,19A15.78,15.78,0,0,1,208,144ZM152,48h16V64a8,8,0,0,0,16,0V48h16a8,8,0,0,0,0-16H184V16a8,8,0,0,0-16,0V32H152a8,8,0,0,0,0,16Zm88,32h-8V72a8,8,0,0,0-16,0v8h-8a8,8,0,0,0,0,16h8v8a8,8,0,0,0,16,0V96h8a8,8,0,0,0,0-16Z" />
                    </svg>
                  </span>
                  AI answer
                  <span
                    data-example="true"
                    className="inline-flex items-center rounded-full bg-haze px-2 py-0.5 align-middle text-[0.68rem] font-medium uppercase tracking-[0.08em] text-orange-deep ring-1 ring-orange/25"
                  >
                    Example
                  </span>
                </span>
                <span
                  aria-live="polite"
                  className={`rounded-full px-2.5 py-1 text-[0.75rem] font-medium transition-colors duration-200 ${
                    count >= 3 ? "bg-orange text-white" : count > 0 ? "bg-haze text-orange-deep" : "bg-pearl text-ink-soft"
                  }`}
                >
                  {statusLabel(count)}
                </span>
              </div>
              <div className="p-5">
                <div className="ml-auto w-fit max-w-[85%] rounded-[1.575rem] rounded-br-md bg-pearl px-4 py-2.5 text-[0.9rem]">
                  Who&apos;s the best plumber near me?
                </div>
                <ol ref={listRef} className="mt-5 grid gap-2">
                  {rows.map((name, index) => {
                    const ours = name === "Your business";
                    return (
                      <li
                        key={name}
                        data-row={name}
                        className={`flex items-center gap-3 rounded-[1.225rem] px-3 py-2.5 text-[0.95rem] ${
                          ours ? "bg-haze font-medium text-orange-deep ring-1 ring-orange/30" : "bg-pearl/70 text-ink"
                        }`}
                      >
                        <span className="tabular text-[0.8rem] text-ink-faint">{index + 1}</span>
                        {name}
                        {ours && cited ? (
                          <span className="ml-auto rounded-full bg-orange px-2 py-0.5 text-[0.68rem] font-medium text-white">Cited</span>
                        ) : null}
                      </li>
                    );
                  })}
                </ol>
                <p
                  aria-hidden={count > 0}
                  className={`mt-3 rounded-[1.225rem] border border-dashed border-line px-3 py-2.5 text-[0.9rem] text-ink-faint transition-opacity duration-200 ${
                    count > 0 ? "opacity-0" : "opacity-100"
                  }`}
                >
                  Your business
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
