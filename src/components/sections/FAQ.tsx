"use client";

import { useState } from "react";

type FAQItem = {
  question: string;
  answer?: string;
};

const faqItems: FAQItem[] = [
  {
    question: "What is Ryze Booster?",
    answer:
      "Ryze Booster is a credit-building card designed to help you use credit responsibly without a security deposit, interest charges, or revolving debt. You can use it for everyday purchases, pay automatically every day, and manage your card in the Ryze app.",
  },
  {
    question: "How does Ryze Booster help build credit?",
    answer:
      "Ryze Booster reports your on-time payments to major credit bureaus, helping you establish a positive payment history. Daily autopay ensures you never miss a payment, which is one of the most important factors in building credit.",
  },
  {
    question: "Will applying for Ryze Booster affect my credit score?",
    answer:
      "No. Applying for Ryze Booster does not involve a hard credit inquiry, so your credit score will not be impacted when you apply.",
  },
  {
    question: "Do I need a security deposit?",
    answer:
      "No security deposit is required. Ryze Booster is designed to help you build credit without tying up your money in a deposit.",
  },
  {
    question: "How does daily auto-pay work?",
    answer:
      "Every day, Ryze automatically pays your balance from your linked bank account. This means you never carry a balance or accrue interest — your purchases are paid off automatically.",
  },
  {
    question: "Can I carry a balance or be charged interest?",
    answer:
      "No. With daily autopay, your balance is paid off every day. There are no interest charges and no revolving debt with Ryze Booster.",
  },
  {
    question: "How is my credit limit calculated?",
    answer:
      "Your credit limit is based on your linked bank account balance and spending patterns. It adjusts over time as you use the card responsibly.",
  },
  {
    question: "Which credit bureau does Ryze Booster report to?",
    answer:
      "Ryze Booster reports to major credit bureaus to help you build your credit profile across the industry.",
  },
  {
    question: "How long does it take to build credit with Ryze Booster?",
    answer:
      "Many users start seeing improvements within a few months of consistent on-time payments. Results vary based on your individual credit history.",
  },
  {
    question: "Who issues the Ryze Booster card?",
    answer:
      "The Ryze Booster Card is issued by First National Bank of Lacon pursuant to a license from Mastercard International Incorporated.",
  },
];

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      className={`shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
    >
      <path
        d="M6 9l6 6 6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faqs"
      className="flex w-full max-w-[722px] flex-col items-center gap-6 rounded-3xl"
    >
      <h2 className="text-center text-[36px] font-semibold leading-[1.1] tracking-[-2.7px] text-[#222326] sm:text-[49px]">
        Questions?
      </h2>

      <div className="w-full max-w-[634px]">
        {faqItems.map((item, index) => {
          const isOpen = openIndex === index;

          return (
            <article
              key={item.question}
              className={`border-b border-booster-border ${index > 0 ? "pt-1" : ""}`}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                className="flex w-full items-center justify-between gap-4 py-6 text-left"
                aria-expanded={isOpen}
              >
                <span className="text-xl text-black">{item.question}</span>
                <span className={isOpen ? "" : "opacity-50"}>
                  <ChevronIcon open={isOpen} />
                </span>
              </button>

              {isOpen && item.answer && (
                <div className="pb-6">
                  <p className="text-base leading-6 text-[#666]">{item.answer}</p>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
