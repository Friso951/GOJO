"use client";

import { useState } from "react";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [form, setForm] = useState<FormData>({
    name: "", email: "", subject: "", message: "",
  });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");

      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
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
        <h3 className="font-headline text-3xl text-text mb-3">Message Sent</h3>
        <p className="font-body text-gray-500 mb-6">
          Thank you for reaching out. We will get back to you as soon as possible.
        </p>
        <button onClick={() => setStatus("idle")} className="btn-outline">
          Send Another Message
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

      <div>
        <label className="block text-[10px] tracking-[3px] uppercase font-body text-gray-500 mb-2">
          Subject <span className="text-deep-red">*</span>
        </label>
        <select name="subject" value={form.subject} onChange={handleChange} required className="input-field">
          <option value="">Select a topic</option>
          <option value="Reservation Enquiry">Reservation Enquiry</option>
          <option value="Private Event">Private Event</option>
          <option value="Dietary Requirements">Dietary Requirements</option>
          <option value="Feedback">Feedback</option>
          <option value="Press & Media">Press &amp; Media</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div>
        <label className="block text-[10px] tracking-[3px] uppercase font-body text-gray-500 mb-2">
          Message <span className="text-deep-red">*</span>
        </label>
        <textarea
          name="message" value={form.message} onChange={handleChange}
          required placeholder="How can we help you?"
          rows={6} className="input-field resize-none"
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
        {status === "loading" ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
