import { Suspense } from "react";
import BookingForm from "../component/BookingForm";
import { services } from "../services/ServicesCatalog";

export default function BookingPage() {
  const serviceOptions = Object.entries(services).flatMap(([category, items]) =>
    items.map(({ name, price, duration }) => ({ name, category, price, duration })),
  );

  return (
    <main className="min-h-full bg-bg px-5 py-14 sm:py-20">
      <section id="booking" className="mx-auto max-w-3xl">
        <p className="text-center text-sm font-semibold uppercase tracking-[0.2em] text-accent">
          WhatsApp booking
        </p>
        <h1 className="mt-4 text-center font-heading text-4xl sm:text-5xl">
          Book an appointment
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-center leading-7 text-text/75">
          Share your appointment details and continue to WhatsApp to send your request.
        </p>
        <Suspense
          fallback={<p className="mt-8 text-center text-text/70">Loading booking form…</p>}
        >
          <BookingForm serviceOptions={serviceOptions} />
        </Suspense>
      </section>
    </main>
  );
}
