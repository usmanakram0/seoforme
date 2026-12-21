"use client";

import Link from "next/link";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowUpRight } from "@/components/icons";

const email = "support@aiseoforme.com";

const groups = [
  {
    title: "Denver neighborhoods",
    places: ["Downtown & LoDo", "RiNo", "Capitol Hill", "the Highlands", "Cherry Creek", "Washington Park", "Five Points"],
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 256 256">
        <path d="M128,24a80,80,0,0,0-80,80c0,72,80,128,80,128s80-56,80-128A80,80,0,0,0,128,24Zm0,112a32,32,0,1,1,32-32A32,32,0,0,1,128,136Z" opacity="0.2" />
        <path d="M128,64a40,40,0,1,0,40,40A40,40,0,0,0,128,64Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,128Zm0-112a88.1,88.1,0,0,0-88,88c0,31.4,14.51,64.68,42,96.25a254.19,254.19,0,0,0,41.45,38.3,8,8,0,0,0,9.18,0A254.19,254.19,0,0,0,174,200.25c27.45-31.57,42-64.85,42-96.25A88.1,88.1,0,0,0,128,16Zm0,206c-16.53-13-72-60.75-72-118a72,72,0,0,1,144,0C200,161.23,144.53,209,128,222Z" />
      </svg>
    ),
  },
  {
    title: "Across the metro",
    places: ["Aurora", "Lakewood", "Englewood", "Littleton", "Arvada", "Westminster", "Thornton", "Centennial"],
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 256 256">
        <path d="M136,32V216H40V85.35a8,8,0,0,1,3.56-6.66l80-53.33A8,8,0,0,1,136,32Z" opacity="0.2" />
        <path d="M240,208H224V96a16,16,0,0,0-16-16H144V32a16,16,0,0,0-24.88-13.32L39.12,72A16,16,0,0,0,32,85.34V208H16a8,8,0,0,0,0,16H240a8,8,0,0,0,0-16ZM208,96V208H144V96ZM48,85.34,128,32V208H48ZM112,112v16a8,8,0,0,1-16,0V112a8,8,0,1,1,16,0Zm-32,0v16a8,8,0,0,1-16,0V112a8,8,0,1,1,16,0Zm0,56v16a8,8,0,0,1-16,0V168a8,8,0,0,1,16,0Zm32,0v16a8,8,0,0,1-16,0V168a8,8,0,0,1,16,0Z" />
      </svg>
    ),
  },
  {
    title: "Beyond Denver",
    places: ["Boulder", "Colorado Springs", "Local businesses nationwide"],
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 256 256">
        <path d="M234.35,129,152,152,129,234.35a8,8,0,0,1-15.21.27l-65.28-176A8,8,0,0,1,58.63,48.46l176,65.28A8,8,0,0,1,234.35,129Z" opacity="0.2" />
        <path d="M237.33,106.21,61.41,41l-.16-.05A16,16,0,0,0,40.9,61.25a1,1,0,0,0,.05.16l65.26,175.92A15.77,15.77,0,0,0,121.28,248h.3a15.77,15.77,0,0,0,15-11.29l.06-.2,21.84-78,78-21.84.2-.06a16,16,0,0,0,.62-30.38ZM149.84,144.3a8,8,0,0,0-5.54,5.54L121.3,232l-.06-.17L56,56l175.82,65.22.16.06Z" />
      </svg>
    ),
  },
] as const;

const links = [
  { href: "/denver-local-seo", label: "Local SEO in Denver" },
  { href: "/denver-seo-services", label: "SEO services in Denver" },
  { href: "/colorado-seo", label: "SEO across Colorado" },
];

function AreaCard({ title, places, icon }: { title: string; places: readonly string[]; icon: ReactNode }) {
  return (
    <div className="gos-aud relative overflow-hidden rounded-[1.4rem] border border-line bg-white p-6 md:p-7">
      <span className="gos-aud-icon relative grid size-11 place-items-center rounded-[1.225rem] bg-orange/10 text-orange" aria-hidden="true">
        {icon}
      </span>
      <h3 className="gos-aud-title relative mt-5 font-display text-[1.15rem] font-semibold tracking-[-0.015em] text-navy">{title}</h3>
      <ul className="relative mt-4 flex flex-wrap gap-2">
        {places.map((place) => (
          <li key={place} className="rounded-full border border-navy/10 bg-pearl px-3 py-1 text-[0.85rem] font-medium text-navy">
            {place}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ServiceAreas() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="areas" className="bg-white pb-20 pt-24 md:pb-24 md:pt-32">
      <div className="frame">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <h2
              data-sr="true"
              className="font-display text-[clamp(2.3rem,4.6vw,4.2rem)] font-medium leading-none tracking-[-0.035em] text-navy md:col-span-6"
            >
              Denver & <span className="text-orange">Colorado</span>
            </h2>
            <p
              data-sr="true"
              style={{ "--sr-i": 1 } as CSSProperties}
              className="max-w-[36rem] text-[1.05rem] leading-relaxed text-ink-soft md:col-span-6"
            >
              Based at 1500 N Grant St, Ste 36465, in Denver, we work with businesses across the city and the metro, in Boulder and Colorado Springs, and with local businesses nationwide.
            </p>
          </div>

          <div data-sr="stagger" className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {groups.map((group) => (
              <AreaCard key={group.title} title={group.title} places={group.places} icon={group.icon} />
            ))}
            <div className="relative flex flex-col overflow-hidden rounded-[1.4rem] bg-navy p-6 text-white md:p-7">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-24 size-64 rounded-full bg-[radial-gradient(closest-side,rgba(255,125,0,0.35),transparent)]"
              />
              <p className="relative font-mono text-[0.68rem] font-medium uppercase tracking-[0.16em] text-white/60">Our office</p>
              <address className="relative mt-4 grid gap-1.5 text-[0.98rem] not-italic text-white/75">
                <span className="font-medium text-white">AI SEO For Me</span>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=1500+N+Grant+St+Ste+36465+Denver+CO+80203"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-line w-fit text-white"
                >
                  1500 N Grant St, Ste 36465, Denver, CO 80203
                </a>
                <a href="tel:+18182782822" className="link-line w-fit text-white">
                  +1 (818) 278-2822
                </a>
                <span className="flex flex-wrap items-baseline gap-x-3">
                  <a href={`mailto:${email}`} className="link-line w-fit break-all text-white">
                    {email}
                  </a>
                  <button
                    type="button"
                    aria-live="polite"
                    onClick={copyEmail}
                    className="text-[0.8rem] font-medium text-orange underline-offset-4 hover:underline"
                  >
                    {copied ? "Copied" : "Copy"}
                  </button>
                </span>
              </address>
            </div>
          </div>

          <ul className="mt-10 flex flex-wrap gap-3">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group inline-flex h-11 items-center gap-2 rounded-full border border-line bg-white px-5 font-medium text-navy transition-colors duration-200 hover:border-orange hover:text-orange-deep"
                >
                  {link.label}
                  <span className="inline-flex text-orange transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    <ArrowUpRight size={14} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
