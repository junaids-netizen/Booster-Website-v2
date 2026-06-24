import Image from "next/image";
import Link from "next/link";
import { Navigation } from "./Navigation";

const benefits = [
  "No interest or annual fees",
  "No deposits",
  "No hard credit inquiry",
];

function CheckIcon() {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 26 26"
      fill="none"
      aria-hidden
      className="shrink-0"
    >
      <circle cx="13" cy="13" r="12" stroke="white" strokeWidth="1.5" />
      <path
        d="M8 13l3.5 3.5L18 10"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Hero() {
  return (
    <section
      id="get-booster"
      className="relative flex w-full max-w-[1472px] flex-col items-center justify-center overflow-hidden rounded-[20px]"
    >
      <div className="relative flex min-h-[686px] w-full flex-col items-center justify-center gap-10 overflow-hidden rounded-[20px] px-6 py-24 lg:flex-row lg:gap-[88px] lg:px-12">
        {/* Background */}
        <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[20px]">
          <Image
            src="/images/hero-gradient.png"
            alt=""
            fill
            className="rounded-[20px] object-cover object-bottom"
            priority
          />
          <div className="absolute inset-0 rounded-[20px] bg-booster-green" />
        </div>

        {/* Decorative blur */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-[329px] left-1/2 h-[918px] w-[1604px] -translate-x-[calc(50%+225px)] opacity-60"
        >
          <div className="-scale-y-100 -rotate-[175deg]">
            <div className="h-[783px] w-[1540px] bg-gradient-to-br from-white/20 to-transparent blur-3xl" />
          </div>
        </div>

        {/* Navigation */}
        <div className="absolute inset-x-0 top-[25px] z-20 flex justify-center px-2.5">
          <Navigation />
        </div>

        {/* Hero text */}
        <div className="relative z-10 mt-16 flex w-full max-w-[585px] flex-col gap-6 lg:mt-0">
          <h1 className="text-[40px] font-semibold leading-[1.1] tracking-[-2.7px] text-white sm:text-[52px] lg:text-[64px]">
            Climb towards a
            <br />
            750+ credit score
          </h1>

          <ul className="flex flex-col gap-2.5">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-center gap-2">
                <CheckIcon />
                <span className="text-xl font-semibold text-white sm:text-2xl">
                  {benefit}
                </span>
              </li>
            ))}
          </ul>

          <Link
            href="#get-booster"
            className="inline-flex w-fit items-center justify-center rounded-full bg-white px-12 py-3 text-2xl font-semibold tracking-[-0.61px] text-booster-blue transition-opacity hover:opacity-90"
          >
            Get Booster in 60s
          </Link>
        </div>

        {/* Physical card */}
        <div className="relative z-10 shrink-0">
          <div className="relative h-[220px] w-[400px] overflow-hidden rounded-[17px] border border-white/40 shadow-[0px_4px_154px_rgba(255,255,255,0.54)] sm:h-[285px] sm:w-[507px]">
            <Image
              src="/images/hero-card.png"
              alt="Ryze Booster credit card"
              fill
              className="object-cover object-center"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
