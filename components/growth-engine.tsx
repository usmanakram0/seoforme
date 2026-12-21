"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { GrowthGallery } from "@/components/growth-gallery";
import { GrowthOsArtwork } from "@/components/growth-os-artwork";
import { AuditCta } from "@/components/audit-cta";
import { GrowthReasons } from "@/components/growth-reasons";

export function GrowthEngine() {
  const landingRef = useRef<HTMLDivElement>(null);
  const [armed, setArmed] = useState(false);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const landing = landingRef.current;
    if (!landing) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    setArmed(true);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setEntered(true);
        observer.disconnect();
      },
      { threshold: 0.18 },
    );
    observer.observe(landing);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="growthos" aria-labelledby="growthos-title" className="bg-white">
      <div className="relative isolate overflow-hidden rounded-b-[2.5rem] bg-[#020922] text-white md:rounded-b-[4rem]">
        <div
          ref={landingRef}
          className="gos-landing"
          data-armed={armed || undefined}
          data-in={entered || undefined}
        >
          <div className="gos-artwork" aria-hidden="true">
            <GrowthOsArtwork />
          </div>
          <div className="gos-hero">
            <div data-r="" style={{ ["--d" as string]: "0ms" }} className="gos-wordmark" aria-label="Growth OS">
              GROWTH OS
            </div>
            <h2 data-r="" style={{ ["--d" as string]: "90ms" }} id="growthos-title" className="gos-title">
              <span className="gos-title-line">Your growth engine,</span>{" "}
              <span className="gos-title-line">
                running in <strong className="gos-accent">one place</strong>
              </span>
            </h2>
            <p data-r="" style={{ ["--d" as string]: "180ms" }} className="gos-description">
              <span>It gets you found, captures every lead, books the appointment,</span>{" "}
              <span>collects the review, and shows you exactly what&apos;s working.</span>
            </p>
            <div data-r="" style={{ ["--d" as string]: "270ms" }} className="gos-actions">
              <Link id="growthos-title-demo" className="gos-button" href="/growthos-free-trial">
                Book A Demo <span className="gos-arrow" aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <figure
            data-r=""
            data-r-lift=""
            style={{ ["--d" as string]: "360ms" }}
            className="gos-dashboard"
            aria-label="Growth OS client portal dashboard preview"
          >
            <img
              alt="GrowthOS client portal dashboard for Merewillow Family Dental, showing SEO health 95, AI visibility 18, GEO score 25, two open tasks, a 14-day free trial notice and recent activity."
              src="/img/home/growthos-hero-dashboard.webp"
              width={3072}
              height={1920}
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>
        <GrowthGallery />
      </div>
      <GrowthReasons />
      <AuditCta />
    </section>
  );
}
