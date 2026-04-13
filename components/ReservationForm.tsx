"use client";

import { useState } from "react";

interface FormData {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  specialRequests: string;
}

const timeSlots = [
  "17:00", "17:30", "18:00", "18:30", "19:00",
  "19:30", "20:00", "20:30", "21:00", "21:30",
];

type Status = "idle" | "loading" | "success" | "error";

export default function ReservationForm() {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    specialRequests: "",
  });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const today = new Date().toISOString().split("T")[0];

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");

      setStatus("success");
      setForm({
        name: "", email: "", phone: "", date: "",
        time: "", guests: "2", specialRequests: "",
      });
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "An error occurred.");
    }
  }

  if (status === "success") {
    return (
      <div className="bg-off-white border border-gray-200 p-10 text-center">
        <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-5">
          <svg className="w-6 h-6 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-headline text-3xl text-text mb-3">Reservation Received</h3>
        <p className="font-body text-gray-500 mb-6">
          Thank you. We have received your reservation request and will send a
          confirmation to your email shortly.
        </p>
        <button onClick={() => setStatus("idle")} className="btn-outline">
          Make Another Reservation
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-[10px] tracking-[3px] uppercase font-body text-gray-500 mb-2">
            Full Name <span className="text-deep-red">*</span>
          </label>
          <input
            type="text" name="name" value={form.name} onChange={handleChange}
            required placeholder="Your name" className="input-field"
          />
        </div>
        <div>
          <label className="block text-[10px] tracking-[3px] uppercase font-body text-gray-500 mb-2">
            Email <span className="text-deep-red">*</span>
          </label>
          <input
            type="email" name="email" value={form.email} onChange={handleChange}
            required placeholder="you@example.com" className="input-field"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-[10px] tracking-[3px] uppercase font-body text-gray-500 mb-2">
            Phone <span className="text-deep-red">*</span>
          </label>
          <input
            type="tel" name="phone" value={form.phone} onChange={handleChange}
            required placeholder="+31 6 00 000 000" className="input-field"
          />
        </div>
        <div>
          <label className="block text-[10px] tracking-[3px] uppercase font-body text-gray-500 mb-2">
            Guests <span className="text-deep-red">*</span>
          </label>
          <select name="guests" value={form.guests} onChange={handleChange} required className="input-field">
            {[1, 2, 3, 4, 5, 6, 7].map((n) => (
              <option key={n} value={n}>{n} {n === 1 ? "guest" : "guests"}</option>
            ))}
            <option value="8+">8+ guests (call us)</option>
          </select>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-[10px] tracking-[3px] uppercase font-body text-gray-500 mb-2">
            Date <span className="text-deep-red">*</span>
          </label>
          <input
            type="date" name="date" value={form.date} onChange={handleChange}
            required min={today} className="input-field"
          />
        </div>
        <div>
          <label className="block text-[10px] tracking-[3px] uppercase font-body text-gray-500 mb-2">
            Time <span className="text-deep-red">*</span>
          </label>
          <select name="time" value={form.time} onChange={handleChange} required className="input-field">
            <option value="">Select a time</option>
            {timeSlots.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-[10px] tracking-[3px] uppercase font-body text-gray-500 mb-2">
          Special Requests
        </label>
        <textarea
          name="specialRequests" value={form.specialRequests} onChange={handleChange}
          placeholder="Allergies, dietary requirements, occasion, seating preferences…"
          rows={4} className="input-field resize-none"
        />
      </div>

      {status === "error" && (
        <p className="font-body text-sm text-deep-red bg-red-50 border border-red-100 px-4 py-3">
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn-primary w-full text-center disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "loading" ? "Submitting…" : "Request Reservation"}
      </button>

      <p className="text-[11px] font-body text-gray-400 text-center">
        We will confirm your reservation by email within 24 hours.
      </p>
    </form>
  );
}
