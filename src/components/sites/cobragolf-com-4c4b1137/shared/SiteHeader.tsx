import Image from "next/image";
import Link from "next/link";
import { Menu, Search, User, ShoppingBag } from "lucide-react";

const NAV_LINKS = [
  { label: "Clubs", href: "/collections/golf-clubs" },
  { label: "Gear", href: "/collections/gear" },
  { label: "Custom Fitting", href: "/pages/custom-fitting" },
  { label: "Our Brand", href: "/pages/our-brand" },
  { label: "On Tour", href: "/pages/on-tour" },
  { label: "Sale", href: "/collections/sale" },
];

export function SiteHeader() {
  return (
    <div className="sticky top-0 z-50 bg-white">
      <div className="border-b border-black/10 text-[11px] tracking-wide">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-4 py-2 sm:px-6">
          <div className="flex items-center gap-4 font-semibold uppercase">
            <span>Cobra</span>
            <Link href="#" className="hidden text-black/60 sm:inline">
              Puma Golf
            </Link>
            <Link href="#" className="text-black/60 sm:hidden">
              Puma
            </Link>
          </div>
          <p className="absolute left-1/2 hidden -translate-x-1/2 sm:block">
            Free Shipping Over $100
          </p>
          <p className="text-center sm:hidden">Free Shipping Over $100</p>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-4 py-3 sm:px-6">
        <div className="flex items-center gap-4 lg:hidden">
          <button aria-label="Menu" className="cursor-pointer">
            <Menu className="h-5 w-5" strokeWidth={1.5} />
          </button>
          <button aria-label="Search" className="cursor-pointer">
            <Search className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        <Link href="/" className="lg:mr-8">
          <Image
            src="/sites/cobragolf-com-4c4b1137/shared/images/cobra_wordmark.svg"
            alt="Cobra Golf"
            width={90}
            height={22}
            priority
          />
        </Link>

        <nav className="hidden flex-1 items-center justify-center gap-8 text-[15px] lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-foreground/90 transition-colors hover:text-black"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button aria-label="Search" className="hidden cursor-pointer lg:block">
            <Search className="h-5 w-5" strokeWidth={1.5} />
          </button>
          <button aria-label="Account" className="cursor-pointer">
            <User className="h-5 w-5" strokeWidth={1.5} />
          </button>
          <button aria-label="Cart" className="cursor-pointer">
            <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </div>
  );
}
