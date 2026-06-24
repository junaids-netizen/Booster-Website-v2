import Image from "next/image";
import Link from "next/link";

const footerLinks = {
  product: [
    { label: "About us", href: "#" },
    { label: "Why Ryze", href: "#why-booster" },
    { label: "How it works", href: "#how-it-works" },
    { label: "FAQs", href: "#faqs" },
  ],
  legal: [
    { label: "Contact us", href: "#" },
    { label: "Terms of Use", href: "#" },
    { label: "Privacy Policy", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer className="relative w-full max-w-[1472px] overflow-hidden rounded-3xl bg-booster-gray px-6 py-20">
      <div className="relative z-10 mx-auto flex max-w-[1040px] flex-col gap-10">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div className="flex flex-col gap-4">
            <Link href="/" className="relative h-[33px] w-[139px]">
              <Image
                src="/images/logo-footer.png"
                alt="Ryze"
                fill
                className="object-contain object-left"
              />
            </Link>
            <p className="text-xs leading-5 text-black/50">
              © 2026. Ryze Private Limited.
            </p>
          </div>

          <div className="flex gap-10 text-sm font-semibold leading-5 text-black">
            <div className="flex flex-col gap-2">
              {footerLinks.product.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="transition-opacity hover:opacity-70"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="flex flex-col gap-2">
              {footerLinks.legal.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="transition-opacity hover:opacity-70"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <p className="max-w-[698px] text-xs leading-5 text-black/50">
          ¹ Ryze is a financial technology company, not a bank. Banking services
          are provided by First National Bank of Lacon, Member FDIC. Ryze Booster
          Card is issued by First National Bank of Lacon pursuant to a license
          from Mastercard International Incorporated, and may be used everywhere
          Mastercard credit cards are accepted.
        </p>
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-10 right-0 h-[226px] w-[384px] opacity-30"
      >
        <Image
          src="/images/footer-decoration.png"
          alt=""
          fill
          className="object-contain"
        />
      </div>
    </footer>
  );
}
