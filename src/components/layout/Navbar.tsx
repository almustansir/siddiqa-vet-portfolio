"use client";

import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Surgical Services", href: "#surgery" },
  { label: "Veterinary Medicine", href: "#medicine" },
  { label: "Training", href: "#training" },
  { label: "Gallery", href: "#gallery" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur-md">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}

        <a href="#home" className="flex flex-col">
          <span className="text-lg font-bold leading-tight text-emerald-700 sm:text-xl">
            Siddiqa Veterinary Clinic
          </span>

          <span className="hidden text-sm text-gray-500 md:block">
            Led by Dr. Sayeid Ariful Hasan
          </span>
        </a>

        {/* Desktop Navigation */}

        <ul className="hidden items-center gap-6 xl:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-sm font-medium text-gray-700 transition hover:text-emerald-700"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}

        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 lg:flex"
        >
          <Phone className="h-4 w-4" />
          Emergency Contact
        </a>

        {/* Mobile Button */}

        <button
          aria-label="Toggle navigation"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-lg p-2 transition hover:bg-gray-100 xl:hidden"
        >
          {mobileOpen ? (
            <X className="h-7 w-7" />
          ) : (
            <Menu className="h-7 w-7" />
          )}
        </button>
      </nav>

      {/* Mobile Menu */}

      <div
        className={`overflow-hidden transition-all duration-300 xl:hidden ${
          mobileOpen ? "max-h-screen border-t" : "max-h-0"
        }`}
      >
        <div className="bg-white px-6 py-4">
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-4 py-3 text-gray-700 transition hover:bg-emerald-50 hover:text-emerald-700"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 font-semibold text-white transition hover:bg-emerald-800"
          >
            <Phone className="h-5 w-5" />
            Emergency Contact
          </a>
        </div>
      </div>
    </header>
  );
}
