import React from "react";
import Offerings from "../sections/Offerings";
import Stats from "../sections/Stats";
import LearningModel from "../sections/LearningModel";
import Mentors from "../sections/Mentors";

export default function Home() {
  return (
    <div>
      <section className="bg-gradient-to-r from-cnorange to-yellow-400 text-white pt-20 ">
        <div className="max-w-6xl mx-auto px-4 py-20 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
              Become a tech pro —{" "}
              <span className="text-black">join CodingNinjas</span>
            </h1>
            <p className="mt-4 text-lg max-w-xl">
              Structured courses, hands-on projects, and 1:1 mentorship to help
              you land great jobs.
            </p>
            <div className="mt-6 flex gap-3">
              <button className="btn-primary">Explore Courses</button>
              <a href="#learn" className="underline font-medium">
                How it works
              </a>
            </div>
            <div className="mt-6 flex gap-6">
              <div>
                <div className="text-2xl font-bold">1.5L+</div>
                <div className="text-sm">Learners</div>
              </div>
              <div>
                <div className="text-2xl font-bold">1000+</div>
                <div className="text-sm">Hiring Partners</div>
              </div>
            </div>
          </div>

          <div>
            <div className="bg-white text-black rounded-lg shadow-lg p-6">
              <h3 className="font-semibold text-lg">Find your course</h3>
              <form className="mt-4 space-y-3">
                <select className="w-full border rounded px-3 py-2">
                  <option>Choose experience</option>
                  <option>Fresher</option>
                  <option>Working professional</option>
                </select>
                <input
                  className="w-full border rounded px-3 py-2"
                  placeholder="Full name"
                />
                <input
                  className="w-full border rounded px-3 py-2"
                  placeholder="Email"
                />
                <input
                  className="w-full border rounded px-3 py-2"
                  placeholder="Phone"
                />
                <button className="w-full btn-primary">Get Started</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Offerings />
      <Stats />
      <LearningModel />
      <Mentors />
    </div>
  );
}
