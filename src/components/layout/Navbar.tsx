"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";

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
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}

        <a href="#home">
          <div>
            <h1 className="text-lg font-bold text-emerald-700">
              Siddiqa Veterinary Clinic
            </h1>

            <p className="text-xs text-gray-500">
              Led by Dr. Sayeid Ariful Hasan
            </p>
          </div>
        </a>

        {/* Desktop */}

        <ul className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="font-medium text-gray-700 transition hover:text-emerald-700"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}

        {/* Mobile */}

        <button onClick={() => setOpen(!open)} className="lg:hidden">
          {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </nav>

      {/* Mobile Menu */}

      {open && (
        <div className="border-t bg-white lg:hidden">
          <div className="flex flex-col px-6 py-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b py-3 text-gray-700 last:border-none hover:text-emerald-700"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
