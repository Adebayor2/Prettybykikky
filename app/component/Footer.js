import Link from "next/link";
import Image from "next/image";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "TikTok", href: "https://www.tiktok.com/" },
  { label: "Facebook", href: "https://www.facebook.com/" },
];

export default function Footer() {
  return (
    <footer className="border-t border-accent/20 bg-soft text-text">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-9 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Link href="/" aria-label="PrettyBykikky home">
            <Image
              src="/Images/prettybykikky.png"
              alt="PrettyBykikky"
              width={512}
              height={512}
              className="h-50 w-50 object-contain"
            />
          </Link>
          <p className="mt-3 max-w-sm text-sm leading-6 text-text/70">
            Your go-to beauty studio for gorgeous hair and nails.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="font-semibold">Explore</h2>
          <ul className="mt-3 space-y-2 text-sm text-text/75">
            {navigationLinks.map(({ label, href }) => (
              <li key={label}>
                <Link href={href} className="transition-colors hover:text-accent">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-semibold">Follow us</h2>
          <ul className="mt-3 flex gap-3">
            {socialLinks.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  title={`Open ${label}`}
                  className="flex size-10 items-center justify-center rounded-full border border-accent/30 text-accent transition-colors hover:bg-accent hover:text-on-accent"
                >
                  {label === "Instagram" && (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className="size-5"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="18" cy="6" r="1" fill="currentColor" />
                    </svg>
                  )}
                  {label === "TikTok" && (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-5"
                    >
                      <path d="M14 4v11.2a3.5 3.5 0 1 1-3-3.46" />
                      <path d="M14 4c.5 3.1 2.4 5 5 5" />
                    </svg>
                  )}
                  {label === "Facebook" && (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="size-5"
                    >
                      <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4Z" />
                    </svg>
                  )}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs leading-5 text-text/60">
            Social profile links can be updated when your pages are ready.
          </p>
        </div>
      </div>

      <div className="border-t border-accent/15 px-5 py-4 text-center text-xs text-text/65">
        © PrettyBykikky. All rights reserved.
      </div>
    </footer>
  );
}