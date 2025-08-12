import React from "react";

const sample = [
  { title: "Full Stack Web Dev", level: "Beginner", price: "₹ 12,999" },
  {
    title: "Data Structures & Algorithms",
    level: "Intermediate",
    price: "₹ 9,999",
  },
  { title: "Machine Learning", level: "Advanced", price: "₹ 14,999" },
];

export default function Courses() {
  return (
    <section className="py-16 pt-24">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-6">Courses</h1>
        <div className="grid md:grid-cols-3 gap-6">
          {sample.map((c, i) => (
            <div key={i} className="card">
              <h3 className="font-semibold text-lg">{c.title}</h3>
              <p className="text-sm text-gray-600">{c.level}</p>
              <div className="mt-4 flex items-center justify-between">
                <div className="text-lg font-bold">{c.price}</div>
                <button className="btn-primary">Enroll</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
