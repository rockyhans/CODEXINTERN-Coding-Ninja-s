import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-3 gap-6">
        <div>
          <h4 className="text-white font-semibold mb-2">CodingNinjas Clone</h4>
          <p className="text-sm">
            A practice project built with React + Tailwind.
          </p>
        </div>
        <div>
          <h5 className="font-semibold mb-2">Explore</h5>
          <ul className="text-sm space-y-1">
            <li>Courses</li>
            <li>Pricing</li>
            <li>About</li>
          </ul>
        </div>
        <div>
          <h5 className="font-semibold mb-2">Contact</h5>
          <p className="text-sm">email: hello@example.com</p>
        </div>
      </div>
      <div className="border-t border-gray-800 text-center py-4 text-sm">
        &copy; {new Date().getFullYear()} CodingNinjas Clone. All rights
        reserved.
      </div>
    </footer>
  );
}
