import Image from "next/image";
import Link from "next/link";

const comparisonRows = [
  "Deposit required",
  "Interest fees",
  "Reccurring annual fee",
  "Debt risk",
  "Mandatory credit check",
];

function CheckMark({ className }: { className?: string }) {
  return (
    <div
      className={`flex h-[42px] w-10 items-center justify-center rounded-full ${className ?? ""}`}
    >
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden>
        <path
          d="M8 13l3.5 3.5L18 10"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function XMark() {
  return (
    <div className="flex h-[42px] w-10 items-center justify-center text-black">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M6 6l12 12M18 6L6 18"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function Comparison() {
  return (
    <section
      id="why-booster"
      className="flex w-full max-w-[1092px] flex-col items-center gap-10 px-2"
    >
      <h2 className="text-center text-[36px] font-semibold leading-[1.1] tracking-[-2.7px] sm:text-[49px]">
        <span className="text-black/50">Build credit. </span>
        <span className="text-black">No barriers.</span>
      </h2>

      <div className="hidden w-full items-end justify-center gap-[51px] lg:flex">
        {/* Labels column */}
        <div className="flex w-[284px] shrink-0 flex-col gap-[19px] pb-[120px] pt-[94px]">
          {comparisonRows.map((row) => (
            <p
              key={row}
              className="flex h-[42px] items-center text-2xl font-semibold leading-[26px] text-black"
            >
              {row}
            </p>
          ))}
        </div>

        {/* Booster column */}
        <div className="relative flex w-[357px] shrink-0 flex-col items-center gap-[42px] overflow-hidden rounded-3xl px-[65px] pb-9 pt-[30px]">
          <Image
            src="/images/comparison-bg.png"
            alt=""
            fill
            className="object-cover"
            aria-hidden
          />
          <div className="relative z-10 flex flex-col items-center gap-[42px]">
            <h3 className="text-center text-[49px] font-semibold leading-[1.1] tracking-[-1.12px] text-white">
              Booster
            </h3>
            <div className="flex flex-col gap-[19px]">
              {comparisonRows.map((row) => (
                <CheckMark key={row} className="text-white" />
              ))}
            </div>
            <Link
              href="#get-booster"
              className="inline-flex w-full items-center justify-center rounded-full bg-white px-12 py-3 text-2xl font-semibold tracking-[-0.61px] text-booster-blue-dark transition-opacity hover:opacity-90"
            >
              Get Booster
            </Link>
          </div>
        </div>

        {/* Competitors column */}
        <div className="flex w-[284px] shrink-0 flex-col items-center gap-[42px] pb-[120px] pt-[30px]">
          <h3 className="flex h-16 items-center justify-center text-center text-2xl font-semibold text-black/50">
            Other credit builders
          </h3>
          <div className="flex flex-col gap-[19px]">
            {comparisonRows.map((row) => (
              <XMark key={row} />
            ))}
          </div>
        </div>
      </div>

      {/* Mobile layout */}
      <div className="flex w-full flex-col gap-8 lg:hidden">
        <div className="relative flex flex-col items-center gap-8 overflow-hidden rounded-3xl px-8 pb-9 pt-8">
          <Image
            src="/images/comparison-bg.png"
            alt=""
            fill
            className="object-cover"
            aria-hidden
          />
          <h3 className="relative z-10 text-center text-[40px] font-semibold leading-[1.1] tracking-[-1.12px] text-white">
            Booster
          </h3>
          <ul className="relative z-10 w-full space-y-4">
            {comparisonRows.map((row) => (
              <li
                key={row}
                className="flex items-center justify-between gap-4 rounded-2xl bg-white/10 px-4 py-3 backdrop-blur-sm"
              >
                <span className="text-lg font-semibold text-white">{row}</span>
                <CheckMark className="text-white" />
              </li>
            ))}
          </ul>
          <Link
            href="#get-booster"
            className="relative z-10 inline-flex w-full items-center justify-center rounded-full bg-white px-8 py-3 text-xl font-semibold text-booster-blue-dark"
          >
            Get Booster
          </Link>
        </div>

        <div className="rounded-3xl border border-black/5 bg-booster-gray p-6">
          <h3 className="mb-6 text-center text-xl font-semibold text-black/50">
            Other credit builders
          </h3>
          <ul className="space-y-4">
            {comparisonRows.map((row) => (
              <li
                key={row}
                className="flex items-center justify-between gap-4 border-b border-black/5 pb-4 last:border-0 last:pb-0"
              >
                <span className="text-lg font-semibold text-black">{row}</span>
                <XMark />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="text-center text-sm leading-[31px] tracking-[0.07px] text-black/40">
        Comparison based on common features of other credit-building products.
        Product terms vary by provider.
      </p>
    </section>
  );
}
