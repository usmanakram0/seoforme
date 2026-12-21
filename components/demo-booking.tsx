"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

const title = ["Book", "Your", "Free", "Growth", "OS", "Demo"];

const cardClass =
  "group flex items-center gap-3 rounded-[1.575rem] border border-white/15 bg-white/[0.08] px-4 py-3.5 backdrop-blur-md transition-[translate,scale,background-color,border-color] duration-200 ease-[var(--ease-out)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none sm:gap-4 sm:px-5 sm:py-4 [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:border-white/35 [@media(hover:hover)]:hover:bg-white/[0.14]";

const iconClass =
  "relative grid size-11 shrink-0 place-items-center rounded-[1.225rem] bg-orange text-white shadow-lg transition-[scale] duration-200 ease-[var(--ease-out)] motion-reduce:transition-none sm:size-14 [@media(hover:hover)]:group-hover:scale-105";

function ArrowIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      fill="currentColor"
      viewBox="0 0 256 256"
      className="hidden shrink-0 text-white/50 transition-[translate,color] duration-200 ease-[var(--ease-out)] motion-reduce:transition-none sm:block [@media(hover:hover)]:group-hover:-translate-y-0.5 [@media(hover:hover)]:group-hover:translate-x-0.5 [@media(hover:hover)]:group-hover:text-orange"
      aria-hidden="true"
    >
      <path d="M204,64V168a12,12,0,0,1-24,0V93L72.49,200.49a12,12,0,0,1-17-17L163,76H88a12,12,0,0,1,0-24H192A12,12,0,0,1,204,64Z" />
    </svg>
  );
}

export function DemoBooking() {
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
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

  return (
    <section id="contact" className="px-2 py-3 md:px-3">
      <div
        ref={frameRef}
        className="relative isolate min-h-[100dvh] overflow-hidden rounded-[1.75rem] bg-navy md:rounded-[2.25rem]"
      >
        <video
          ref={videoRef}
          className="absolute inset-0 -z-20 size-full object-cover"
          src="/videos/sunrise.mp4"
          poster="/videos/sunrise.jpg"
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(14,10,60,0.82)_0%,rgba(14,10,60,0.5)_50%,rgba(14,10,60,0.1)_100%)]" />
        <div className="grid min-h-[inherit] items-center gap-14 px-5 py-20 md:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-14 lg:py-24">
          <div>
            <h2 className="display max-w-[15ch] font-display text-[clamp(2.5rem,5.2vw,4.8rem)] font-medium leading-none tracking-[-0.035em] text-white">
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
              Tell us about your business and we will show you how Growth OS fills your calendar. We reply within one business day.
            </p>
            <div data-sr="stagger" className="mt-10 grid max-w-[27rem] gap-3">
              <a href="mailto:support@aiseoforme.com" className={cardClass}>
                <span className={iconClass}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true">
                    <path d="M224,56l-96,88L32,56Z" opacity="0.2" />
                    <path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z" />
                  </svg>
                </span>
                <span className="min-w-0 flex-1 leading-tight">
                  <span className="block text-[0.8rem] font-medium text-white/60">Email us</span>
                  <span className="mt-1 block break-words text-[1rem] font-semibold text-white sm:text-[1.2rem]">support@aiseoforme.com</span>
                </span>
                <ArrowIcon />
              </a>
              <div className={cardClass}>
                <span className={iconClass}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true">
                    <path d="M128,24a80,80,0,0,0-80,80c0,72,80,128,80,128s80-56,80-128A80,80,0,0,0,128,24Zm0,112a32,32,0,1,1,32-32A32,32,0,0,1,128,136Z" opacity="0.2" />
                    <path d="M128,64a40,40,0,1,0,40,40A40,40,0,0,0,128,64Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,128Zm0-112a88.1,88.1,0,0,0-88,88c0,31.4,14.51,64.68,42,96.25a254.19,254.19,0,0,0,41.45,38.3,8,8,0,0,0,9.18,0A254.19,254.19,0,0,0,174,200.25c27.45-31.57,42-64.85,42-96.25A88.1,88.1,0,0,0,128,16Zm0,206c-16.53-13-72-60.75-72-118a72,72,0,0,1,144,0C200,161.23,144.53,209,128,222Z" />
                  </svg>
                </span>
                <span className="min-w-0 flex-1 leading-tight">
                  <span className="block text-[0.8rem] font-medium text-white/60">Location</span>
                  <span className="mt-1 block text-[1rem] font-semibold text-white sm:text-[1.2rem]">Denver, Colorado, USA</span>
                </span>
              </div>
              <a href="tel:+18182782822" className={cardClass}>
                <span className={iconClass}>
                  <span className="absolute inset-0 rounded-[1.225rem] bg-orange/60 [animation-duration:2.6s] motion-safe:animate-ping" aria-hidden="true" />
                  <span className="relative">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true">
                      <path d="M223.94,174.08A48.33,48.33,0,0,1,176,216,136,136,0,0,1,40,80,48.33,48.33,0,0,1,81.92,32.06a8,8,0,0,1,8.3,4.8l21.13,47.2a8,8,0,0,1-.66,7.53L89.32,117a7.93,7.93,0,0,0-.54,7.81c8.27,16.93,25.77,34.22,42.75,42.41a7.92,7.92,0,0,0,7.83-.59l25-21.3a8,8,0,0,1,7.59-.69l47.16,21.13A8,8,0,0,1,223.94,174.08Z" opacity="0.2" />
                      <path d="M222.37,158.46l-47.11-21.11-.13-.06a16,16,0,0,0-15.17,1.4,8.12,8.12,0,0,0-.75.56L134.87,160c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.5.57-.77a16,16,0,0,0,1.32-15.06l0-.12L97.54,33.64a16,16,0,0,0-16.62-9.52A56.26,56.26,0,0,0,32,80c0,79.4,64.6,144,144,144a56.26,56.26,0,0,0,55.88-48.92A16,16,0,0,0,222.37,158.46ZM176,208A128.14,128.14,0,0,1,48,80,40.2,40.2,0,0,1,82.87,40a.61.61,0,0,0,0,.12l21,47L83.2,111.86a6.13,6.13,0,0,0-.57.77,16,16,0,0,0-1,15.7c9.06,18.53,27.73,37.06,46.46,46.11a16,16,0,0,0,15.75-1.14,8.44,8.44,0,0,0,.74-.56L168.89,152l47,21.05h0s.08,0,.11,0A40.21,40.21,0,0,1,176,208Z" />
                    </svg>
                  </span>
                </span>
                <span className="min-w-0 flex-1 leading-tight">
                  <span className="block text-[0.8rem] font-medium text-white/60">Call us</span>
                  <span className="mt-1 block text-[1rem] font-semibold text-white sm:text-[1.2rem]">+1 (818) 278-2822</span>
                </span>
                <ArrowIcon />
              </a>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[30rem] pb-6 lg:mr-0 lg:max-w-[34rem]">
            <div
              className="absolute inset-0 bottom-6 translate-x-3 translate-y-3 rotate-[3deg] rounded-[1.75rem] border border-white/15 bg-white/[0.04]"
              aria-hidden="true"
            />
            <div data-sr="clip" className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-white/5 ring-1 ring-white/20">
              <img
                src="/img/home/contact-growth-dashboard.webp"
                alt="A laptop on a sofa showing an analytics dashboard with charts, a map and a donut graph"
                className="absolute inset-0 size-full object-cover object-[60%_50%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" aria-hidden="true" />
            </div>
            <div
              data-sr="true"
              className="absolute bottom-0 left-4 flex items-center gap-3 rounded-[1.575rem] border border-white/20 bg-white/90 px-4 py-3 text-ink shadow-lg backdrop-blur-md sm:left-6"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-[1.225rem] bg-lilac text-navy-soft">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true">
                  <path d="M208,28H188V24a12,12,0,0,0-24,0v4H92V24a12,12,0,0,0-24,0v4H48A20,20,0,0,0,28,48V208a20,20,0,0,0,20,20H208a20,20,0,0,0,20-20V48A20,20,0,0,0,208,28ZM68,52a12,12,0,0,0,24,0h72a12,12,0,0,0,24,0h16V76H52V52ZM52,204V100H204V204Zm120.49-84.49a12,12,0,0,1,0,17l-48,48a12,12,0,0,1-17,0l-24-24a12,12,0,0,1,17-17L116,159l39.51-39.52A12,12,0,0,1,172.49,119.51Z" />
                </svg>
              </span>
              <span className="leading-tight">
                <span className="block text-[0.95rem] font-semibold">15-minute demo</span>
                <span className="block text-[0.82rem] text-ink-soft">With your own business data</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
