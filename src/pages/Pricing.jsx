import React from "react";

const plans = [
  {
    name: "Starter",
    price: "₹ 4,999",
    perks: ["Access to 10 courses", "Community support"],
  },
  {
    name: "Pro",
    price: "₹ 12,999",
    perks: ["All courses", "Mentorship", "Projects"],
  },
  {
    name: "Elite",
    price: "₹ 24,999",
    perks: ["1:1 Mentorship", "Job assistance"],
  },
];

export default function Pricing() {
  return (
    <section className="py-16 pt-24">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-6">Pricing</h1>
        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((p, i) => (
            <div key={i} className="card">
              <h3 className="text-xl font-semibold">{p.name}</h3>
              <div className="text-2xl font-bold my-4">{p.price}</div>
              <ul className="text-sm space-y-1 mb-4">
                {p.perks.map((perk, idx) => (
                  <li key={idx}>• {perk}</li>
                ))}
              </ul>
              <button className="btn-primary">Choose</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
