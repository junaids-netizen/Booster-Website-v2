import Image from "next/image";
import Link from "next/link";

export function FinalCTA() {
  return (
    <section className="w-full max-w-[1472px]">
      <div className="flex flex-col items-center justify-center gap-10 rounded-3xl bg-booster-gray px-6 py-20 lg:flex-row lg:gap-10 lg:py-[80px]">
        <div className="flex max-w-[520px] flex-col gap-10">
          <h2 className="text-[40px] font-semibold leading-[1.1] tracking-[-2.7px] text-black sm:text-[52px] lg:text-[64px]">
            Start building credit
            <br />
            in just 60s
          </h2>

          <Link
            href="#get-booster"
            className="inline-flex w-fit items-center justify-center rounded-full bg-booster-blue-cta px-12 py-3 text-2xl font-semibold tracking-[-0.61px] text-white transition-opacity hover:opacity-90"
          >
            Get Booster in 60s
          </Link>
        </div>

        <div className="relative h-[320px] w-full max-w-[430px] overflow-hidden sm:h-[494px]">
          <Image
            src="/images/cta-card-hand.png"
            alt="Hand holding Ryze Booster card"
            fill
            className="object-contain object-center"
          />
        </div>
      </div>
    </section>
  );
}
