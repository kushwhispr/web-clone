import Link from "next/link";
import { ChevronDown } from "lucide-react";

function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.51 1.49-3.9 3.77-3.9 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.91h-2.34V22c4.78-.76 8.44-4.92 8.44-9.94Z" />
    </svg>
  );
}

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function YoutubeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M23 12s0-3.6-.46-5.3a2.9 2.9 0 0 0-2-2C18.9 4.2 12 4.2 12 4.2s-6.9 0-8.54.5a2.9 2.9 0 0 0-2 2C1 8.4 1 12 1 12s0 3.6.46 5.3a2.9 2.9 0 0 0 2 2c1.64.5 8.54.5 8.54.5s6.9 0 8.54-.5a2.9 2.9 0 0 0 2-2C23 15.6 23 12 23 12ZM9.75 15.5v-7l6 3.5-6 3.5Z" />
    </svg>
  );
}

function XIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.9 2H22l-7.6 8.7L23.3 22h-7l-5.5-7.2L4.5 22H1.4l8.1-9.3L1 2h7.2l5 6.6L18.9 2Zm-1.2 18h1.7L6.4 3.9H4.6L17.7 20Z" />
    </svg>
  );
}

const COLUMNS = [
  {
    heading: "Support",
    links: [
      "Contact Us",
      "Track Your Order",
      "Returns",
      "Trade-In",
      "Help Center",
      "Warranty & Repairs",
    ],
  },
  {
    heading: "Tools",
    links: [
      "Find a Fitter",
      "Adjustability Guide",
      "Product Registration",
      "Golf Team Program",
      "Driver Selector Tool",
      "Irons Selector Tool",
      "3DP Irons Combo Set Guide",
      "KING Irons Combo Set Guide",
      "Arccos Offer",
      "Custom Parts Catalog",
    ],
  },
  {
    heading: "About",
    links: ["GO CHASE MORE", "History", "Careers"],
  },
  {
    heading: "Legal",
    links: [
      "Terms & Conditions",
      "Privacy Policy",
      "Do not sell or share my personal information",
      "Supply Chains",
      "Alabama Sales Tax",
      "Cookie Settings",
    ],
  },
];

function FooterColumn({ heading, links }: { heading: string; links: string[] }) {
  return (
    <div>
      <h3 className="mb-4 text-[13px] font-bold tracking-wide text-white uppercase">
        {heading}
      </h3>
      <ul className="space-y-2.5">
        {links.map((label) => (
          <li key={label}>
            <Link
              href="#"
              className="text-[14px] leading-snug text-white/85 transition-colors hover:text-white"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FooterAccordionColumn({
  heading,
  links,
}: {
  heading: string;
  links: string[];
}) {
  return (
    <details className="group border-b border-white/15 py-4">
      <summary className="flex cursor-pointer list-none items-center justify-between text-[13px] font-bold tracking-wide text-white uppercase">
        {heading}
        <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
      </summary>
      <ul className="mt-4 space-y-2.5">
        {links.map((label) => (
          <li key={label}>
            <Link href="#" className="text-[14px] text-white/85">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto hidden max-w-[1600px] grid-cols-4 gap-8 px-6 py-14 lg:grid xl:grid-cols-5">
        {COLUMNS.map((col) => (
          <FooterColumn key={col.heading} {...col} />
        ))}
        <FooterSignup />
      </div>

      <div className="mx-auto max-w-[1600px] px-4 py-2 lg:hidden">
        {COLUMNS.map((col) => (
          <FooterAccordionColumn key={col.heading} {...col} />
        ))}
        <div className="py-6">
          <FooterSignup />
        </div>
      </div>

      <div className="mx-auto max-w-[1600px] border-t border-white/15 px-4 py-6 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-[13px] text-white/70">© 2026 COBRA Golf</p>
          <div className="flex items-center gap-4">
            <FacebookIcon className="h-4 w-4" />
            <InstagramIcon className="h-4 w-4" />
            <YoutubeIcon className="h-4 w-4" />
            <XIcon className="h-4 w-4" />
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterSignup() {
  return (
    <div className="xl:col-span-1">
      <h3 className="mb-4 text-[13px] font-bold tracking-wide text-white uppercase">
        Join Our List
      </h3>
      <form className="mb-6 flex">
        <input
          type="email"
          placeholder="Email address"
          className="w-full border border-white/30 bg-transparent px-3 py-2.5 text-[14px] text-white placeholder:text-white/50 focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Subscribe"
          className="w-12 shrink-0 border border-l-0 border-white/30 bg-white/10 text-lg"
        >
          +
        </button>
      </form>
      <button className="flex w-full items-center justify-between border border-white/30 px-3 py-2.5 text-left text-[14px]">
        Change Region
        <ChevronDown className="h-4 w-4" />
      </button>
    </div>
  );
}
