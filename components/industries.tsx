"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";

const title = [
  { word: "AI", accent: false },
  { word: "SEO", accent: false },
  { word: "for", accent: false },
  { word: "Home", accent: false },
  { word: "Service", accent: true },
  { word: "Businesses", accent: true },
];

const pills = ["Roofing", "HVAC", "Plumbing", "Remodeling"];

const industries = [
  {
    id: "roofing",
    label: "Roofing",
    text: "AI SEO and lead follow-up for roofing contractors",
    href: "/roofing-seo",
    image: "/img/industries/roofing.webp",
    alt: "Two roofers in orange hard hats installing new tiles on a house roof",
    focus: "50% 30%",
    portrait: false,
  },
  {
    id: "hvac",
    label: "HVAC",
    text: "Fill the schedule in peak season and the slow months",
    href: "/hvac-seo",
    image: "/img/industries/hvac.webp",
    alt: "An HVAC technician on a ladder servicing an outdoor heat pump unit",
    focus: "40% 50%",
    portrait: false,
  },
  {
    id: "plumbing",
    label: "Plumbing",
    text: "Answer every emergency call, even after hours",
    href: "/plumbing-seo",
    image: "/img/industries/plumbing.webp",
    alt: "A plumber's hands installing steel pipe fittings",
    focus: "50% 50%",
    portrait: false,
  },
  {
    id: "remodeling",
    label: "Remodeling",
    text: "Turn high-ticket inquiries into booked estimates",
    href: "/remodeling-seo",
    image: "/img/industries/handyman.webp",
    alt: "A smiling contractor with a tool belt and toolbox standing beside his van",
    focus: "50% 25%",
    portrait: true,
  },
] as const;

function IndustryCard({
  industry,
  hidden,
}: {
  industry: (typeof industries)[number];
  hidden: boolean;
}) {
  return (
    <article aria-hidden={hidden} className="shrink-0 pr-5">
      <Link
        href={industry.href}
        tabIndex={hidden ? -1 : undefined}
        className={`relative block h-[22rem] overflow-hidden rounded-[28px] bg-pearl-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy md:h-[28rem] lg:h-[32rem] ${
          industry.portrait ? "w-[15rem] md:w-[19rem] lg:w-[22rem]" : "w-[19rem] md:w-[28rem] lg:w-[34rem]"
        }`}
      >
        <img
          src={industry.image}
          alt={hidden ? "" : industry.alt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-cover"
          style={{ objectPosition: industry.focus }}
        />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,rgba(11,7,110,0.55),transparent_50%)]" />
        <div className="absolute bottom-5 left-5 right-5">
          {hidden ? (
            <p className="text-[1.15rem] font-medium leading-snug tracking-tight text-white md:text-[1.3rem]">{industry.label}</p>
          ) : (
            <h3 className="text-[1.15rem] font-medium leading-snug tracking-tight text-white md:text-[1.3rem]">{industry.label}</h3>
          )}
          <p className="mt-1 text-[0.92rem] leading-snug text-white/80">{industry.text}</p>
        </div>
      </Link>
    </article>
  );
}

export function Industries() {
  const titleRef = useRef<HTMLSpanElement>(null);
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

  return (
    <section id="work" className="overflow-hidden bg-pearl py-24 md:py-32">
      <div className="frame">
        <div className="mx-auto grid max-w-[1400px] items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="max-w-[16ch] font-display text-[clamp(2.4rem,4.6vw,4.6rem)] font-medium leading-none tracking-[-0.035em] text-navy">
              <span ref={titleRef} data-in={entered ? "true" : "false"}>
                {title.map((item, index) => (
                  <span key={item.word} className="mask-line !inline-block align-top">
                    <span className={item.accent ? "text-orange" : undefined} style={{ "--i": index } as CSSProperties}>
                      {item.word}
                      {"\u00a0"}
                    </span>
                  </span>
                ))}
              </span>
            </h2>
            <p className="mt-6 max-w-[34rem] text-[1.05rem] leading-relaxed text-ink-soft">
              Built for roofers, HVAC, plumbers and remodelers across the United States.
            </p>
          </div>
          <ul className="flex flex-wrap gap-2 lg:col-span-5 lg:justify-end">
            {pills.map((pill) => (
              <li key={pill} className="rounded-full border border-navy/15 bg-white px-3.5 py-1.5 text-[0.85rem] font-medium text-navy">
                {pill}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="marquee mt-14 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_5%,#000_95%,transparent)] motion-reduce:overflow-x-auto">
        <div className="marquee-track flex w-max motion-reduce:animate-none" style={{ animationDuration: "75s" }}>
          {industries.map((industry) => (
            <IndustryCard key={industry.id} industry={industry} hidden={false} />
          ))}
          {industries.map((industry) => (
            <IndustryCard key={`dup-${industry.id}`} industry={industry} hidden />
          ))}
        </div>
      </div>
    </section>
  );
}
