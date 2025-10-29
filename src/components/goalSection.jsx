// GoalsSection.jsx
import React from 'react';

const goals = [
  "All",
  "Build a rainy day fund",
  "Save for a near-term expense",
  "Build long-term wealth",
  "Preserve wealth",
  "Buy a home",
  "Save for education",
  "Save for retirement",
  "Buy individual stocks",
  "Start investing"
];


const panels = [
  {
    title: "Cash Account",
    link: "#",
    description:
      "Save, spend, and pay bills while earning 3.75% APY from program banks on all your uninvested cash.",
    details: "Free 24/7 instant withdrawals. No monthly fees.",
  },
  {
    title: "Automated Bond Portfolio",
    link: "#",
    description:
      "Invest in a diversified portfolio of bond ETFs designed to earn a higher yield than a high-yield savings account.",
    details: "Ideal for upcoming expenses and safe growth.",
  },
  {
    title: "Start Investing",
    link: "#",
    description:
      "Put your money to work in expertly designed portfolios personalized to your goals and risk score.",
    details: "Long-term growth with automation and tax savings.",
  },
];

export default function GoalsSection() {
  return (
    <section className="py-20 px-6 lg:px-16 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-[#4840BB] text-center mb-12">
          You choose the goal. We’ll help you start.
        </h2>


<div className="flex flex-wrap justify-center gap-4 mb-12">
          {goals.map((goal, idx) => (
            <button
              key={idx}
              className="px-4 py-2 text-sm font-medium text-[#4840BB] border border-[#4840BB] rounded-full hover:bg-[#f0f0ff] transition"
            >
              {goal}
            </button>
          ))}
        </div>
        {/* 3 Panels in One Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {panels.map((panel, idx) => (
            <div
              key={idx}
              className="bg-[#f9faff] rounded-xl shadow-lg p-8 flex flex-col justify-between hover:shadow-xl transition"
            >
              <a
                href={panel.link}
                className="text-2xl font-bold text-[#4840BB] hover:underline hover:text-[#3a35a5] transition"
              >
                {panel.title}
              </a>
              <p className="mt-4 text-gray-700">{panel.description}</p>
              <p className="mt-2 text-gray-500 text-sm italic">{panel.details}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

