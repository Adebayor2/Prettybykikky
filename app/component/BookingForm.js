"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { businessWhatsAppNumber } from "../contactInfo";

export default function BookingForm({ serviceOptions }) {
  const [error, setError] = useState("");
  const searchParams = useSearchParams();
  const requestedService = searchParams.get("service") || "";
  const initialService = serviceOptions.some(({ name }) => name === requestedService)
    ? requestedService
    : "";

  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const serviceName = formData.get("service");
    const service = serviceOptions.find(({ name }) => name === serviceName);

    if (!service) {
      setError("Please choose a service before continuing.");
      return;
    }

    const details = formData.get("details");
    const bookingMessage = [
      "Hello PrettyBykikky, I would like to book an appointment.",
      `Name: ${formData.get("name")}`,
      `Service: ${service.name} (${service.category})`,
      `Price: #${service.price}`,
      `Estimated duration: ${service.duration}`,
      `Preferred date: ${formData.get("date")}`,
      `Preferred time: ${formData.get("time")}`,
      details ? `Additional details: ${details}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const whatsappUrl = `https://wa.me/${businessWhatsAppNumber}?text=${encodeURIComponent(bookingMessage)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 grid gap-5 sm:grid-cols-2">
      <label className="grid gap-2 text-sm font-medium">
        Your name
        <input
          type="text"
          name="name"
          autoComplete="name"
          required
          className="rounded-xl border border-accent/30 bg-bg px-4 py-3 text-base font-normal"
        />
      </label>

      <label className="grid gap-2 text-sm font-medium">
        Service
        <select
          name="service"
          defaultValue={initialService}
          required
          className="rounded-xl border border-accent/30 bg-bg px-4 py-3 text-base font-normal"
        >
          <option value="" disabled>
            Choose a service
          </option>
          {serviceOptions.map((service) => (
            <option key={service.name} value={service.name}>
              {service.name} ({service.category} — #{service.price})
            </option>
          ))}
        </select>
      </label>

      <label className="grid gap-2 text-sm font-medium">
        Preferred date
        <input
          type="date"
          name="date"
          required
          className="rounded-xl border border-accent/30 bg-bg px-4 py-3 text-base font-normal"
        />
      </label>

      <label className="grid gap-2 text-sm font-medium">
        Preferred time
        <input
          type="time"
          name="time"
          required
          className="rounded-xl border border-accent/30 bg-bg px-4 py-3 text-base font-normal"
        />
      </label>

      <label className="grid gap-2 text-sm font-medium sm:col-span-2">
        Additional details (optional)
        <textarea
          name="details"
          rows={3}
          className="resize-y rounded-xl border border-accent/30 bg-bg px-4 py-3 text-base font-normal"
        />
      </label>

      <p className="text-sm leading-6 text-text/70 sm:col-span-2">
        WhatsApp will open with your booking details ready for you to send.
      </p>

      {error && (
        <p role="alert" className="text-sm text-accent sm:col-span-2">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="w-fit rounded-full bg-accent px-6 py-3 font-semibold text-on-accent hover:opacity-90 sm:col-span-2"
      >
        Continue to WhatsApp
      </button>
    </form>
  );
}
