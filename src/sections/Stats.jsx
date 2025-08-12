import React from "react";

const stats = [
  { num: "1.5L+", label: "Learners" },
  { num: "128%", label: "Avg Hike" },
  { num: "1000+", label: "Hiring Partners" },
];

export default function Stats() {
  return (
    <section className="py-12 bg-cnorange text-white">
      <div className="max-w-6xl mx-auto px-4 flex justify-around">
        {stats.map((s, i) => (
          <div key={i} className="text-center">
            <div className="text-3xl font-bold">{s.num}</div>
            <div className="text-sm">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
