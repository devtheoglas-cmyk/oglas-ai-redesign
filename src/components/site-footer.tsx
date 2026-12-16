import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { OglasBrandmark } from "@/components/oglas-logo";
import { company, navigation, services } from "@/content/site";
import { RegionalCopy } from "@/components/regional-copy";

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/oglas_ai/", icon: "instagram" },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61593560519781", icon: "facebook" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/oglas-ai/", icon: "linkedin" },
  { label: "Twitter", href: "https://x.com/oglas_ai", icon: "twitter" },
] as const;

function SocialIcon({ icon }: { icon: (typeof socialLinks)[number]["icon"] }) {
  if (icon === "instagram") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-[1.8]">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
      </svg>
    );
  }

  if (icon === "facebook") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
        <path d="M13.5 21v-8h2.75l.5-3H13.5V8.15c0-.87.24-1.65 1.7-1.65H17V3.8c-.31-.04-1.38-.14-2.6-.14-2.57 0-4.33 1.57-4.33 4.45V10H7.2v3h2.87v8h3.43Z" />
      </svg>
    );
  }

  if (icon === "linkedin") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
        <path d="M5.1 3.5a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2ZM3.3 9h3.6v11.5H3.3V9Zm5.8 0h3.45v1.57h.05c.48-.9 1.65-1.85 3.4-1.85 3.64 0 4.32 2.4 4.32 5.52v6.26h-3.6v-5.55c0-1.32-.03-3.02-1.84-3.02-1.85 0-2.13 1.44-2.13 2.92v5.65H9.1V9Z" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.657l-5.214-6.817-5.965 6.817H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-mesh-deep overflow-hidden text-white">
      <OglasBrandmark className="pointer-events-none absolute -bottom-48 -left-40 -z-10 h-[34rem] w-[34rem] text-white/[0.05]" />
      <div className="mx-auto grid w-full max-w-[1160px] gap-14 px-4 pb-14 pt-20 lg:grid-cols-[1.35fr_0.8fr_1fr]">
        <div>
          <BrandMark />
          <p className="mt-10 max-w-md text-2xl font-light leading-9 text-white/90">
            <RegionalCopy australia="Custom software and AI solutions partner for Australian businesses building smarter operations.">
              {company.positioning}
            </RegionalCopy>
          </p>
          <a
            href={`mailto:${company.email}`}
            className="group mt-8 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/8 px-5 py-2.5 text-sm text-white transition hover:border-white hover:bg-white/15"
          >
            {company.email}
            <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <div className="mt-8 flex items-center gap-3" aria-label="Oglas AI social profiles">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Oglas AI on ${social.label}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white/80 transition hover:border-white hover:bg-white/15 hover:text-white"
              >
                <SocialIcon icon={social.icon} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/55">
            Pages
          </h2>
          <div className="mt-6 grid gap-3.5">
            {navigation
              .filter((item) => !item.servicesMenu)
              .map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="w-fit text-[15px] text-white/80 transition hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            <Link
              href="/privacy"
              className="w-fit text-[15px] text-white/80 transition hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link
              href="/au"
              className="w-fit text-[15px] text-white/80 transition hover:text-white"
            >
              Australia
            </Link>
          </div>
        </div>

        <div>
          <h2 className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/55">
            Core Services
          </h2>
          <div className="mt-6 grid gap-3.5">
            {services.slice(0, 5).map((service) => (
              <Link
                key={service.slug}
                href={`/${service.slug}`}
                className="w-fit text-[15px] text-white/80 transition hover:text-white"
              >
                {service.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/15 py-6">
        <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-3 px-4 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Oglas AI. All rights reserved.</span>
          <span><RegionalCopy australia="Built for Australian businesses and global operations.">Dubai, UAE. Built for global operations.</RegionalCopy></span>
        </div>
      </div>
    </footer>
  );
}
