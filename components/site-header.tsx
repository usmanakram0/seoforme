"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import {
  ArrowUpRight,
  CaretDown,
  CaretRight,
  CloseIcon,
  ListIcon,
  UserCircle,
} from "@/components/icons";
import { LogoMark } from "@/components/logo";
import { itServices, navLinks, seoServices } from "@/lib/nav";

const linkClass =
  "relative py-1.5 text-[0.93rem] text-ink-soft transition-colors duration-200 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:origin-left after:rounded-full after:bg-orange after:transition-transform after:duration-200 after:scale-x-0 hover:text-ink hover:after:scale-x-100";

export function SiteHeader() {
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);
  const [progress, setProgress] = useState(0);
  const [group, setGroup] = useState<"seo" | "it">("seo");
  const lastY = useRef(0);
  const servicesId = useId();
  const mobileId = useId();
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, y / max) : 0);
      if (menuOpen || servicesOpen) {
        setHidden(false);
      } else if (y > lastY.current && y > 80) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen, servicesOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setMenuOpen(false);
      }
    };
    const onPointer = (event: MouseEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onPointer);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const items = group === "seo" ? seoServices : itServices;

  return (
    <header
      ref={headerRef}
      data-hidden={hidden}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 transition-transform duration-300 ease-[var(--ease-out)] data-[hidden=true]:-translate-y-full">
      <div className="frame">
        <div className="pointer-events-auto relative mt-3 flex h-14 items-center justify-between rounded-full border border-white/70 bg-white/92 pl-5 pr-2 shadow-[0_10px_30px_-18px_rgba(22,23,27,0.25)]">
          <Link
            href="/"
            aria-label="AI SEO For Me, back to top"
            className="inline-flex items-center gap-3">
            <LogoMark className="h-[1.35em] w-auto shrink-0" />
            <span className="whitespace-nowrap text-[0.95rem] font-semibold tracking-[-0.02em] text-ink max-[399px]:hidden">
              AI SEO For Me
            </span>
          </Link>

          <nav
            aria-label="Main"
            className="hidden items-center gap-5 lg:flex xl:gap-7">
            <Link
              href="/growthos"
              className={`${linkClass} inline-flex items-center gap-1.5`}>
              GrowthOS
              <span className="rounded-full bg-orange px-1.5 py-px text-[0.62rem] font-semibold uppercase leading-[1.5] tracking-[0.06em] text-white">
                New
              </span>
            </Link>
            <Link
              href="/"
              aria-current="page"
              className="relative py-1.5 text-[0.93rem] font-medium text-orange-deep after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:rounded-full after:bg-orange">
              Home
            </Link>
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}>
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-controls={servicesId}
                className={`${linkClass} inline-flex items-center gap-1 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-navy/30 focus-visible:ring-offset-4`}
                onClick={() => setServicesOpen((open) => !open)}>
                Services
                <span
                  className={`transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}>
                  <CaretDown />
                </span>
              </button>
            </div>
            {navLinks.map((item) => (
              <Link key={item.href} href={item.href} className={linkClass}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/login"
              aria-label="Log in"
              className="group relative hidden h-10 items-center justify-center gap-2 overflow-hidden rounded-full border border-ink/15 px-3 text-[0.9rem] font-medium text-ink transition-[color,border-color] duration-300 sm:inline-flex sm:px-4 hover:border-navy hover:text-white">
              <span
                aria-hidden="true"
                className="absolute -inset-px translate-y-full rounded-full bg-navy transition-transform duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0"
              />
              <span className="relative transition-transform duration-[420ms] group-hover:-rotate-12 group-hover:scale-110">
                <UserCircle />
              </span>
              <span className="relative hidden sm:inline">Log in</span>
            </Link>
            <Link
              href="/growthos-free-trial"
              className="group relative inline-flex h-10 items-center overflow-hidden whitespace-nowrap rounded-full bg-ink px-4 text-[0.85rem] font-medium text-white transition-transform duration-150 ease-[var(--ease-out)] active:scale-[0.97] sm:px-5 sm:text-[0.9rem]">
              <span
                aria-hidden="true"
                className="absolute -inset-px translate-y-full rounded-full bg-orange transition-transform duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
              />
              <span className="relative">Book a demo</span>
            </Link>
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls={mobileId}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="grid size-10 shrink-0 place-items-center rounded-full border border-line bg-white text-ink lg:hidden"
              onClick={() => setMenuOpen((open) => !open)}>
              {menuOpen ? <CloseIcon /> : <ListIcon />}
            </button>
          </div>

          <div
            id={servicesId}
            data-open={servicesOpen}
            className={`absolute left-1/2 top-[calc(100%+8px)] hidden w-[min(51rem,calc(100vw-2rem))] -translate-x-1/2 lg:block ${
              servicesOpen ? "pointer-events-auto" : "pointer-events-none"
            }`}
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}>
            <div
              className={`origin-top overflow-hidden rounded-[22px] border border-white/80 bg-white p-1.5 shadow-[0_28px_60px_-30px_rgba(11,7,110,0.42)] ring-1 ring-line transition-[opacity,transform] duration-200 ${
                servicesOpen
                  ? "translate-y-0 scale-100 opacity-100"
                  : "-translate-y-1.5 scale-[0.97] opacity-0"
              }`}>
              <div className="grid grid-cols-[15.5rem_1fr] gap-1.5">
                <ul className="flex flex-col gap-1 rounded-2xl bg-pearl/80 p-1.5">
                  <li>
                    <button
                      type="button"
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left ${
                        group === "seo"
                          ? "bg-white shadow-sm ring-1 ring-line"
                          : "hover:bg-white/60"
                      }`}
                      onMouseEnter={() => setGroup("seo")}
                      onFocus={() => setGroup("seo")}>
                      <span className="flex-1">
                        <span className="block text-[0.9rem] font-medium text-ink">
                          SEO services
                        </span>
                        <span className="mt-0.5 block text-[0.75rem] text-ink-faint">
                          Rank in Google and AI answers
                        </span>
                      </span>
                      <span className="font-mono text-[0.68rem] text-ink-faint">
                        16
                      </span>
                      <CaretRight />
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left ${
                        group === "it"
                          ? "bg-white shadow-sm ring-1 ring-line"
                          : "hover:bg-white/60"
                      }`}
                      onMouseEnter={() => setGroup("it")}
                      onFocus={() => setGroup("it")}>
                      <span className="flex-1">
                        <span className="block text-[0.9rem] font-medium text-ink">
                          IT & Development
                        </span>
                        <span className="mt-0.5 block text-[0.75rem] text-ink-faint">
                          Sites, apps and integrations
                        </span>
                      </span>
                      <span className="font-mono text-[0.68rem] text-ink-faint">
                        13
                      </span>
                      <CaretRight />
                    </button>
                  </li>
                </ul>
                <div className="py-1.5 pl-1">
                  <p className="flex items-center gap-2 px-2.5 pb-1.5 pt-1.5 font-mono text-[0.66rem] font-medium tracking-[0.14em] text-ink-faint uppercase">
                    <span
                      className="size-1.5 rounded-full bg-orange"
                      aria-hidden="true"
                    />
                    {group === "seo" ? "SEO services" : "IT & Development"}
                  </p>
                  <ul className="grid grid-cols-2 gap-x-0.5">
                    {items.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="group/item flex items-center gap-2.5 rounded-xl px-2.5 py-[0.45rem] text-ink-soft hover:text-ink">
                          <span className="w-4 font-mono text-[0.66rem] text-ink-faint">
                            {item.n}
                          </span>
                          <span className="flex-1 text-[0.84rem] font-medium leading-[1.3]">
                            {item.label}
                          </span>
                          <span className="text-orange opacity-0 transition-opacity group-hover/item:opacity-100">
                            <ArrowUpRight size={12} />
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="mt-1.5 flex items-center justify-between gap-4 rounded-2xl bg-ink px-4 py-2">
                <div className="flex items-center gap-5">
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] font-medium tracking-[0.14em] text-white/70 uppercase hover:text-white">
                    View all 16 SEO services
                    <span className="text-orange">
                      <ArrowUpRight size={12} />
                    </span>
                  </Link>
                  <Link
                    href="/it-development-services"
                    className="inline-flex items-center gap-1.5 border-l border-white/15 pl-5 font-mono text-[0.68rem] font-medium tracking-[0.14em] text-white/70 uppercase hover:text-white">
                    View all 13 IT & Development services
                    <span className="text-orange">
                      <ArrowUpRight size={12} />
                    </span>
                  </Link>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex h-8 items-center rounded-full bg-orange px-3.5 text-[0.8rem] font-medium text-white hover:bg-orange-deep">
                  Contact us
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div
          id={mobileId}
          data-open={menuOpen}
          className={`pointer-events-auto mt-2 max-h-[calc(100dvh-6rem)] origin-top overflow-y-auto rounded-3xl border border-line bg-white p-3 shadow-xl transition-[opacity,transform] duration-200 lg:hidden ${
            menuOpen
              ? "translate-y-0 scale-100 opacity-100"
              : "pointer-events-none -translate-y-1.5 scale-[0.97] opacity-0"
          }`}>
          <Link
            href="/growthos"
            className="flex items-center gap-2 rounded-2xl px-4 py-3.5 text-lg text-ink"
            onClick={() => setMenuOpen(false)}>
            GrowthOS
            <span className="rounded-full bg-orange px-1.5 py-px text-[0.62rem] font-semibold uppercase text-white">
              New
            </span>
          </Link>
          <Link
            href="/"
            className="flex rounded-2xl px-4 py-3.5 text-lg text-orange-deep"
            onClick={() => setMenuOpen(false)}>
            Home
          </Link>
          <button
            type="button"
            aria-expanded={mobileServices}
            className="flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-left text-lg text-ink"
            onClick={() => setMobileServices((open) => !open)}>
            Services
            <span className={mobileServices ? "rotate-180" : ""}>
              <CaretDown size={16} />
            </span>
          </button>
          {mobileServices ? (
            <div className="pb-2">
              <p className="px-6 pt-2 text-[0.8rem] font-medium text-ink-faint">
                SEO services
              </p>
              {seoServices.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex gap-3 rounded-xl py-2.5 pl-6 pr-4 text-[0.98rem] text-ink-soft"
                  onClick={() => setMenuOpen(false)}>
                  <span className="w-5 text-[0.75rem] text-ink-faint">
                    {item.n}
                  </span>
                  {item.label}
                </Link>
              ))}
              <p className="px-6 pt-3 text-[0.8rem] font-medium text-ink-faint">
                IT & Development
              </p>
              {itServices.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex gap-3 rounded-xl py-2.5 pl-6 pr-4 text-[0.98rem] text-ink-soft"
                  onClick={() => setMenuOpen(false)}>
                  <span className="w-5 text-[0.75rem] text-ink-faint">
                    {item.n}
                  </span>
                  {item.label}
                </Link>
              ))}
            </div>
          ) : null}
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex rounded-2xl px-4 py-3.5 text-lg text-ink"
              onClick={() => setMenuOpen(false)}>
              {item.label}
            </Link>
          ))}
          <Link
            href="/login"
            className="flex items-center gap-2 rounded-2xl px-4 py-3.5 text-lg text-ink"
            onClick={() => setMenuOpen(false)}>
            <UserCircle size={22} />
            Log in
          </Link>
        </div>
      </div>
      <div className="absolute inset-x-0 top-0 h-[2px]">
        <div
          className="h-full origin-left bg-orange"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
    </header>
  );
}
