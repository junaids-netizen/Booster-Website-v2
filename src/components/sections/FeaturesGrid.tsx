import Image from "next/image";

const features = [
  {
    title: "Apply",
    description: "Link your bank account to get Ryze card in 60s",
    image: "/images/feature-apply.png",
    imageClass: "object-contain object-center scale-110",
  },
  {
    title: "Spend & autopay",
    description:
      "Use for everyday purchases & pay dues with zero effort autopay",
    image: "/images/feature-spend.png",
    imageClass: "object-contain object-center",
  },
  {
    title: "Boost score to 750+",
    description: "Watch your credit grow",
    image: "/images/feature-credit-score.png",
    imageClass: "object-cover object-top",
  },
];

export function FeaturesGrid() {
  return (
    <section
      id="how-it-works"
      className="relative flex w-full max-w-[1412px] flex-col items-center gap-12 overflow-hidden rounded-3xl py-4"
    >
      <h2 className="max-w-[1008px] px-4 text-center text-[36px] font-semibold leading-[1.1] tracking-[-2.7px] text-black sm:text-[49px]">
        Build credit. Simply.
      </h2>

      <div className="grid w-full grid-cols-1 gap-10 md:grid-cols-2 xl:grid-cols-3">
        {features.map((feature) => (
          <article
            key={feature.title}
            className="flex min-w-0 flex-col overflow-hidden rounded-3xl bg-white pb-[34px]"
          >
            <div className="relative h-[280px] overflow-hidden rounded-t-[22px] bg-booster-gray sm:h-[363px]">
              <Image
                src={feature.image}
                alt={feature.title}
                fill
                className={feature.imageClass}
              />
            </div>

            <div className="flex flex-col gap-4 px-6 pt-6">
              <h3 className="text-[32px] font-semibold leading-none tracking-[-0.73px] text-booster-text sm:text-[42px]">
                {feature.title}
              </h3>
              <p className="max-w-[377px] text-xl leading-[31px] text-booster-text-muted sm:text-2xl">
                {feature.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
