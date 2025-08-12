import React from "react";
import { Link, NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-white shadow-sm fixed top-0 left-0 w-full z-50  ">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-12 h-12 bg-cnorange rounded-md flex items-center justify-center text-white font-bold">
            CN
          </div>
          <div>
            <div className="font-bold text-lg">CodingNinjas</div>
            <div className="text-xs text-gray-500">Clone Project</div>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-xl font-semibold ">
          <NavLink
            to="/courses"
            className={({ isActive }) =>
              isActive ? "font-semibold" : "header-link"
            }
          >
            Courses
          </NavLink>
          <NavLink
            to="/pricing"
            className={({ isActive }) =>
              isActive ? "font-semibold" : "header-link"
            }
          >
            Pricing
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? "font-semibold" : "header-link"
            }
          >
            About
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive ? "font-semibold" : "header-link"
            }
          >
            Contact
          </NavLink>
          <button className="ml-4 btn-primary">Enroll</button>
        </nav>

        {/* mobile */}
        <div className="md:hidden">
          <details className="relative">
            <summary className="cursor-pointer">Menu</summary>
            <div className="absolute right-0 mt-2 w-48 bg-white rounded shadow p-3">
              <Link to="/courses" className="block py-1">
                Courses
              </Link>
              <Link to="/pricing" className="block py-1">
                Pricing
              </Link>
              <Link to="/about" className="block py-1">
                About
              </Link>
              <Link to="/contact" className="block py-1">
                Contact
              </Link>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
