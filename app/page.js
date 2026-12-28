

import Image from "next/image";
import Link from "next/link";
import AosInit from "./component/AosInit";

export default function Home() {
  return (
    <>
      <AosInit />
      <section className="relative isolate overflow-hidden py-16">
        <Image
          src="/Images/background%20image.jpg"
          fill
          alt=""
          aria-hidden="true"
          sizes="100vw"
          className="scale-100 object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-bg/70" />
        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-2 md:gap-16">
          <div className="text-center md:text-left" data-aos="fade-up">
            <h1 className="font-heading text-5xl sm:text-6xl">Enhance Your</h1>
            <h2 className="mt-4 font-heading text-4xl text-accent sm:text-5xl md:text-6xl">
              Nautral Beauty
            </h2>
            <p className="mt-3">Your got to beauty plug for gorgeous hairs and nails   
            </p>
     



            <div className="mt-6 flex justify-center gap-3 md:justify-start">
              <Link
                href="/booking"
                className="flex-1 whitespace-nowrap rounded-full bg-accent px-3 py-2 text-center text-sm font-semibold text-on-accent sm:flex-none sm:px-5 sm:py-3"
              >
                Book appointment
              </Link>
              <Link
                href="/services"
                className="flex-1 whitespace-nowrap rounded-full bg-black px-3 py-2 text-center text-sm font-semibold text-white dark:bg-white dark:text-accent sm:flex-none sm:px-5 sm:py-3"
              >
                View All Services
              </Link>
            </div>
          </div>
          <div
            className="relative h-135 w-full overflow-hidden rounded-xl shadow-2xl shadow-black/30"
            data-aos="fade-left"
            data-aos-delay="150"
          >
            <Image
              src="/Images/model%20nails.jpg"
              alt="Nail and beauty styling"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>
      
      <section className="bg-soft/50 px-5 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <h2
            className="mb-6 font-heading text-center text-3xl sm:text-4xl"
            data-aos="fade-up"
          >
            Two studios under one roof
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            <article
              className="rounded-2xl border border-accent/25 bg-bg p-3.5"
              data-aos="fade-up"
            >
              <div className="relative aspect-[2/1] overflow-hidden rounded-xl">
                <Image
                  src="/Images/nails.jpg"
                  alt="Pink and red nail art"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <h3 className="mt-3 font-heading text-xl">Nails</h3>
              <p className="mt-1 text-sm leading-6 text-text/75">
                Gel manicures, structured builder overlays, and restorative spa pedicures.
              </p>
              <div className="mt-3 border-t  border-accent/20 pt-2">
                <Link
                  href="/services/nails"
                  className="block rounded-full border border-accent/50 bg-accent py-2 text-center text-sm font-medium text-on-accent hover:bg-accent/90"
                >
                  Explore Nails
                </Link>
              </div>
            </article>

            <article
              className="rounded-2xl border border-accent/25 bg-bg p-3.5"
              data-aos="fade-up"
              data-aos-delay="150"
            >
              <div className="relative aspect-[2/1] overflow-hidden rounded-xl">
                <Image
                  src="/Images/hair.jpg"
                  alt="Long, glossy black hair styled in waves"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <h3 className="mt-3 font-heading text-xl">Hair</h3>
              <p className="mt-1 text-sm leading-6 text-text/75">
                Hair installation and styling, wigging and wig Revamping.
              </p>
              <div className="mt-3 border-t border-accent/20 pt-2">
                <Link
                  href="/services/hair"
                  className="block rounded-full border border-accent/50 bg-accent py-2 text-center text-sm font-medium text-on-accent hover:bg-accent/90"
                >
                  Explore Hair
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
