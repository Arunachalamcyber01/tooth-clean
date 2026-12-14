"use client";

import { useState } from "react";
import { CLINIC, SERVICES, waLink } from "@/data/clinic";

/**
 * Appointment request → opens WhatsApp with a pre-filled message.
 * No patient data is stored on the website or any server (privacy-safe, nothing to leak).
 */
export default function BookingForm() {
  const [err, setErr] = useState("");

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim().slice(0, 60);
    const phone = String(f.get("phone") || "").replace(/[^\d+]/g, "").slice(0, 15);
    const service = String(f.get("service") || "");
    const date = String(f.get("date") || "");
    const slot = String(f.get("slot") || "");
    const note = String(f.get("note") || "").trim().slice(0, 300);

    if (name.length < 2) return setErr("Please enter your name.");
    if (phone.replace(/\D/g, "").length < 10) return setErr("Please enter a valid 10-digit mobile number.");
    setErr("");

    const msg = [
      `Hi ${CLINIC.name}, I'd like to book an appointment.`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Treatment: ${service}`,
      date && `Preferred date: ${date}`,
      slot && `Preferred time: ${slot}`,
      note && `Note: ${note}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
  }

  const input =
    "w-full rounded-xl bg-white border border-ink/10 px-4 py-3 text-[15px] outline-none focus:border-mint-dark focus:ring-4 focus:ring-mint/20 transition";

  return (
    <form onSubmit={submit} className="grid grid-cols-1 sm:grid-cols-2 gap-3" noValidate>
      <label className="sm:col-span-1">
        <span className="text-xs font-semibold text-muted">Your name</span>
        <input name="name" autoComplete="name" required className={input} placeholder="e.g. Priya" />
      </label>
      <label>
        <span className="text-xs font-semibold text-muted">Mobile number</span>
        <input name="phone" type="tel" inputMode="tel" autoComplete="tel" required className={input} placeholder="98xxxxxxxx" />
      </label>
      <label className="sm:col-span-2">
        <span className="text-xs font-semibold text-muted">Treatment</span>
        <select name="service" className={input} defaultValue="Scaling & Polishing">
          {SERVICES.map((s) => (
            <option key={s.key}>{s.title.replace("\n", " ")}</option>
          ))}
          <option>General check-up</option>
          <option>Tooth pain / emergency</option>
        </select>
      </label>
      <label>
        <span className="text-xs font-semibold text-muted">Preferred date</span>
        <input name="date" type="date" className={input} />
      </label>
      <label>
        <span className="text-xs font-semibold text-muted">Preferred time</span>
        <select name="slot" className={input} defaultValue="Evening (5–9 PM)">
          <option>Morning (10 AM–1:30 PM)</option>
          <option>Evening (5–9 PM)</option>
        </select>
      </label>
      <label className="sm:col-span-2">
        <span className="text-xs font-semibold text-muted">Anything we should know? (optional)</span>
        <textarea name="note" rows={3} className={input} placeholder="e.g. sensitive teeth, bleeding gums" />
      </label>
      {err && <p className="sm:col-span-2 text-sm text-red-600 font-medium">{err}</p>}
      <button type="submit" className="sm:col-span-2 rounded-full bg-deep text-white font-bold py-4 hover:bg-mint-dark transition-colors flex items-center justify-center gap-2">
        <WaGlyph /> Request appointment on WhatsApp
      </button>
      <p className="sm:col-span-2 text-[11px] text-muted leading-relaxed">
        🔒 Your details go straight to our WhatsApp — this website does not store them. We confirm your slot within an hour during clinic timings.
      </p>
    </form>
  );
}

export function WaGlyph({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4C2.7 15.6 2.2 13.8 2.2 12 2.2 6.6 6.6 2.2 12 2.2S21.8 6.6 21.8 12 17.4 21.8 12 21.8zM12 0C5.4 0 0 5.4 0 12c0 2.1.6 4.2 1.6 6L0 24l6.2-1.6c1.8 1 3.8 1.5 5.8 1.5 6.6 0 12-5.4 12-12S18.6 0 12 0z" />
    </svg>
  );
}
