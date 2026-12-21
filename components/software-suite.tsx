"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

const title = ["AI", "SEO", "Software", "Suite:", "Five", "AI", "Tools,", "One", "Growth", "System"];
const pinScreens = 3.2;
const ring = 2 * Math.PI * 34;

const tools = [
  {
    name: "Growth OS",
    copy: "Growth OS brings leads, appointments, conversations and marketing results into one place. AI agents follow up and book jobs for you, so your phone keeps working while you are on a roof.",
    points: [
      "Lead and opportunity pipelines",
      "Appointment booking",
      "AI Voice Agents and AI Conversion Agents",
      "Communication history",
      "Meta Ads and marketing performance",
      "Automated workflows",
      "Growth Score and a 90-day plan",
    ],
    kicker: "the AI growth operating system for contractors",
    cta: "Book a Growth OS demo",
    href: "/growthos-free-trial",
    external: false,
    label: "Growth OS dashboard showing leads, appointments and reviews",
  },
  {
    name: "AI-Driven GBP",
    copy: "Your Google Business Profile is optimized on autopilot: regular posts, profile updates and replies to every review. A stronger profile helps you show up more often in Google Maps and the local pack.",
    points: [],
    kicker: "AI Google Business Profile optimization",
    cta: "Learn about AI-Driven GBP",
    href: "/google-business-profile-optimization-services",
    external: false,
    label: "AI-Driven GBP optimizing a Google Business Profile",
  },
  {
    name: "AI Audit Tool",
    copy: "Get a free AI SEO audit with no login and results in minutes. It scores your site on five areas: AI Visibility (25%), On-Page SEO (20%), Performance (20%), Local / Google (20%) and Technical & Security (15%).",
    points: [],
    kicker: "free AI SEO audit",
    cta: "Run your free AI SEO audit",
    href: "https://www.mygrowthos.ai/",
    external: true,
    label: "AI Audit Tool scoring AI visibility",
  },
  {
    name: "Social Media Management",
    copy: "Image and video posts go out on Facebook and Instagram on schedule. Leads from social media are followed up and booked into Growth OS.",
    points: [],
    kicker: "AI social media for local businesses",
    cta: "Learn about Social Media Management",
    href: "/pricing",
    external: false,
    label: "AI social media management scheduling Facebook and Instagram posts",
  },
  {
    name: "Reputation Management",
    copy: "Every finished job triggers a review request. New reviews are tracked in one place and answered in your voice.",
    points: [],
    kicker: "AI review management",
    cta: "Learn about Reputation Management",
    href: "/pricing",
    external: false,
    label: "AI review management requesting a five-star review",
  },
] as const;

const chats = [
  { text: "can someone come out today?", delay: "120ms", hot: false },
  { text: "do you charge for estimates?", delay: "170ms", hot: true },
  { text: "are you open on sunday?", delay: "220ms", hot: false },
  { text: "my pipe burst, help", delay: "270ms", hot: false },
  { text: "do you do tankless heaters?", delay: "320ms", hot: false },
];

const alerts = [
  { text: "New 5-star Google review, reply drafted", time: "4 min", dot: "bg-emerald-500 breathe", delay: "0ms" },
  { text: "GBP hours fixed after an unapproved edit", time: "1 h", dot: "bg-navy", delay: "80ms" },
  { text: "Competitor entered ChatGPT answers for “plumber austin”", time: "3 h", dot: "bg-orange", delay: "160ms" },
];

function CheckIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" fill="currentColor" viewBox="0 0 256 256" className="text-orange-deep" aria-hidden="true">
      <path d="M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 256 256" className="transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5" aria-hidden="true">
      <path d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z" />
    </svg>
  );
}

function FileIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true">
      <path d="M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,176H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm0-32H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm-8-56V44l44,44Z" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true">
      <path d="M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216Z" />
    </svg>
  );
}

function BoltIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true">
      <path d="M213.85,125.46l-112,120a8,8,0,0,1-13.69-7l14.66-73.33L45.19,143.49a8,8,0,0,1-3-13l112-120a8,8,0,0,1,13.69,7L153.18,90.9l57.63,21.61a8,8,0,0,1,3,12.95Z" />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true">
      <path d="M208,144a15.78,15.78,0,0,1-10.42,14.94L146,178l-19,51.62a15.92,15.92,0,0,1-29.88,0L78,178l-51.62-19a15.92,15.92,0,0,1,0-29.88L78,110l19-51.62a15.92,15.92,0,0,1,29.88,0L146,110l51.62,19A15.78,15.78,0,0,1,208,144ZM152,48h16V64a8,8,0,0,0,16,0V48h16a8,8,0,0,0,0-16H184V16a8,8,0,0,0-16,0V32H152a8,8,0,0,0,0,16Zm88,32h-8V72a8,8,0,0,0-16,0v8h-8a8,8,0,0,0,0,16h8v8a8,8,0,0,0,16,0V96h8a8,8,0,0,0,0-16Z" />
    </svg>
  );
}

function SealIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true">
      <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm45.66,85.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" />
    </svg>
  );
}

function CardShell({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="ui-card spot w-[min(360px,100%)] overflow-hidden rounded-[20px]" role="group" aria-label={label}>
      <div className="suite-card-in p-5">{children}</div>
    </div>
  );
}

function SuiteCard({ index }: { index: number }) {
  const tool = tools[index];

  if (index === 0) {
    return (
      <CardShell label={tool.label}>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-[0.85rem] font-medium text-ink">
            <span className="grid size-7 place-items-center rounded-full bg-lilac text-navy">
              <FileIcon />
            </span>
            AI chatbot
          </span>
          <span className="eyebrow text-ink-faint">Last 7 days · 64 chats</span>
        </div>
        <div className="mt-5 flex justify-center">
          <span className="rounded-full bg-navy px-3.5 py-1.5 text-[0.8rem] font-medium text-white">pinewickplumbing.com</span>
        </div>
        <div className="mx-auto mt-2 h-4 w-px bg-navy/25" aria-hidden="true" />
        <div className="flex flex-wrap justify-center gap-1.5">
          {chats.map((chat) => (
            <span
              key={chat.text}
              className={`suite-chip rounded-full border px-2.5 py-1 text-[0.72rem] ${
                chat.hot ? "border-orange/40 bg-haze text-orange-deep" : "border-line bg-white text-ink-soft"
              }`}
              style={{ animationDelay: chat.delay }}
            >
              {chat.text}
            </span>
          ))}
        </div>
        <p className="mt-4 border-t border-line pt-3 text-[0.72rem] text-ink-soft">
          New lead: <span className="font-medium text-ink">“Can someone come out today?”</span> sent to CRM
        </p>
      </CardShell>
    );
  }

  if (index === 2) {
    return (
      <CardShell label={tool.label}>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-[0.85rem] font-medium text-ink">
            <span className="grid size-7 place-items-center rounded-full bg-lilac text-navy">
              <BoltIcon />
            </span>
            AI Visibility Score
          </span>
          <span className="eyebrow text-ink-faint">Updated 2h ago</span>
        </div>
        <div className="mt-4 flex items-center gap-5">
          <svg viewBox="0 0 80 80" className="size-24 shrink-0 -rotate-90" aria-hidden="true">
            <circle cx="40" cy="40" r="34" fill="none" stroke="var(--pearl-deep)" strokeWidth="7" />
            <circle
              cx="40"
              cy="40"
              r="34"
              fill="none"
              stroke="var(--navy)"
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray={ring}
              strokeDashoffset={ring * 0.04}
              className="suite-ring"
              style={{ ["--c" as string]: String(ring) }}
            />
          </svg>
          <div>
            <p className="font-display text-[2.2rem] font-medium leading-none tracking-[-0.035em] text-ink">96</p>
            <p className="mt-1 text-[0.75rem] text-ink-soft">AI Visibility Score, up from 61</p>
          </div>
        </div>
        <dl className="mt-4 divide-y divide-line border-t border-line text-[0.75rem]">
          <div className="flex justify-between py-2">
            <dt className="text-ink-soft">Pages indexed</dt>
            <dd className="font-medium tabular-nums text-ink">412 / 418</dd>
          </div>
          <div className="flex justify-between py-2">
            <dt className="text-ink-soft">Largest contentful paint</dt>
            <dd className="font-medium tabular-nums text-ink">1.8s</dd>
          </div>
          <div className="flex justify-between py-2">
            <dt className="text-ink-soft">Schema errors</dt>
            <dd className="font-medium tabular-nums text-ink">0</dd>
          </div>
        </dl>
      </CardShell>
    );
  }

  if (index === 3) {
    return (
      <CardShell label={tool.label}>
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 text-[0.85rem] font-medium text-ink">
            <span className="grid size-7 place-items-center rounded-full bg-lilac text-navy">
              <FileIcon />
            </span>
            Answer-ready page
          </span>
          <span className="eyebrow text-right text-ink-faint">/emergency-plumbing-austin</span>
        </div>
        <div className="mt-4 space-y-2" aria-hidden="true">
          <div className="h-2.5 w-3/4 rounded-full bg-ink/80" />
          <div className="h-2 w-full rounded-full bg-pearl-deep" />
          <div className="h-2 w-11/12 rounded-full bg-pearl-deep" />
        </div>
        <div className="mt-4 rounded-xl border-l-[3px] border-orange bg-haze/70 p-3">
          <p className="text-[0.8rem] leading-relaxed text-ink">
            Licensed plumbers on call 24/7 across Denver, with upfront flat-rate pricing and no overtime fees.
          </p>
          <span className="mt-2 inline-flex items-center gap-1 text-[0.7rem] font-medium text-orange-deep">
            <SparkIcon /> Quoted by 3 engines
          </span>
        </div>
        <div className="mt-3 space-y-2" aria-hidden="true">
          <div className="h-2 w-full rounded-full bg-pearl-deep" />
          <div className="h-2 w-2/3 rounded-full bg-pearl-deep" />
        </div>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {["FAQ schema", "LocalBusiness schema", "Service areas"].map((item) => (
            <span key={item} className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[0.68rem] font-medium text-emerald-700">
              <SealIcon /> {item}
            </span>
          ))}
        </div>
      </CardShell>
    );
  }

  return (
    <CardShell label={tool.label}>
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 text-[0.85rem] font-medium text-ink">
          <span className="grid size-7 place-items-center rounded-full bg-lilac text-navy">
            <BellIcon />
          </span>
          Overnight alerts
        </span>
        <span className="eyebrow text-ink-faint">Auto</span>
      </div>
      <ul className="mt-4 space-y-2">
        {alerts.map((alert) => (
          <li
            key={alert.text}
            className="suite-alert flex items-start gap-3 rounded-xl border border-line p-3"
            style={{ animationDelay: alert.delay }}
          >
            <span className={`mt-1.5 size-2 shrink-0 rounded-full ${alert.dot}`} />
            <span className="flex-1 text-[0.78rem] leading-snug text-ink">{alert.text}</span>
            <span className="eyebrow shrink-0 text-ink-faint">{alert.time}</span>
          </li>
        ))}
      </ul>
    </CardShell>
  );
}

function canPin() {
  return window.matchMedia("(min-width: 1024px)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function SoftwareSuite() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(0);
  const [entered, setEntered] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const heading = section?.querySelector("h2");
    if (!section || !heading) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setEntered(true);
      return;
    }
    setReady(true);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setEntered(true);
        observer.disconnect();
      },
      { threshold: 0.35 },
    );
    observer.observe(heading);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const panel = video?.parentElement;
    if (!video || !panel) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const loader = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        video.preload = "auto";
        loader.disconnect();
      },
      { rootMargin: "600px 0px" },
    );
    const player = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.2 },
    );
    loader.observe(panel);
    player.observe(panel);
    return () => {
      loader.disconnect();
      player.disconnect();
    };
  }, []);

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      const card = (event.target as Element | null)?.closest?.("#services .spot");
      if (!(card instanceof HTMLElement)) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const frame = frameRef.current;
    const bar = barRef.current;
    if (!section || !frame || !bar) return;

    const clearPin = () => {
      section.style.height = "";
      frame.style.position = "";
      frame.style.top = "";
      frame.style.left = "";
      frame.style.bottom = "";
      frame.style.width = "";
      frame.style.height = "";
      frame.style.zIndex = "";
      delete frame.dataset.pinHeight;
    };

    const update = () => {
      if (!canPin()) {
        clearPin();
        bar.style.transform = "scaleY(0)";
        return;
      }

      const frameHeight = frame.offsetHeight;
      const distance = window.innerHeight * pinScreens;
      section.style.height = `${frameHeight + distance}px`;

      const top = section.getBoundingClientRect().top;
      const progress = Math.min(1, Math.max(0, -top / distance));
      bar.style.transform = `scaleY(${progress})`;
      setActive((current) => {
        const next = Math.min(tools.length - 1, Math.floor(progress * tools.length));
        return current === next ? current : next;
      });

      frame.style.left = "0";
      frame.style.width = "100%";
      frame.style.zIndex = "1";
      if (top <= 0 && top > -distance) {
        if (!frame.dataset.pinHeight) frame.dataset.pinHeight = String(frame.offsetHeight);
        frame.style.height = `${frame.dataset.pinHeight}px`;
        frame.style.position = "fixed";
        frame.style.top = "0";
        frame.style.bottom = "auto";
      } else if (top <= -distance) {
        if (!frame.dataset.pinHeight) frame.dataset.pinHeight = String(frame.offsetHeight);
        frame.style.height = `${frame.dataset.pinHeight}px`;
        frame.style.position = "absolute";
        frame.style.top = "auto";
        frame.style.bottom = "0";
      } else {
        delete frame.dataset.pinHeight;
        frame.style.height = "";
        frame.style.position = "relative";
        frame.style.top = "auto";
        frame.style.bottom = "auto";
        frame.style.left = "";
        frame.style.width = "";
        frame.style.zIndex = "";
      }
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      clearPin();
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const frame = frameRef.current;
    if (!section || !frame || !canPin()) return;
    section.style.height = `${frame.offsetHeight + window.innerHeight * pinScreens}px`;
  }, [active]);

  const selectTool = (index: number) => {
    setActive(index);
    const section = sectionRef.current;
    if (!section || !canPin()) return;
    const distance = window.innerHeight * pinScreens;
    const start = section.getBoundingClientRect().top + window.scrollY;
    const target = start + ((index + 0.5) / tools.length) * distance;
    window.scrollTo({ top: target, behavior: "smooth" });
  };

  const tool = tools[active];

  return (
    <section id="services" ref={sectionRef} className={`relative bg-pearl ${ready ? "suite-ready" : ""}`}>
      <div ref={frameRef} className="frame flex min-h-[100dvh] items-center py-20 lg:py-6">
        <div className="mx-auto grid w-full max-w-[1400px] gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="flex flex-col justify-center">
            <h2 className="max-w-[16ch] font-display text-[clamp(2.2rem,3.9vw,3.8rem)] font-medium leading-none tracking-[-0.035em] text-navy [text-wrap:balance]">
              <span data-in={entered ? "true" : "false"}>
                {title.map((word, index) => (
                  <span key={word + index} className="mask-line">
                    <span style={{ "--i": index } as CSSProperties}>
                      {word}
                      {"\u00a0"}
                    </span>
                  </span>
                ))}
              </span>
            </h2>
            <p className="mt-4 max-w-[34ch] text-[clamp(1.1rem,1.5vw,1.4rem)] font-normal leading-snug text-ink-soft [text-wrap:balance]">
              Every AI SEO For Me tool feeds the same dashboard, so you see where each lead came from and what it turned into.
            </p>
            <div className="relative mt-10 pl-5">
              <div className="absolute inset-y-0 left-0 w-px bg-line" aria-hidden="true">
                <div ref={barRef} className="h-full w-full origin-top bg-orange" style={{ transform: "scaleY(0)" }} />
              </div>
              <ul className="space-y-1">
                {tools.map((item, index) => {
                  const open = index === active;
                  return (
                    <li key={item.name}>
                      <button type="button" aria-expanded={open} className="group w-full py-2.5 text-left" onClick={() => selectTool(index)}>
                        <span className="flex items-center gap-3">
                          <span
                            className={`size-2 rounded-full transition-[background-color,transform] duration-200 ease-[var(--ease-out)] ${
                              open ? "scale-100 bg-orange" : "scale-75 bg-ink/15"
                            }`}
                          />
                          <span
                            className={`text-[1.3rem] font-medium tracking-tight transition-colors duration-200 md:text-[1.5rem] ${
                              open ? "text-ink" : "text-ink/35 group-hover:text-ink/60"
                            }`}
                          >
                            {item.name}
                          </span>
                        </span>
                        <span
                          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-out)] ${
                            open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                          }`}
                        >
                          <span className="overflow-hidden pl-5">
                            <span className="block max-w-[34rem] pt-2 text-[0.98rem] leading-relaxed text-ink-soft">{item.copy}</span>
                            <span className="flex flex-wrap gap-x-4 gap-y-1 pb-2 pt-3">
                              {item.points.map((point) => (
                                <span key={point} className="inline-flex items-center gap-1.5 text-[0.85rem] text-ink">
                                  <CheckIcon />
                                  {point}
                                </span>
                              ))}
                            </span>
                          </span>
                        </span>
                      </button>
                      <span
                        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-out)] ${
                          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <span className="overflow-hidden pl-5">
                          <h3 className="mb-2 text-[0.85rem] font-medium text-orange-deep">
                            <span className="sr-only">{item.name}: </span>
                            {item.kicker}
                          </h3>
                          {item.external ? (
                            <a
                              tabIndex={open ? 0 : -1}
                              className="group mb-2 inline-flex items-center gap-1.5 text-[0.92rem] font-medium text-navy-soft transition-colors duration-200 hover:text-orange-deep"
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {item.cta}
                              <ArrowIcon />
                            </a>
                          ) : (
                            <Link
                              tabIndex={open ? 0 : -1}
                              className="group mb-2 inline-flex items-center gap-1.5 text-[0.92rem] font-medium text-navy-soft transition-colors duration-200 hover:text-orange-deep"
                              href={item.href}
                            >
                              {item.cta}
                              <ArrowIcon />
                            </Link>
                          )}
                        </span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
          <div className="relative isolate grid min-h-[30rem] place-items-center overflow-hidden rounded-[1.75rem] bg-navy p-5 md:rounded-[2.25rem] lg:min-h-[min(82dvh,46rem)]">
            <video
              ref={videoRef}
              className="absolute inset-0 -z-20 size-full object-cover"
              src="/videos/earth.mp4"
              poster="/videos/earth.jpg"
              muted
              loop
              playsInline
              preload="none"
              aria-hidden="true"
            />
            <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(7,5,31,0)_30%,rgba(7,5,31,0.55)_100%)]" />
            <SuiteCard key={active} index={active} />
            <p className="absolute bottom-5 left-6 text-[0.9rem] font-medium text-white/85">{tool.name}</p>
            <span className="absolute right-5 top-5 inline-flex items-center rounded-full bg-white/10 px-2 py-0.5 text-[0.68rem] font-medium uppercase tracking-[0.08em] text-white/80 ring-1 ring-white/15">
              Example
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
