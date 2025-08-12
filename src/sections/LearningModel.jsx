import React from "react";

const steps = [
  { title: "Learn", desc: "Curated lessons and recorded lectures." },
  { title: "Practice", desc: "Assignments, projects, and quizzes." },
  { title: "Land Job", desc: "Interview prep & resume support." },
];

export default function LearningModel() {
  return (
    <section id="learn" className="py-16">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-8">How we help you grow</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <div key={i} className="p-6 border rounded-lg">
              <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
              <p className="text-gray-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
