import Link from "next/link";
import type { CSSProperties } from "react";

const plans = [
  {
    id: "starter",
    name: "Starter Growth",
    blurb: "For businesses that need to get found locally.",
    price: "$257",
    popular: false,
    checkout: "/checkout?plan=starter",
    trial: "/checkout?plan=starter&trial=1",
    includes: null,
    features: [
      "GrowthOS dashboard & Growth Score",
      "AI-driven Google Business Profile",
      "Google Business Profile optimization + monthly posts",
      "Review requests",
      "Basic citation cleanup",
      "3 premium audit reports a month",
      "Monthly strategy update",
    ],
  },
  {
    id: "pro",
    name: "Growth Pro",
    blurb: "For businesses ready to rank and win more of the market.",
    price: "$425",
    popular: true,
    checkout: "/checkout?plan=pro",
    trial: "/checkout?plan=pro&trial=1",
    includes: "Everything in Starter Growth, plus:",
    features: [
      "Full on-page & technical SEO",
      "AI-driven Google Business Profile",
      "Review requests",
      "Social media management",
      "AI search visibility (GEO/AEO) work",
      "Keyword & competitor tracking",
      "Multi-location SEO",
      "10 premium audit reports a month",
      "Conversion rate improvements",
    ],
  },
  {
    id: "elite",
    name: "Growth Elite",
    blurb: "For businesses that want the full growth engine on autopilot.",
    price: null,
    popular: false,
    checkout: "/contact",
    trial: null,
    includes: "Everything in Growth Pro, plus:",
    features: [
      "AI-driven Google Business Profile",
      "Review requests",
      "AI Voice Agent & AI Conversion Agent",
      "CRM automation & lead pipelines",
      "Call tracking",
      "New landing pages + unlimited SEO improvements",
      "Monthly strategy meeting with your account manager",
    ],
  },
] as const;

function CardIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true">
      <path d="M224,44H32A20,20,0,0,0,12,64V192a20,20,0,0,0,20,20H224a20,20,0,0,0,20-20V64A20,20,0,0,0,224,44Zm-4,24V88H36V68ZM36,188V112H220v76Zm172-24a12,12,0,0,1-12,12H164a12,12,0,0,1,0-24h32A12,12,0,0,1,208,164Zm-68,0a12,12,0,0,1-12,12H116a12,12,0,0,1,0-24h12A12,12,0,0,1,140,164Z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256" className="mt-1 shrink-0 text-orange-deep" aria-hidden="true">
      <path d="M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true">
      <path d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z" />
    </svg>
  );
}

export function Pricing() {
  return (
    <section id="pricing" className="bg-white pt-10 pb-14 md:pt-12 md:pb-20">
      <div className="frame">
        <div className="mx-auto max-w-[1400px]">
          <h2
            data-sr="true"
            className="max-w-[22ch] font-display text-[clamp(2.3rem,4.6vw,4.2rem)] font-medium leading-none tracking-[-0.035em] text-navy [text-wrap:balance]"
          >
            Simple plans. GrowthOS included in every <span className="text-orange">one.</span>
          </h2>
          <p
            data-sr="true"
            style={{ "--sr-i": 1 } as CSSProperties}
            className="mt-5 max-w-[40rem] text-[1.05rem] leading-relaxed text-ink-soft"
          >
            Pick a package and pay securely with Stripe, or start a free 7 day trial. Month to month. No setup fees. Cancel anytime.
          </p>
          <div data-sr="stagger" className="mt-14 grid gap-6 lg:grid-cols-3">
            {plans.map((plan) => (
              <article
                key={plan.id}
                className={`relative flex flex-col rounded-[1.925rem] border p-7 md:p-8 ${
                  plan.popular
                    ? "border-navy/40 bg-lilac/30 shadow-[0_30px_60px_-40px_rgba(11,7,110,0.45)]"
                    : "border-line bg-white"
                }`}
              >
                {plan.popular ? (
                  <span className="absolute -top-3 left-7 rounded-full bg-orange px-3 py-1 text-[0.75rem] font-medium whitespace-nowrap text-white md:left-8">
                    Most popular
                  </span>
                ) : null}
                <h3 className="font-display text-[1.6rem] font-medium leading-none tracking-[-0.035em] text-ink">{plan.name}</h3>
                <p className="mt-2 text-[0.95rem] text-ink-soft">{plan.blurb}</p>
                {plan.price ? (
                  <p className="mt-6 flex items-baseline gap-1">
                    <span className="tabular font-display text-[2.8rem] font-medium leading-none tracking-[-0.035em] text-ink">{plan.price}</span>
                    <span className="text-ink-soft">/month</span>
                  </p>
                ) : null}
                {plan.price ? (
                  <>
                    <Link
                      href={plan.checkout}
                      className={`press mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-[1.225rem] text-[0.98rem] font-medium text-white transition-colors duration-200 ${
                        plan.popular ? "bg-orange hover:bg-orange-deep" : "bg-ink hover:bg-navy"
                      }`}
                    >
                      <CardIcon />
                      Pay with Stripe
                      <span className="sr-only"> for {plan.name}</span>
                    </Link>
                    <Link
                      href={plan.trial!}
                      className="press mt-3 inline-flex h-11 items-center justify-center rounded-[1.225rem] border border-line text-[0.95rem] font-medium text-ink transition-colors duration-200 hover:border-navy/40 hover:text-navy"
                    >
                      Get a free 7 day trial
                      <span className="sr-only"> of {plan.name}</span>
                    </Link>
                  </>
                ) : (
                  <>
                    <Link
                      href={plan.checkout}
                      className="press mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-[1.225rem] bg-ink text-[0.98rem] font-medium text-white transition-colors duration-200 hover:bg-navy"
                    >
                      Contact us
                      <ArrowRight />
                      <span className="sr-only"> about {plan.name}</span>
                    </Link>
                    <div aria-hidden="true" className="mt-3 hidden h-11 lg:block" />
                  </>
                )}
                {plan.includes ? <p className="mt-7 text-[0.9rem] font-medium text-ink">{plan.includes}</p> : null}
                <ul className={`grid gap-2.5 ${plan.includes ? "mt-3" : "mt-7"}`}>
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-2.5 text-[0.95rem] text-ink-soft">
                      <CheckIcon />
                      {feature}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
