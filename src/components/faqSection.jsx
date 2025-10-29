import React, { useState } from "react";
import { IoChevronDownOutline } from "react-icons/io5";

const faqs = [
  {
    question: "What happens after my boosted rate ends?",
    answer:
      "Once the promotional rate period ends, your cash account will roll into the standard rate. You’ll always be notified ahead of time and can compare current rates in your dashboard."
  },
  {
    question: "What kind of fees do you charge? Is there a minimum to know about?",
    answer:
      "Wealthfront charges 0.25% annual advisory fee on invested assets. Cash accounts currently have no fees and start at $1."
  },
  {
    question: "How is automated investing at Wealthfront different?",
    answer:
      "Our portfolios are optimized for tax-savings and personalized based on your risk level – all handled automatically."
  },
  {
    question: "What is Tax-Loss Harvesting?",
    answer:
      "Selling assets at a loss to offset gains elsewhere — we automate this for eligible accounts to help reduce taxes."
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-20 px-6 lg:px-16 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">

        {/* LEFT SIDE INFO */}
        <div className="flex flex-col justify-start">
          <h1 className="text-5xl font-bold text-[#4840BB] mb-4">
            Questions? 5 things to know in 5 minutes or less.
          </h1>
          <p className="text-sm text-gray-600">
            To learn more about Wealthfront, read our <a href="#">whitepapers</a>  or visit the <a href="#">help center</a>.
          </p>
        </div>

        {/* RIGHT SIDE FAQs */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="border border-gray-200 rounded-xl p-6 cursor-pointer shadow-sm hover:shadow-md transition"
              onClick={() => toggleFAQ(idx)}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium text-[#4840BB]">
                  {faq.question}
                </h3>
                <IoChevronDownOutline
                  className={`text-[#4840BB] w-6 h-6 transform transition-transform duration-300 ${
                    openIndex === idx ? "rotate-180" : ""
                  }`}
                />
              </div>

              {/* ANSWER SECTION */}
              {openIndex === idx && (
                <p className="mt-4 text-gray-700 leading-relaxed">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
