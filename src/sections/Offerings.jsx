import React from "react";

const cards = [
  {
    title: "Job Bootcamp",
    desc: "Career-track programs with mock interviews & placements.",
  },
  {
    title: "Certificate Courses",
    desc: "Short-term certificates by industry experts.",
  },
  { title: "Live Mentorship", desc: "1:1 mentorship & doubt support." },
];

export default function Offerings() {
  return (
    <section className="py-16 bg-gray-50 ">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Our Offerings</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {cards.map((c, i) => (
            <div key={i} className="card hover:shadow-lg transition">
              <div className="h-40 bg-gradient-to-br from-gray-200 to-gray-100 rounded-md mb-4 flex items-center justify-center">
                <span className="text-xl font-semibold">{c.title}</span>
              </div>
              <p className="text-gray-600">{c.desc}</p>
              <div className="mt-4">
                <button className="btn-primary">View</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
