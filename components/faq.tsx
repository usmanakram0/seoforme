"use client";

import Link from "next/link";
import { useId, useState, type CSSProperties, type ReactNode } from "react";
import { SignalsTrust } from "@/components/signals-trust";

type FaqItem = {
  question: string;
  answer: string;
  idle: string;
  open: string;
  icon: (open: boolean) => ReactNode;
};

function SparkIcon({ open }: { open: boolean }) {
  return (
    <svg
      fill="none"
      height="22"
      stroke="currentColor"
      strokeLinecap="square"
      strokeLinejoin="miter"
      shapeRendering="geometricPrecision"
      strokeWidth="2.25"
      viewBox="0 0 24 24"
      width="22"
      aria-hidden="true"
    >
      <path
        d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"
        fill={open ? "currentColor" : "none"}
      />
      <g opacity={open ? 0 : 1} style={{ transition: "opacity 200ms var(--ease-out)" }}>
        <path d="M20 3v4" />
        <path d="M22 5h-4" />
        <path d="M4 17v2" />
        <path d="M5 18H3" />
      </g>
    </svg>
  );
}

function WorkflowIcon() {
  return (
    <svg
      fill="none"
      height="22"
      stroke="currentColor"
      strokeLinecap="square"
      strokeLinejoin="miter"
      shapeRendering="geometricPrecision"
      strokeWidth="2.25"
      viewBox="0 0 24 24"
      width="22"
      aria-hidden="true"
    >
      <circle cx="5" cy="6" r="3" />
      <path d="M12 6h5a2 2 0 0 1 2 2v7" />
      <path d="m15 9-3-3 3-3" />
      <circle cx="19" cy="18" r="3" />
      <path d="M12 18H7a2 2 0 0 1-2-2V9" />
      <path d="m9 15 3 3-3 3" />
    </svg>
  );
}

function GradIcon({ open }: { open: boolean }) {
  return (
    <svg
      fill="none"
      height="22"
      stroke="currentColor"
      strokeLinecap="square"
      strokeLinejoin="miter"
      shapeRendering="geometricPrecision"
      strokeWidth="2.25"
      viewBox="0 0 24 24"
      width="22"
      aria-hidden="true"
    >
      <g
        style={{
          transformOrigin: "12px 12px",
          transform: open ? "rotate(8deg)" : undefined,
          transition: "transform 300ms var(--ease-out)",
        }}
      >
        <path d="M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
        <path
          d="M22 10v6"
          style={{
            transformBox: "fill-box",
            transformOrigin: "top center",
            transform: open ? "rotate(-16deg)" : undefined,
            transition: "transform 300ms var(--ease-out)",
          }}
        />
      </g>
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg
      fill="none"
      height="22"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
      width="22"
      aria-hidden="true"
    >
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
      <path d="M8 12h.01" />
      <path d="M12 12h.01" />
      <path d="M16 12h.01" />
    </svg>
  );
}

function PackageIcon() {
  return (
    <svg
      fill="none"
      height="22"
      stroke="currentColor"
      strokeLinecap="square"
      strokeLinejoin="miter"
      shapeRendering="geometricPrecision"
      strokeWidth="2.25"
      viewBox="0 0 24 24"
      width="22"
      aria-hidden="true"
    >
      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
      <path d="m3.3 7 8.7 5 8.7-5" />
      <path d="M12 22V12" />
    </svg>
  );
}

function TrendIcon() {
  return (
    <svg
      fill="none"
      height="22"
      stroke="currentColor"
      strokeLinecap="square"
      strokeLinejoin="miter"
      shapeRendering="geometricPrecision"
      strokeWidth="2.25"
      viewBox="0 0 24 24"
      width="22"
      aria-hidden="true"
    >
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  );
}

const items: FaqItem[] = [
  {
    question: "What is AI SEO?",
    answer:
      "AI SEO uses artificial intelligence to improve how a business shows up on Google, Google Maps and AI answer engines like ChatGPT and Gemini. It covers on-page SEO, Google Business Profile optimization, reviews and the signals AI tools use to recommend local businesses.",
    idle: "bg-violet-50 text-violet-600 ring-violet-200",
    open: "bg-violet-600 text-white ring-transparent shadow-md",
    icon: (open) => <SparkIcon open={open} />,
  },
  {
    question: "What does AI SEO For Me do?",
    answer:
      "AI SEO For Me is AI SEO software for local service businesses. Growth OS and four AI tools get you found online, reply to leads, book appointments, request reviews and track every job and payment in one dashboard.",
    idle: "bg-amber-50 text-amber-600 ring-amber-200",
    open: "bg-amber-500 text-white ring-transparent shadow-md",
    icon: () => <WorkflowIcon />,
  },
  {
    question: "Does AI SEO replace traditional SEO?",
    answer:
      "No. AI SEO builds on traditional SEO. Strong on-page SEO, a complete Google Business Profile and real reviews are still the foundation that AI search engines read.",
    idle: "bg-indigo-50 text-indigo-600 ring-indigo-200",
    open: "bg-indigo-600 text-white ring-transparent shadow-md",
    icon: (open) => <GradIcon open={open} />,
  },
  {
    question: "Who is Growth OS for?",
    answer:
      "Growth OS is built for home service businesses such as roofers, HVAC companies, plumbers and remodelers that want more booked jobs without hiring more office staff.",
    idle: "bg-sky-50 text-sky-600 ring-sky-200",
    open: "bg-sky-600 text-white ring-transparent shadow-md",
    icon: () => <ChatIcon />,
  },
  {
    question: "Is the AI SEO audit really free?",
    answer:
      "Yes. The AI SEO audit is free, needs no login and gives results in minutes. It scores AI visibility, on-page SEO, performance, local/Google presence and technical security.",
    idle: "bg-orange-50 text-orange-600 ring-orange-200",
    open: "bg-orange-500 text-white ring-transparent shadow-md",
    icon: () => <PackageIcon />,
  },
  {
    question: "How do I get started with AI SEO For Me?",
    answer:
      "Run the free AI SEO audit or book a Growth OS demo. We will walk you through your results and show you what Growth OS would automate for your business.",
    idle: "bg-emerald-50 text-emerald-600 ring-emerald-200",
    open: "bg-emerald-600 text-white ring-transparent shadow-md",
    icon: () => <TrendIcon />,
  },
];

export function Faq() {
  const uid = useId();
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="bg-white pb-24 md:pb-32">
      <div className="frame">
        <div className="mx-auto grid max-w-[1400px] gap-12 md:grid-cols-12">
          <h2
            data-sr="true"
            className="font-display text-[clamp(2.3rem,4.6vw,4.2rem)] font-medium leading-none tracking-[-0.035em] text-navy md:col-span-5"
          >
            AI SEO <span className="text-orange">FAQs</span>
          </h2>
          <div data-sr="true" style={{ "--sr-i": 1 } as CSSProperties} className="md:col-span-7">
            <div>
              {items.map((item, index) => {
                const expanded = open === index;
                const panelId = `${uid}-a-${index}`;
                const buttonId = `${uid}-q-${index}`;
                return (
                  <div key={item.question} className="border-t border-line [contain:layout_style] last:border-b">
                    <h3>
                      <button
                        type="button"
                        id={buttonId}
                        aria-expanded={expanded}
                        aria-controls={panelId}
                        onClick={() => setOpen(expanded ? null : index)}
                        className="group flex w-full items-center gap-4 py-6 text-left text-[1.15rem] font-medium text-ink outline-none focus-visible:ring-2 focus-visible:ring-navy/30 focus-visible:ring-offset-4"
                      >
                        <span
                          aria-hidden="true"
                          className={`grid size-11 shrink-0 place-items-center rounded-[1.225rem] ring-1 ring-inset transition-[background-color,color,transform] duration-200 group-hover:-translate-y-0.5 ${
                            expanded ? item.open : item.idle
                          }`}
                        >
                          {item.icon(expanded)}
                        </span>
                        <span className="flex-1">{item.question}</span>
                        <span
                          aria-hidden="true"
                          className={`grid size-9 shrink-0 place-items-center rounded-full border transition-[transform,background-color,border-color,color] duration-300 ease-[var(--ease-out)] ${
                            expanded ? "rotate-180 border-orange bg-orange text-white" : "border-line text-orange-deep"
                          }`}
                        >
                          <svg
                            fill="none"
                            height="18"
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                            width="18"
                          >
                            <path d="m6 9 6 6 6-6" />
                          </svg>
                        </span>
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] will-change-[grid-template-rows] motion-reduce:transition-none ${
                        expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden" inert={!expanded}>
                        <p
                          className={`max-w-[46rem] pb-6 pl-15 text-[0.98rem] leading-relaxed text-ink-soft transition-opacity duration-300 motion-reduce:transition-none ${
                            expanded ? "opacity-100" : "opacity-0"
                          }`}
                        >
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <Link
              href="/contact"
              className="press group mt-8 inline-flex h-12 items-center gap-2 self-start rounded-full bg-orange px-6 text-[0.98rem] font-medium text-white transition-colors duration-200 hover:bg-orange-deep"
            >
              Contact us
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="currentColor"
                viewBox="0 0 256 256"
                aria-hidden="true"
                className="transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5"
              >
                <path d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z" />
              </svg>
            </Link>
          </div>
        </div>
        <SignalsTrust />
      </div>
    </section>
  );
}
