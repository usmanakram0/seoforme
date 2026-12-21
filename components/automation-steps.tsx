"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

const title = [
  "Marketing",
  "Automation",
  "for",
  "Local",
  "Service",
  "Businesses,",
  "From",
  "Search",
  "to",
  "Five-Star",
  "Review",
];

const steps = [
  {
    title: "Get found",
    text: "AI SEO, Google Business Profile optimization and AI search visibility bring customers to you.",
  },
  {
    title: "AI replies instantly",
    text: "AI conversion and voice agents answer website visitors, missed calls and social leads.",
  },
  {
    title: "Appointment booked",
    text: "Qualified leads are booked straight onto your calendar.",
  },
  {
    title: "Tracked in Growth OS",
    text: "Every job, conversation and payment shows up in one dashboard.",
  },
  {
    title: "Review requested",
    text: "When the job is done, a review request goes out automatically.",
  },
];

const feed = [
  "Weekly GBP post published",
  "Missed call answered by Voice Agent",
  "Video post scheduled",
  "New review replied to",
  "Lead qualified and booked",
  "AI visibility score updated",
];

export function AutomationSteps() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLSpanElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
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
    const section = sectionRef.current;
    const stepsNode = stepsRef.current;
    const line = lineRef.current;
    if (!section || !stepsNode || !line) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = [...section.querySelectorAll<HTMLElement>("[data-step]")];

    if (reduce) {
      line.style.transform = "scale(1)";
      items.forEach((item) => {
        item.style.opacity = "1";
      });
      return;
    }

    let current = 0;
    let raf = 0;
    let last = performance.now();
    const shown = items.map(() => false);

    const lineProgress = () => {
      const rect = stepsNode.getBoundingClientRect();
      const start = window.innerHeight * 0.75;
      const end = window.innerHeight * 0.6;
      const range = start - end + rect.height;
      if (range <= 0) return 1;
      return Math.min(1, Math.max(0, (start - rect.top) / range));
    };

    const applyLine = (progress: number) => {
      const wide = window.matchMedia("(min-width: 768px)").matches;
      line.style.transform = wide ? `scaleX(${progress}) scaleY(1)` : `scaleX(1) scaleY(${progress})`;
    };

    applyLine(0);
    items.forEach((item) => {
      item.style.opacity = "0.25";
      item.style.transition = "opacity 0.5s cubic-bezier(0.33, 1, 0.68, 1)";
    });

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const target = lineProgress();
      current += (target - current) * (1 - Math.exp(-dt / 0.4));
      if (Math.abs(target - current) < 0.001) current = target;
      applyLine(current);

      const trigger = window.innerHeight * 0.7;
      items.forEach((item, index) => {
        const top = item.getBoundingClientRect().top;
        if (!shown[index] && top <= trigger) {
          shown[index] = true;
          item.style.opacity = "1";
        } else if (shown[index] && top > trigger) {
          shown[index] = false;
          item.style.opacity = "0.25";
        }
      });

      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);

    return () => window.cancelAnimationFrame(raf);
  }, []);

  return (
    <section ref={sectionRef} id="process" className="bg-white pt-28 pb-14 md:pt-40 md:pb-16">
      <div className="frame">
        <div className="mx-auto max-w-[1400px]">
          <h2 className="max-w-[24ch] font-display text-[clamp(2rem,3.8vw,3.5rem)] font-medium leading-none tracking-[-0.035em] text-navy [text-wrap:balance]">
            <span ref={titleRef} data-in={entered ? "true" : "false"}>
              {title.map((word, index) => (
                <span key={word} className="mask-line !inline-block align-top">
                  <span
                    className={index >= title.length - 2 ? "text-orange" : undefined}
                    style={{ "--i": index } as CSSProperties}
                  >
                    {word}
                    {"\u00a0"}
                  </span>
                </span>
              ))}
            </span>
          </h2>

          <div ref={stepsRef} data-steps="true" className="relative mt-20">
            <div className="absolute left-[7px] top-2 h-full w-px bg-line md:left-0 md:top-[7px] md:h-px md:w-full" aria-hidden="true">
              <div ref={lineRef} data-line="true" className="size-full origin-top-left bg-orange" />
            </div>
            <ol aria-label="AI SEO automation workflow from search to review" className="grid gap-12 md:grid-cols-5 md:gap-6">
              {steps.map((step, index) => (
                <li key={step.title} data-step="true" className="relative pl-10 md:pl-0 md:pt-12">
                  <span className="absolute left-0 top-1.5 size-[15px] rounded-full border-[3px] border-white bg-navy shadow-[0_0_0_1px_var(--line)] md:top-0" />
                  <p className="tabular text-[0.9rem] font-medium text-orange-deep">Step {index + 1}</p>
                  <h3 className="mt-3 font-display text-[1.5rem] font-medium leading-none tracking-[-0.035em] text-ink">{step.title}</h3>
                  <p className="mt-3 max-w-[22rem] text-[0.98rem] leading-relaxed text-ink-soft">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-16">
            <p className="text-[0.9rem] font-medium text-ink-soft">Live automation feed (example)</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {feed.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-pearl px-3.5 py-1.5 text-[0.85rem] font-medium text-navy"
                >
                  <span className="size-1.5 rounded-full bg-orange" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
