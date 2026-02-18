"use client";
import React from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
// import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/travel", label: "Travel" },
  { href: "/photography", label: "Photographs" },
  { href: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [open, setOpen] = React.useState(false);

  const toggleOpen = () => setOpen((prev) => !prev);

  const closeMenu = () => setOpen(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-40">
      <div className="mx-auto max-w-6xl px-4 pt-4">
        <div className="navbar rounded-2xl bg-base-100/60 border border-base-300/60 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.45)]">
          <div className="flex-1">
            <Link
              href="/"
              className="btn btn-ghost px-2 text-lg font-semibold tracking-tight"
            >
              <span className="mr-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-[#cfff04] to-[#00ff88] text-black font-bold shadow-[0_0_18px_rgba(207,255,4,0.8)]">
                RF
              </span>
              <span className="hidden sm:inline">Robert Foley</span>
            </Link>
          </div>
          <div className="flex-none items-center gap-3 hidden md:flex">
            <nav aria-label="Main navigation">
              <ul className="menu menu-horizontal gap-1">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="font-medium text-sm px-3 py-1 rounded-full hover:bg-base-200/60 transition"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            {/* <ThemeToggle /> */}
          </div>

          <div className="flex md:hidden items-center gap-2"> 
            {/* <ThemeToggle /> */}
            <button
              type="button"
              aria-label="Toggle navigation menu"
              onClick={toggleOpen}
              className="btn btn-ghost btn-circle"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="md:hidden mt-2 px-4">
          <div className="rounded-2xl bg-base-100/95 border border-base-300/60 backdrop-blur-xl shadow-xl">
            <nav aria-label="Mobile navigation">
              <ul className="menu p-4 gap-1">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={closeMenu}
                      className="font-medium rounded-full px-3 py-2 hover:bg-base-200/80 transition"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
