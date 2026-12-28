import Image from "next/image";
import Link from "next/link";
import AosInit from "../component/AosInit";

export const services = {
  Nails: [
    {
      name: "Gel set",
      price: 4500,
      duration: "45 min",
      description: "Gentle cuticle care, shaping, and chip-resistant gel polish.",
      image: "/Images/set%20nails.jfif",
      imageAlt: "Pink and red nail art",
    },
    {
      name: "Press on Nails",
      price: 6000,
      duration: "60 min",
      description: "Structured strengthening overlay on natural nails with sheer or solid finish.",
      image: "/Images/Press%20on%20nails.jpeg",
      imageAlt: "Pink and red nail art",
    },
    {
      name: "Acrylic Set",
      price: 6500,
      duration: "50 min",
      description: "Warm soak, exfoliation, heel smoothing, and classic or gel polish.",
      image: "/Images/nailset.jfif",
      imageAlt: "Pink and red nail art",
    },
    {
      name: "Polygel Set",
      price: 5000,
      duration: "20 min",
      description: "A custom design detail to add a little extra personality to your set.",
      image: "/Images/naills.jfif",
      imageAlt: "Pink and red nail art",
    },
    {
      name: "Biab Set",
      price: 5500,
      duration: "30 min",
      description: "Gentle gel removal, nail shaping, and nourishing cuticle care.",
      image: "/Images/biab.jfif",
      imageAlt: "Pink and red nail art",
    },
  ],
  Hair: [
    {
      name: "Wig styling",
      price: 65,
      duration: "60 min",
      description: "A tailored haircut finished with a smooth, polished blowout.",
      image: "/Images/hair.jpg",
      imageAlt: "Long, glossy black hair styled in waves",
    },
    {
      name: "Color & Gloss",
      price: 85,
      duration: "90 min",
      description: "Dimensional color and a shine-enhancing gloss tailored to your style.",
      image: "/Images/hair.jpg",
      imageAlt: "Long, glossy black hair styled in waves",
    },
    {
      name: "Silk Press",
      price: 70,
      duration: "75 min",
      description: "A smooth, sleek finish with body and shine.",
      image: "/Images/hair.jpg",
      imageAlt: "Long, glossy black hair styled in waves",
    },
    {
      name: "Curl Styling",
      price: 55,
      duration: "60 min",
      description: "Defined, bouncy curls styled to complement your look.",
      image: "/Images/hair.jpg",
      imageAlt: "Long, glossy black hair styled in waves",
    },
    {
      name: "Deep Conditioning Treatment",
      price: 45,
      duration: "45 min",
      description: "A restorative conditioning treatment for soft, healthy-looking hair.",
      image: "/Images/hair.jpg",
      imageAlt: "Long, glossy black hair styled in waves",
    },
  ],
};

const categories = [
  { label: "Nails", href: "/services/nails" },
  { label: "Hair", href: "/services/hair" },
];

export default function ServicesCatalog({ activeCategory }) {
  return (
    <main className="min-h-full bg-bg px-5 py-10 sm:py-14">
      <AosInit />
      <div className="mx-auto max-w-5xl">
        <h1 className="font-heading text-4xl sm:text-5xl" data-aos="fade-up">
          Services
        </h1>
        <p className="mt-2 max-w-3xl leading-6 text-text/75" data-aos="fade-up">
          From hair installation and styling to wigging, wig revamping, manicures, and
          pedicures, we offer quality beauty services, beautiful results, and a touch of
          luxury.
        </p>
        <p
          className="mt-2 text-sm leading-6 text-text/70 sm:text-base"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          Select a category to view durations, pricing, and book directly.
        </p>

        <div
          role="tablist"
          aria-label="Service category"
          className="mt-6 grid grid-cols-2 rounded-full bg-soft p-1"
          data-aos="fade-up"
          data-aos-delay="150"
        >
          {categories.map(({ label, href }) => (
            <Link
              key={label}
              id={`${label.toLowerCase()}-tab`}
              href={href}
              role="tab"
              aria-selected={activeCategory === label}
              aria-controls="service-list"
              className={`rounded-full px-4 py-2.5 text-center text-sm font-semibold transition-colors ${
                activeCategory === label
                  ? "bg-accent text-on-accent"
                  : "text-text hover:bg-bg/70"
              }`}
            >
              {label}
            </Link>
          ))}
        </div>

        <div
          id="service-list"
          role="tabpanel"
          aria-labelledby={`${activeCategory.toLowerCase()}-tab`}
          className="mt-5 grid gap-4 md:grid-cols-2"
        >
          {services[activeCategory].map((service, index) => (
            <article
              key={service.name}
              className="rounded-2xl border border-accent/25 bg-bg p-3.5"
              data-aos="fade-up"
              data-aos-delay={(index % 2) * 100}
            >
              <div className="flex gap-3">
                <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-soft/40 md:h-36 md:w-32 lg:h-40 lg:w-36">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 144px, (min-width: 768px) 128px, 80px"
                    className="object-contain"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="font-semibold leading-5">{service.name}</h2>
                    <span className="shrink-0 text-sm font-medium">
                      #{service.price}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-text/70">{service.duration}</p>
                  <p className="mt-3 text-sm leading-5 text-text/75">
                    {service.description}
                  </p>
                </div>
              </div>
              <div className="mt-3 flex justify-end border-t border-accent/20 pt-2">
                <Link
                  href={`/booking?service=${encodeURIComponent(service.name)}#booking`}
                  className="rounded-full bg-accent px-5 py-2 text-sm font-semibold text-on-accent hover:opacity-90"
                >
                  Book
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
