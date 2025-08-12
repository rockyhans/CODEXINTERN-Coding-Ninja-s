import React from "react";

const mentors = [
  { name: "Aman Sharma", topic: "DSA" },
  { name: "Priya Verma", topic: "Web Dev" },
  { name: "Rohit Jain", topic: "ML" },
];

export default function Mentors() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-8">Our Mentors</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {mentors.map((m, i) => (
            <div key={i} className="card">
              <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4"></div>
              <h3 className="font-semibold">{m.name}</h3>
              <p className="text-sm text-gray-600">{m.topic}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
