import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Why Booster", href: "#why-booster" },
  { label: "FAQs", href: "#faqs" },
];

export function Navigation() {
  return (
    <nav className="sticky top-0 z-50 w-full max-w-[1220px] rounded-[78px] bg-white/23 px-1 py-1 backdrop-blur-sm">
      <div className="flex items-center justify-between rounded-[32px] py-2 pl-8 pr-2">
        <Link href="/" className="relative h-[25px] w-[105px] shrink-0">
          <Image
            src="/images/logo-nav.png"
            alt="Ryze"
            fill
            className="object-contain object-left"
            priority
          />
        </Link>

        <div className="flex items-center gap-10">
          <div className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-base font-medium tracking-[-0.31px] text-white transition-opacity hover:opacity-80"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <Link
            href="#get-booster"
            className="relative overflow-hidden rounded-full bg-booster-blue-nav px-4 py-2 text-base font-medium tracking-[-0.31px] text-white transition-opacity hover:opacity-90"
          >
            Get Booster
          </Link>
        </div>
      </div>
    </nav>
  );
}
