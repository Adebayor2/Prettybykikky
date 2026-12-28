"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import ThemeToggle from "./Toggle";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 bg-soft px-5 py-2">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <Link href="/" className="shrink-0" aria-label="PrettyBykikky home">
          <Image
            src="/Images/prettybykikky.png"
            alt="PrettyBykikky"
            width={512}
            height={512}
            priority
            className="h-24 w-24 object-contain sm:h-24 sm:w-36"
          />
        </Link>

        <nav
          id="primary-navigation"
          className={`${isMenuOpen ? "flex" : "hidden"} absolute left-0 right-0 top-full flex-col items-stretch gap-5 bg-soft px-5 py-5 shadow-lg md:static md:flex md:flex-row md:items-center md:gap-8 md:bg-transparent md:p-0 md:shadow-none`}
        >
          {navLinks.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              onClick={() => setIsMenuOpen(false)}
              className="hover:text-accent"
            >
              {label}
            </Link>
          ))}
          <Link
            href="/booking"
            onClick={() => setIsMenuOpen(false)}
            className="inline-flex w-fit items-center justify-center rounded-full bg-accent px-5 py-2 font-semibold text-on-accent md:hidden"
          >
            Book appointment
          </Link>
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <ThemeToggle />
          <Link
            href="/booking"
            className="hidden rounded-full bg-accent px-5 py-2 font-semibold text-on-accent md:inline-flex"
          >
            Book appointment
          </Link>
          <button
            type="button"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-controls="primary-navigation"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
            className="inline-flex size-10 items-center justify-center rounded-full border border-accent text-accent md:hidden"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="size-5"
            >
              {isMenuOpen ? (
                <path d="M6 6l12 12M18 6 6 18" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
