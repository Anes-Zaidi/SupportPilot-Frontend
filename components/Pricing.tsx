"use client";
import Link from "next/link";

const plans = [
  {
    name: "Free",
    price: "$0",
    features: [
      "1 Channel",
      "Basic Inbox",
      "Community Support",
    ],
    cta: "Get Started",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$29",
    features: [
      "Unlimited Channels",
      "Order Automation",
      "Google Sheets Sync",
      "Priority Support",
    ],
    cta: "Start Free Trial",
    highlight: true,
  },
];

export default function Pricing() {
  return (
    <section className="w-full py-16 bg-gray-50" id="pricing">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Pricing</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`rounded-xl p-8 shadow flex flex-col items-center text-center border-2 ${
                plan.highlight
                  ? "border-blue-600 bg-white scale-105 z-10"
                  : "border-gray-200 bg-gray-50"
              } transition`}
            >
              <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
              <div className="text-4xl font-bold text-blue-600 mb-4">{plan.price}<span className="text-lg text-gray-500 font-normal">/mo</span></div>
              <ul className="mb-6 space-y-2">
                {plan.features.map((f) => (
                  <li key={f} className="text-gray-700">{f}</li>
                ))}
              </ul>
              <Link
                href="/signup"
                className={`px-6 py-2 rounded-md font-semibold transition ${
                  plan.highlight
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "bg-white border border-blue-600 text-blue-600 hover:bg-blue-50"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
} 