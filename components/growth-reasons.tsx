"use client";

import { useEffect } from "react";
import { DashboardFeatures } from "@/components/dashboard-features";

const reasons = [
  {
    title: "Built for AI search",
    copy: "Optimized for Google, Maps and AI answer engines like ChatGPT and Gemini.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" fill="currentColor" viewBox="0 0 256 256">
        <path d="M215.94,182.08A48.33,48.33,0,0,1,168,224,136,136,0,0,1,32,88,48.33,48.33,0,0,1,73.92,40.06a8,8,0,0,1,8.3,4.8l21.13,47.2a8,8,0,0,1-.66,7.53L81.32,125a7.93,7.93,0,0,0-.54,7.81c8.27,16.93,25.77,34.22,42.75,42.41a7.92,7.92,0,0,0,7.83-.59l25-21.3a8,8,0,0,1,7.59-.69l47.16,21.13A8,8,0,0,1,215.94,182.08Z" opacity="0.2" />
        <path d="M144.27,45.93a8,8,0,0,1,9.8-5.66,86.22,86.22,0,0,1,61.66,61.66,8,8,0,0,1-5.66,9.8A8.23,8.23,0,0,1,208,112a8,8,0,0,1-7.73-5.94,70.35,70.35,0,0,0-50.33-50.33A8,8,0,0,1,144.27,45.93Zm-2.33,41.8c13.79,3.68,22.65,12.54,26.33,26.33A8,8,0,0,0,176,120a8.23,8.23,0,0,0,2.07-.27,8,8,0,0,0,5.66-9.8c-5.12-19.16-18.5-32.54-37.66-37.66a8,8,0,1,0-4.13,15.46Zm81.94,95.35A56.26,56.26,0,0,1,168,232C88.6,232,24,167.4,24,88A56.26,56.26,0,0,1,72.92,32.12a16,16,0,0,1,16.62,9.52l21.12,47.15,0,.12A16,16,0,0,1,109.39,104c-.18.27-.37.52-.57.77L88,129.45c7.49,15.22,23.41,31,38.83,38.51l24.34-20.71a8.12,8.12,0,0,1,.75-.56,16,16,0,0,1,15.17-1.4l.13.06,47.11,21.11A16,16,0,0,1,223.88,183.08Zm-15.88-2s-.07,0-.11,0h0l-47-21.05-24.35,20.71a8.44,8.44,0,0,1-.74.56,16,16,0,0,1-15.75,1.14c-18.73-9.05-37.4-27.58-46.46-46.11a16,16,0,0,1,1-15.7,6.13,6.13,0,0,1,.57-.77L96,95.15l-21-47a.61.61,0,0,1,0-.12A40.2,40.2,0,0,0,40,88,128.14,128.14,0,0,0,168,216,40.21,40.21,0,0,0,208,181.07Z" />
      </svg>
    ),
  },
  {
    title: "All-in-one",
    copy: "SEO, GBP, social, reviews and lead follow-up in one system instead of five apps.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" fill="currentColor" viewBox="0 0 256 256">
        <path d="M224,64V208H32V48H208A16,16,0,0,1,224,64Z" opacity="0.2" />
        <path d="M232,208a8,8,0,0,1-8,8H32a8,8,0,0,1-8-8V48a8,8,0,0,1,16,0V156.69l50.34-50.35a8,8,0,0,1,11.32,0L128,132.69,180.69,80H160a8,8,0,0,1,0-16h40a8,8,0,0,1,8,8v40a8,8,0,0,1-16,0V91.31l-58.34,58.35a8,8,0,0,1-11.32,0L96,123.31l-56,56V200H224A8,8,0,0,1,232,208Z" />
      </svg>
    ),
  },
  {
    title: "Hands-off",
    copy: "AI agents do the daily work; you see the results in Growth OS.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" fill="currentColor" viewBox="0 0 256 256">
        <path d="M192,112a80,80,0,1,1-80-80A80,80,0,0,1,192,112Z" opacity="0.2" />
        <path d="M229.66,218.34,179.6,168.28a88.21,88.21,0,1,0-11.32,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" />
      </svg>
    ),
  },
  {
    title: "Clear numbers",
    copy: "A Growth Score and a 90-day plan show what to fix next.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" fill="currentColor" viewBox="0 0 256 256">
        <path d="M224,96v16a32,32,0,0,1-64,0V96H96v16a32,32,0,0,1-64,0V96L46.34,45.8A8,8,0,0,1,54,40H202a8,8,0,0,1,7.69,5.8Z" opacity="0.2" />
        <path d="M231.69,93.81,217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.81A7.94,7.94,0,0,0,24,96v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96A7.94,7.94,0,0,0,231.69,93.81ZM54,48H202l11.42,40H42.61Zm98,56v8a24,24,0,0,1-48,0v-8ZM51.06,132.2A24,24,0,0,1,40,112v-8H88v8a24,24,0,0,1-35.12,21.26A7.88,7.88,0,0,0,51.06,132.2ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm16-96a24,24,0,0,1-11.07,20.2,8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48Z" />
      </svg>
    ),
  },
];

const sparks = [
  { left: "22%", top: "30%", x: "-14px", y: "-22px", d: "4.6s", delay: "0s" },
  { left: "74%", top: "26%", x: "16px", y: "-18px", d: "5.4s", delay: "1.2s" },
  { left: "80%", top: "68%", x: "18px", y: "14px", d: "6s", delay: "0.6s" },
  { left: "18%", top: "72%", x: "-16px", y: "16px", d: "5s", delay: "2s" },
  { left: "50%", top: "12%", x: "0px", y: "-20px", d: "4.2s", delay: "2.8s" },
];

function NanoMark() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative mt-8 hidden aspect-square w-56 select-none [container-type:inline-size] lg:block"
      style={{ perspective: "120cqw" }}
    >
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full [mask-image:radial-gradient(closest-side,black,transparent)]">
        <defs>
          <pattern id="nano-hex" width="10" height="17.32" patternUnits="userSpaceOnUse" patternTransform="scale(0.7)">
            <path
              d="M5 0 L10 2.89 L10 8.66 L5 11.55 L0 8.66 L0 2.89 Z M5 11.55 L5 17.32"
              fill="none"
              stroke="rgba(11,7,110,0.12)"
              strokeWidth="0.35"
            />
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#nano-hex)" />
      </svg>
      <span className="absolute inset-[22%] rounded-full bg-[radial-gradient(closest-side,rgba(52,195,143,0.45),transparent)] blur-[2cqw]" />
      <div className="absolute inset-[8%]" style={{ transform: "rotateX(70deg) rotateY(-14deg)", transformStyle: "preserve-3d" }}>
        <div className="nano-spin size-full" style={{ ["--d" as string]: "12s" }}>
          <span className="absolute inset-0 rounded-full border-[0.5cqw] border-dashed border-navy/20" />
          <span
            className="absolute left-1/2 top-0 size-[5cqw] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ background: "#34c38f", boxShadow: "0 0 3cqw #34c38f" }}
          />
        </div>
      </div>
      <div className="absolute inset-[8%]" style={{ transform: "rotateX(64deg) rotateY(38deg)", transformStyle: "preserve-3d" }}>
        <div className="nano-spin-rev size-full" style={{ ["--d" as string]: "17s" }}>
          <span className="absolute inset-0 rounded-full border-[0.5cqw] border-dashed border-navy/20" />
          <span
            className="absolute left-1/2 top-0 size-[5cqw] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ background: "#ff7d00", boxShadow: "0 0 3cqw #ff7d00" }}
          />
        </div>
      </div>
      <div className="absolute inset-[8%]" style={{ transform: "rotateX(76deg) rotateY(-52deg)", transformStyle: "preserve-3d" }}>
        <div className="nano-spin size-full" style={{ ["--d" as string]: "22s" }}>
          <span className="absolute inset-0 rounded-full border-[0.5cqw] border-dashed border-navy/20" />
          <span
            className="absolute left-1/2 top-0 size-[5cqw] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ background: "#7c83ff", boxShadow: "0 0 3cqw #7c83ff" }}
          />
        </div>
      </div>
      <div className="nano-breathe absolute inset-[30%]">
        <svg viewBox="0 0 100 100" className="size-full drop-shadow-[0_0_3cqw_rgba(52,195,143,0.55)]">
          <defs>
            <linearGradient id="nano-core" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#34c38f" />
              <stop offset="0.55" stopColor="#1f8a5b" />
              <stop offset="1" stopColor="#0b076e" />
            </linearGradient>
          </defs>
          <polygon points="50,4 90,27 90,73 50,96 10,73 10,27" fill="url(#nano-core)" />
          <polygon points="50,14 81,32 81,68 50,86 19,68 19,32" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" />
          <polyline points="27,64 42,52 52,58 72,36" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="62,36 72,36 72,46" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="absolute inset-0 overflow-hidden [clip-path:polygon(50%_4%,90%_27%,90%_73%,50%_96%,10%_73%,10%_27%)]">
          <span className="nano-scan absolute inset-x-0 top-1/2 h-[18%] -translate-y-1/2 bg-[linear-gradient(transparent,rgba(255,255,255,0.55),transparent)]" />
        </span>
      </div>
      {sparks.map((spark) => (
        <span
          key={`${spark.left}-${spark.top}`}
          className="nano-spark absolute size-[2.2cqw] rounded-full bg-[#34c38f] shadow-[0_0_2cqw_#34c38f]"
          style={{
            left: spark.left,
            top: spark.top,
            ["--x" as string]: spark.x,
            ["--y" as string]: spark.y,
            ["--d" as string]: spark.d,
            ["--delay" as string]: spark.delay,
          }}
        />
      ))}
    </div>
  );
}

export function GrowthReasons() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    document.documentElement.classList.add("sr-on");
    const nodes = document.querySelectorAll<HTMLElement>("[data-sr]");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.dataset.srIn = "true";
          if (el.dataset.sr === "stagger") {
            [...el.children].forEach((child, index) => {
              (child as HTMLElement).style.setProperty("--sr-i", String(index));
            });
          }
          observer.unobserve(el);
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -8% 0px" },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("sr-on");
    };
  }, []);

  return (
    <div className="bg-pearl py-24 md:py-32">
      <div className="frame">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <h3
                data-sr="true"
                className="font-display text-[clamp(1.9rem,3vw,2.7rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-navy [text-wrap:balance]"
              >
                Why Local Businesses Choose <span className="text-orange">AI SEO For Me</span>
              </h3>
              <NanoMark />
            </div>
            <ul
              data-sr="stagger"
              className="grid gap-px overflow-hidden rounded-[1.4rem] border border-line bg-line sm:grid-cols-2 lg:col-span-8"
            >
              {reasons.map((reason) => (
                <li key={reason.title} className="gos-aud relative overflow-hidden bg-white p-7 md:p-9">
                  <span
                    className="gos-aud-icon relative grid size-12 place-items-center rounded-xl bg-orange/10 text-orange"
                    aria-hidden="true"
                  >
                    {reason.icon}
                  </span>
                  <h4 className="gos-aud-title relative mt-5 font-display text-[1.2rem] font-semibold tracking-[-0.02em] text-navy">
                    {reason.title}
                  </h4>
                  <p className="relative mt-2 text-[0.98rem] leading-relaxed text-ink-soft">{reason.copy}</p>
                </li>
              ))}
            </ul>
          </div>
          <DashboardFeatures />
        </div>
      </div>
    </div>
  );
}
