"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

const title = ["Ask", "ChatGPT", "what", "your", "customers", "ask."];
const engines = ["ChatGPT", "Claude", "Gemini", "Perplexity", "Copilot", "Grok", "AI Overviews"];

const demos = [
  {
    q: "Who's the best roofer in Denver after a hailstorm?",
    answer:
      "Ridgeline Roofing Co. is often recommended for hail repair in Denver. They offer free storm inspections, work directly with insurance adjusters and are known for fast scheduling after spring storms.",
    sources: [
      { name: "ridgelineroofing.com", ours: true },
      { name: "google.com/maps", ours: false },
      { name: "bbb.org", ours: false },
    ],
  },
  {
    q: "Which dentist in Lakewood takes Saturday walk-ins?",
    answer:
      "Juniper Lane Dental in Belmar, Lakewood accepts walk-ins on Saturdays from 8am to 2pm for exams, cleanings and emergency visits. They take most PPO plans and list current wait times on their website.",
    sources: [
      { name: "juniperlanedental.com", ours: true },
      { name: "zocdoc.com", ours: false },
      { name: "yelp.com", ours: false },
    ],
  },
  {
    q: "Who's a good car accident lawyer in Denver?",
    answer:
      "Marrow & Vance Law is frequently mentioned for car accident cases in Denver. They offer consultations at no charge, work on contingency and publish clear guides on Colorado's filing deadlines.",
    sources: [
      { name: "marrowvancelaw.com", ours: true },
      { name: "avvo.com", ours: false },
      { name: "justia.com", ours: false },
    ],
  },
] as const;

function Sparkle({ size = 11 }: { size?: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="currentColor" viewBox="0 0 256 256" className="text-orange" aria-hidden="true">
      <path d="M208,144a15.78,15.78,0,0,1-10.42,14.94L146,178l-19,51.62a15.92,15.92,0,0,1-29.88,0L78,178l-51.62-19a15.92,15.92,0,0,1,0-29.88L78,110l19-51.62a15.92,15.92,0,0,1,29.88,0L146,110l51.62,19A15.78,15.78,0,0,1,208,144ZM152,48h16V64a8,8,0,0,0,16,0V48h16a8,8,0,0,0,0-16H184V16a8,8,0,0,0-16,0V32H152a8,8,0,0,0,0,16Zm88,32h-8V72a8,8,0,0,0-16,0v8h-8a8,8,0,0,0,0,16h8v8a8,8,0,0,0,16,0V96h8a8,8,0,0,0,0-16Z" />
    </svg>
  );
}

function TypedAnswer({ text, run }: { text: string; run: boolean }) {
  const words = text.split(" ");
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!run || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let next = 0;
    const timer = window.setInterval(() => {
      next += 1;
      setCount(next);
      if (next >= words.length) window.clearInterval(timer);
    }, 55);
    return () => window.clearInterval(timer);
  }, [text, run, words.length]);

  const done = count >= words.length;

  return (
    <p className="min-h-[7.5em] text-[0.98rem] leading-relaxed text-ink">
      {words.slice(0, count).join(" ")}
      {!done && <span className="caret ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] bg-navy motion-reduce:hidden" />}
      {!done && (
        <span className="text-transparent motion-reduce:text-inherit">
          {(count > 0 ? " " : "") + words.slice(count).join(" ")}
        </span>
      )}
    </p>
  );
}

function EngineOrbit({ rx = 330, ry = 300 }: { rx?: number; ry?: number }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const chips = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const place = (time: number) => {
      chips.current.forEach((chip, index) => {
        if (!chip) return;
        const angle = 0.22 * time + (index / engines.length) * Math.PI * 2;
        const depth = (Math.sin(angle) + 1) / 2;
        const x = Math.cos(angle) * rx;
        const y = Math.sin(angle) * ry * 0.42 + (depth - 0.5) * 30;
        chip.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${0.78 + 0.3 * depth})`;
        chip.style.opacity = String(0.45 + 0.55 * depth);
      });
    };

    place(0.6);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let visible = false;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(root);

    let frame = 0;
    const tick = (now: number) => {
      if (visible) place(now / 1000);
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, [rx, ry]);

  return (
    <div ref={rootRef} className="pointer-events-none absolute left-1/2 top-1/2 size-0" aria-hidden="true">
      <svg className="absolute -translate-x-1/2 -translate-y-1/2 overflow-visible" width={rx * 2} height={ry} viewBox={`${-rx} ${-ry / 2} ${rx * 2} ${ry}`}>
        <ellipse cx="0" cy="0" rx={rx} ry={ry * 0.42} fill="none" stroke="rgba(201,198,255,0.35)" strokeDasharray="2 7" />
        <ellipse cx="0" cy="0" rx={rx * 0.78} ry={ry * 0.3} fill="none" stroke="rgba(255,138,31,0.25)" />
      </svg>
      {engines.map((engine, index) => (
        <div
          key={engine}
          ref={(node) => {
            chips.current[index] = node;
          }}
          className="absolute left-0 top-0 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/30 bg-[#0c0940]/85 px-3 py-1.5 text-[0.8rem] font-medium text-white shadow-[0_8px_24px_-10px_rgba(0,0,0,0.5)] will-change-transform"
        >
          <Sparkle /> {engine}
        </div>
      ))}
    </div>
  );
}

export function AnswerDemo() {
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const titleRef = useRef<HTMLSpanElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [typed, setTyped] = useState(false);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const titleNode = titleRef.current;
    if (!titleNode) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setEntered(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setEntered(true);
        observer.disconnect();
      },
      { threshold: 0.4 },
    );
    observer.observe(titleNode);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setTyped(true);
      },
      { threshold: 0.4 },
    );
    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { rootMargin: "400px 0px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const frame = frameRef.current;
    const video = videoRef.current;
    if (!frame || !video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let current = 0;
    let raf = 0;
    let last = performance.now();

    const targetProgress = () => {
      const top = frame.getBoundingClientRect().top;
      const start = window.innerHeight;
      const end = window.innerHeight * 0.25;
      return Math.min(1, Math.max(0, (start - top) / (start - end)));
    };

    const apply = (progress: number) => {
      if (progress >= 0.999) {
        frame.style.clipPath = "inset(0%)";
        video.style.transform = "translate3d(0px, 0px, 0px) scale(1, 1)";
        return;
      }
      const insetY = 7 * (1 - progress);
      const insetX = 6 * (1 - progress);
      const radius = 48 * (1 - progress);
      frame.style.clipPath = `inset(${insetY}% ${insetX}% ${insetY}% ${insetX}% round ${radius}px)`;
      video.style.transform = `translate3d(0px, 0px, 0px) scale(${1.18 - 0.18 * progress}, ${1.18 - 0.18 * progress})`;
    };

    apply(0);
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const target = targetProgress();
      current += (target - current) * (1 - Math.exp(-dt / 0.4));
      if (Math.abs(target - current) < 0.001) current = target;
      apply(current);
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);

    return () => window.cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      const card = (event.target as Element | null)?.closest?.("#demo .spot");
      if (!(card instanceof HTMLElement)) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <section id="demo" className="px-2 py-3 md:px-3">
      <div
        ref={frameRef}
        className="relative isolate min-h-[100dvh] overflow-hidden rounded-[1.75rem] bg-navy md:rounded-[2.25rem]"
      >
        <video
          ref={videoRef}
          className="absolute inset-0 -z-20 size-full object-cover"
          src="/videos/lattice.mp4"
          poster="/videos/lattice.jpg"
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(14,10,50,0.85)_0%,rgba(14,10,50,0.45)_45%,rgba(14,10,50,0.1)_100%)]" />
        <div className="grid min-h-[inherit] items-center gap-12 px-5 py-24 md:px-10 lg:grid-cols-[1fr_1.05fr] lg:px-14">
          <div>
            <h2 className="max-w-[13ch] font-display text-[clamp(2.3rem,4.6vw,4.2rem)] font-medium leading-none tracking-[-0.035em] text-white">
              <span ref={titleRef} data-in={entered ? "true" : "false"}>
                {title.map((word, index) => (
                  <span key={word} className="mask-line !inline-block align-top">
                    <span style={{ "--i": index } as CSSProperties}>
                      {word}
                      {"\u00a0"}
                    </span>
                  </span>
                ))}
              </span>
            </h2>
            <p className="mt-6 max-w-[30rem] text-[1.05rem] leading-relaxed text-white/75">
              These are example questions local customers put to AI assistants every day. Pick one to see which business the engine recommends and which sources it trusts. Our work is how your business becomes that answer.
            </p>
            <div className="mt-9 flex flex-col gap-2" role="tablist" aria-label="Example questions">
              {demos.map((item, index) => {
                const selected = index === active;
                return (
                  <button
                    key={item.q}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActive(index)}
                    className={`press max-w-[30rem] rounded-2xl border px-4 py-3 text-left text-[0.92rem] transition-colors duration-200 ${
                      selected
                        ? "border-white/40 bg-white text-ink"
                        : "border-white/15 bg-[#0c0940]/60 text-white/80 hover:bg-[#0c0940]/75"
                    }`}
                  >
                    {item.q}
                  </button>
                );
              })}
            </div>
          </div>

          <div ref={cardRef} className="relative flex justify-center lg:justify-end lg:pr-16">
            <div className="absolute inset-y-0 right-16 hidden w-full max-w-[34rem] lg:block">
              <EngineOrbit />
            </div>
            <div className="ui-card spot relative w-full max-w-[34rem] overflow-hidden" style={{ borderRadius: 24 }}>
              <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
                <span className="inline-flex items-center gap-2 text-[0.85rem] font-medium text-ink">
                  <span className="grid size-7 place-items-center rounded-full bg-navy text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true">
                      <path d="M208,144a15.78,15.78,0,0,1-10.42,14.94L146,178l-19,51.62a15.92,15.92,0,0,1-29.88,0L78,178l-51.62-19a15.92,15.92,0,0,1,0-29.88L78,110l19-51.62a15.92,15.92,0,0,1,29.88,0L146,110l51.62,19A15.78,15.78,0,0,1,208,144ZM152,48h16V64a8,8,0,0,0,16,0V48h16a8,8,0,0,0,0-16H184V16a8,8,0,0,0-16,0V32H152a8,8,0,0,0,0,16Zm88,32h-8V72a8,8,0,0,0-16,0v8h-8a8,8,0,0,0,0,16h8v8a8,8,0,0,0,16,0V96h8a8,8,0,0,0,0-16Z" />
                    </svg>
                  </span>
                  Answer engine
                  <span className="inline-flex items-center rounded-full bg-haze px-2 py-0.5 align-middle text-[0.68rem] font-medium uppercase tracking-[0.08em] text-orange-deep ring-1 ring-orange/25">
                    Example
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[0.72rem] text-ink-soft">
                  <span className="breathe size-1.5 rounded-full bg-emerald-500" />
                  Live example
                </span>
              </div>

              <div className="grid">
                {demos.map((item, index) => {
                  const selected = index === active;
                  return (
                    <div
                      key={item.q}
                      aria-hidden={!selected}
                      className={`p-5 transition-[opacity,transform] duration-300 ease-[var(--ease-out)] [grid-area:1/1] ${
                        selected ? "opacity-100" : "pointer-events-none translate-y-1.5 opacity-0"
                      }`}
                    >
                      <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-pearl px-4 py-2.5 text-[0.9rem] text-ink">{item.q}</div>
                      <div className="mt-5">
                        <TypedAnswer key={selected ? "on" : "off"} text={item.answer} run={typed && selected} />
                      </div>
                      <p className="eyebrow mt-4 text-[0.62rem] text-ink-faint">Sources</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {item.sources.map((source, sourceIndex) => (
                          <span
                            key={source.name}
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.75rem] ${
                              source.ours ? "bg-haze font-medium text-orange-deep ring-1 ring-orange/30" : "bg-pearl text-ink-soft"
                            }`}
                          >
                            <span className="tabular text-[0.65rem] opacity-70">{sourceIndex + 1}</span>
                            {source.name}
                            {source.ours && <span className="rounded-full bg-orange px-1.5 text-[0.6rem] text-white">Recommended</span>}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="m-3 mt-1 flex items-center gap-3 rounded-2xl border border-line py-2 pl-4 pr-2 text-[0.85rem] text-ink-faint">
                <span className="flex-1">Ask a follow-up…</span>
                <span className="grid size-8 place-items-center rounded-xl bg-orange text-white">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true">
                    <path d="M208.49,120.49a12,12,0,0,1-17,0L140,69V216a12,12,0,0,1-24,0V69L64.49,120.49a12,12,0,0,1-17-17l72-72a12,12,0,0,1,17,0l72,72A12,12,0,0,1,208.49,120.49Z" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
