import Link from "next/link";
import { FooterMark } from "@/components/footer-mark";
import { LogoMark } from "@/components/logo";

const seoLinks = [
  { label: "Denver SEO Company", href: "/" },
  { label: "SEO Services Denver", href: "/denver-seo-services" },
  { label: "Local SEO Denver", href: "/denver-local-seo" },
  { label: "Colorado SEO", href: "/colorado-seo" },
  { label: "Local SEO", href: "/local-seo-services" },
  { label: "GBP Optimization", href: "/google-business-profile-optimization-services" },
  { label: "SEO Audit Services", href: "/seo-audit-services" },
  { label: "Shopify SEO Services", href: "/shopify-seo-services" },
  { label: "On-Page SEO Services", href: "/on-page-seo-services" },
  { label: "Off-Page SEO Services", href: "/off-page-seo-services" },
  { label: "AI Search Optimization", href: "/ai-seo-services" },
  { label: "WordPress SEO Services", href: "/wordpress-seo-services" },
  { label: "Technical SEO Services", href: "/technical-seo-services" },
  { label: "E-commerce SEO Services", href: "/ecommerce-seo-services" },
  { label: "Enterprise SEO Services", href: "/enterprise-seo-services" },
  { label: "White Label SEO Services", href: "/white-label-seo-services" },
  { label: "Answer Engine Optimization", href: "/answer-engine-optimization-services" },
  { label: "International SEO Services", href: "/international-seo-services" },
  { label: "Technical SEO Audit Services", href: "/technical-seo-audit-services" },
  { label: "Generative Engine Optimization", href: "/generative-engine-optimization-services" },
] as const;

const itLinks = [
  { label: "AI Integration", href: "/ai-integration-services" },
  { label: "API Development", href: "/api-development-services" },
  { label: "AWS Development", href: "/aws-development-services" },
  { label: "Cloud Development", href: "/cloud-development-services" },
  { label: "React Development", href: "/react-development-services" },
  { label: "Node.js Development", href: "/nodejs-development-services" },
  { label: "Next.js Development", href: "/nextjs-development-services" },
  { label: "Shopify Development", href: "/shopify-development-services" },
  { label: "Database Development", href: "/database-development-services" },
  { label: "WordPress Development", href: "/wordpress-development-services" },
  { label: "Full-Stack Development", href: "/full-stack-development-services" },
  { label: "E-Commerce Development", href: "/ecommerce-development-services" },
  { label: "Web Application Development", href: "/web-application-development-services" },
] as const;

const companyLinks = [
  { label: "About", href: "/about" },
  { label: "GrowthOS", href: "/growthos" },
  { label: "Blog", href: "/blog" },
  { label: "Case studies", href: "/portfolio" },
  { label: "Contact", href: "/contact" },
  { label: "Manage subscription", href: "/account" },
] as const;

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "Refund Policy", href: "/refund-policy" },
] as const;

const quickLinks = [
  { label: "Growth OS", href: "/growthos" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
] as const;

const linkClass = "link-line text-[0.86rem] text-white/70 transition-colors duration-150 hover:text-white";

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className={linkClass}>
      {label}
    </Link>
  );
}

function ColumnLinks({ items }: { items: readonly { label: string; href: string }[] }) {
  return (
    <ul className="mt-3 columns-2 gap-x-8">
      {items.map((item) => (
        <li key={item.href} className="break-inside-avoid py-[0.3rem] leading-snug">
          <FooterLink href={item.href} label={item.label} />
        </li>
      ))}
    </ul>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative mt-3 overflow-hidden bg-[radial-gradient(ellipse_at_50%_70%,#1b1670_0%,#0b0838_45%,#05041a_100%)] pt-20 text-white">
      <div className="frame relative z-10">
        <div data-sr="stagger" className="mx-auto grid max-w-[1400px] gap-12 md:grid-cols-12">
          <div className="md:col-span-4 lg:col-span-3">
            <span className="inline-flex items-center gap-3">
              <LogoMark className="h-[1.35em] w-auto shrink-0" tone="light" />
              <span className="whitespace-nowrap text-[0.95rem] font-semibold tracking-[-0.02em]">AI SEO For Me</span>
            </span>
            <p className="mt-5 max-w-[24rem] text-white/65">AI SEO For Me – AI SEO software for local service businesses.</p>
            <address className="mt-6 grid gap-1.5 not-italic text-[0.95rem] text-white/75">
              <span className="text-white/90">AI SEO For Me</span>
              <a
                href="https://www.google.com/maps/search/?api=1&query=1500+N+Grant+St+Ste+36465+Denver+CO+80203"
                target="_blank"
                rel="noopener noreferrer"
                className="link-line w-fit"
              >
                1500 N Grant St, Ste 36465, Denver, CO 80203
              </a>
              <span className="text-white/55">Serving Denver, Colorado & nationwide USA</span>
              <a href="tel:+18182782822" className="link-line mt-2 w-fit text-white/90">
                +1 (818) 278-2822
              </a>
              <a href="mailto:support@aiseoforme.com" className="link-line w-fit break-all text-white/90">
                support@aiseoforme.com
              </a>
            </address>
            <div className="relative -mx-6 mt-6 h-[220px] [mask-image:radial-gradient(closest-side,#000_65%,transparent)] lg:h-[240px]">
              <FooterMark className="absolute inset-0" />
            </div>
          </div>
          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-10 gap-y-12 sm:grid-cols-[minmax(0,2.7fr)_minmax(0,1fr)_minmax(0,1fr)] md:col-span-8 md:col-start-5 lg:col-span-9 lg:col-start-4"
          >
            <div className="col-span-2 sm:col-span-1">
              <p className="text-[0.82rem] text-white/45">What we do</p>
              <Link
                href="/ai-optimization-services"
                className="mt-4 inline-flex items-center gap-2 text-[0.86rem] font-medium text-ember transition-colors duration-150 hover:text-white"
              >
                <span className="size-1.5 rounded-full bg-orange" aria-hidden="true" />
                AI Visibility Checker
              </Link>
              <ColumnLinks items={seoLinks} />
              <p className="mt-10 text-[0.82rem] text-white/45">IT & Development</p>
              <Link
                href="/it-development-services"
                className="mt-4 inline-flex items-center gap-2 text-[0.86rem] font-medium text-ember transition-colors duration-150 hover:text-white"
              >
                <span className="size-1.5 rounded-full bg-orange" aria-hidden="true" />
                All IT & Development services
              </Link>
              <ColumnLinks items={itLinks} />
            </div>
            <div>
              <p className="text-[0.82rem] text-white/45">Company</p>
              <ul className="mt-4 space-y-2">
                {companyLinks.map((item) => (
                  <li key={item.href}>
                    <FooterLink href={item.href} label={item.label} />
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[0.82rem] text-white/45">Legal</p>
              <ul className="mt-4 space-y-2">
                {legalLinks.map((item) => (
                  <li key={item.href}>
                    <FooterLink href={item.href} label={item.label} />
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>
      </div>
      <div className="frame relative z-10 border-t border-white/10 py-6">
        <nav aria-label="Quick links" className="mx-auto mb-5 flex max-w-[1400px] flex-wrap gap-x-6 gap-y-2">
          {quickLinks.map((item) => (
            <FooterLink key={item.href} href={item.href} label={item.label} />
          ))}
        </nav>
        <div className="mx-auto flex max-w-[1400px] flex-col gap-3 text-[0.85rem] text-white/45 md:flex-row md:items-center md:justify-between">
          <span>© 2026 AI SEO For Me. All rights reserved.</span>
          <span>AI SEO For Me – AI SEO software for local service businesses.</span>
        </div>
        <p className="mx-auto mt-4 max-w-[1400px] text-center text-[0.85rem] text-white/45">
          Powered by{" "}
          <a
            href="https://rizingmetrics.com"
            target="_blank"
            rel="noopener"
            className="font-medium text-white/80 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-white focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Rizing Metrics
          </a>
        </p>
      </div>
    </footer>
  );
}
