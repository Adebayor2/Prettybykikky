import Link from "next/link";
import Image from "next/image";
import { businessWhatsAppNumber } from "../contactInfo";

export default function ContactPage() {
  return (
    <main className="min-h-full bg-bg">
      <section className="bg-soft/20 px-5 py-14 text-center sm:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Contact
          </p>
          <h1 className="mt-4 font-heading text-4xl sm:text-5xl md:text-6xl">
            Get in touch
          </h1>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-text/75">
            Have a question? Reach us directly using the contact details below.
          </p>
        </div>
      </section>

      <section className="relative isolate overflow-hidden px-5 py-14 sm:py-20">
        <Image
          src="/Images/hair.jpg"
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-bg/45" />
        <div className="relative z-10 mx-auto max-w-5xl">
          {/* <h2 className="text-center font-heading text-3xl sm:text-4xl">Get in touch</h2> */}
          <p className="mx-auto mt-3 max-w-2xl text-center leading-7 text-text/75">
            {/* We&apos;d love to hear from you. Reach us directly using the details below. */}
          </p>

          <address className="mx-auto mt-10 max-w-2xl divide-y divide-accent/25 text-left not-italic">
            <div className="py-5">
              <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-accent">
                Phone
              </h3>
              <a
                href={`tel:+${businessWhatsAppNumber}`}
                className="mt-2 inline-block text-lg font-medium hover:text-accent"
              >
                +234 8142150307
              </a>
            </div>
            <div className="py-5">
              <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-accent">
                Email
              </h3>
              <a
                href="mailto:kikeladeadeniran@gmail.com"
                className="mt-2 inline-block break-all text-lg font-medium hover:text-accent"
              >
                kikeladeadeniran@gmail.com
              </a>
            </div>
            <div className="py-5">
              <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-accent">
                Address
              </h3>
              <a
                href="#"
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-block text-lg font-medium leading-7 hover:text-accent"
              >
                No. 12 Inuofebi, Yoaco, LAUTECH, Ogbomosho
              </a>
            </div>
          </address>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link
              href="/booking"
              className="inline-flex rounded-full bg-accent px-6 py-3 font-semibold text-on-accent hover:opacity-90"
            >
              Book an appointment
            </Link>
            <Link
              href="/services"
              className="inline-flex rounded-full  bg-soft px-6 py-3 font-semibold text-accent hover:bg-accent/10"
            >
              Browse services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
