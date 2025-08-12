import React from "react";

export default function Contact() {
  return (
    <section className="py-16 bg-gray-50 pt-24">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
        <form className="space-y-4">
          <input
            className="w-full border rounded px-3 py-2"
            placeholder="Name"
          />
          <input
            className="w-full border rounded px-3 py-2"
            placeholder="Email"
          />
          <textarea
            className="w-full border rounded px-3 py-2"
            rows="5"
            placeholder="Message"
          ></textarea>
          <button className="btn-primary">Send Message</button>
        </form>
      </div>
    </section>
  );
}
