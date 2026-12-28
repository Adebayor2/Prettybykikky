"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const galleryItems = [
  {
    title: "Bold nail art",
    category: "Nails",
    image: "/Images/nails.jpg",
    alt: "Pink and red statement nail art",
  },
  {
    title: "Press on Nails",
    category: "Nails",
    image: "/Images/Press%20on%20nails.jpeg",
    alt: "Detailed pink and red nail set",
  },
  {
    title: "Acrylic Sets",
    category: "Nails",
    image: "/Images/nailset.jfif",
    alt: "Finished nail set",
  },
  {
    title: "Polygel Sets",
    category: "Nails",
    image: "/Images/naills.jfif",
    alt: "Creative nail design",
  },
  {
    title: "Gel Set",
    category: "Nails",
    image: "/Images/set%20nails.jfif",
    alt: "Nail art inspiration",
  },
  {
    title: "Wig styling",
    category: "Hair",
    image: "/Images/curlly.jfif",
    alt: "Long, glossy black hair styled in waves",
  },
  {
    title: "Revamping/ wig curling",
    category: "Hair",
    image: "/Images/curl%20hair.jfif",
    alt: "Curly hair styling",
  },
  {
    title: "Full frontal wig installation",
    category: "Hair",
    image: "/Images/hairss.jfif",
    alt: "Glossy hair style",
  },
  {
    title: "Frontal Ponytail installation",
    category: "Hair",
    image: "/Images/hairstyle.jfif",
    alt: "Styled hair look",
  },
];

export default function GalleryPage() {
  const galleryRef = useRef(null);
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const gallery = galleryRef.current;
    const track = trackRef.current;
    const firstCard = track?.querySelector("[data-gallery-card]");
    if (!gallery || !track || !firstCard) return;

    function centerCards() {
      const sidePadding = Math.max(0, (gallery.clientWidth - firstCard.offsetWidth) / 2);
      track.style.paddingInline = `${sidePadding}px`;
      gallery.scrollLeft = 0;
    }

    centerCards();
    window.addEventListener("resize", centerCards);
    return () => window.removeEventListener("resize", centerCards);
  }, []);

  function updateActiveCard() {
    const gallery = galleryRef.current;
    if (!gallery) return;

    const galleryCenter = gallery.getBoundingClientRect().left + gallery.clientWidth / 2;
    const cards = gallery.querySelectorAll("[data-gallery-card]");
    let closestIndex = 0;
    let closestDistance = Infinity;

    cards.forEach((card, index) => {
      const cardCenter = card.getBoundingClientRect().left + card.clientWidth / 2;
      const distance = Math.abs(galleryCenter - cardCenter);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setActiveIndex((currentIndex) =>
      currentIndex === closestIndex ? currentIndex : closestIndex,
    );
  }

  return (
    <main className="min-h-full overflow-hidden bg-bg px-5 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <header className="mx-auto max-w-2xl text-center">
          <p className="mx-auto w-fit rounded-full bg-soft px-4 py-1.5 text-[0.65rem] font-semibold tracking-[0.2em] text-text/70">
            YOUR BEAUTY JOURNEY
          </p>
          <h1 className="mt-5 font-heading text-4xl sm:text-5xl">
            Discover Our Most Popular Looks
          </h1>
          <p className="mt-3 leading-7 text-text/70">
            Get inspired by our favorite nail sets and hair styles. Scroll to explore
            more.
          </p>
        </header>

        <div
          ref={galleryRef}
          aria-label="Scrollable beauty gallery"
          className="-mx-5 mt-10 flex snap-x snap-mandatory items-center overflow-x-auto px-5 py-8 scroll-smooth"
          onScroll={updateActiveCard}
          tabIndex={0}
        >
          <div ref={trackRef} className="flex w-max items-center">
            {galleryItems.map((item, index) => {
              const isActive = index === activeIndex;

              return (
                <article
                  key={`${item.category}-${item.title}`}
                  data-gallery-card
                  className={`gallery-card group relative w-[min(74vw,19rem)] shrink-0 snap-center overflow-hidden rounded-2xl border border-accent/25 bg-bg shadow-lg motion-safe:transition-[transform,opacity] motion-safe:duration-500 ${
                    index > 0 ? "-ml-10" : ""
                  } ${
                    isActive
                      ? "scale-100 opacity-100"
                      : "translate-y-4 scale-[0.86] opacity-75"
                  }`}
                  style={{
                    "--gallery-delay": `${Math.min(index, 5) * 70}ms`,
                    zIndex: isActive ? 10 : 1,
                  }}
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-soft/40">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 768px) 304px, 74vw"
                      className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/80">
                        {item.category}
                      </p>
                      <h2 className="mt-1 font-heading text-2xl">{item.title}</h2>
                    </div>
                  </div>
                  <Link
                    href={`/services/${item.category.toLowerCase()}`}
                    className="m-2 block rounded-full bg-bg py-2.5 text-center text-sm font-semibold text-text transition-colors hover:bg-soft"
                  >
                    Explore {item.category}
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
        <p className="mt-1 text-center text-xs text-text/60">
          Scroll horizontally to explore the gallery
        </p>
      </div>
    </main>
  );
}
