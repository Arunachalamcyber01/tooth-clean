"use client";

import { useEffect, useState } from "react";
import { CLINIC, waLink } from "@/data/clinic";
import ToothIcon from "./ToothIcon";

const LINKS = [
  { href: "#services", label: "Treatments" },
  { href: "#pricing", label: "Prices" },
  { href: "#doctor", label: "Doctor" },
  { href: "#faq", label: "FAQ" },
  { href: "#book", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <nav
      className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-5 md:px-12 py-3.5 transition-colors"
      style={{
        background: solid || open ? "rgba(4,32,43,0.86)" : "transparent",
        backdropFilter: solid ? "blur(18px)" : undefined,
        WebkitBackdropFilter: solid ? "blur(18px)" : undefined,
        borderBottom: solid ? "1px solid rgba(255,255,255,0.07)" : "1px solid transparent",
      }}
    >
      <a href="#home" className="flex items-center gap-2.5" aria-label={`${CLINIC.name} home`}>
        <span className="grid place-items-center w-9 h-9 rounded-xl bg-mint text-deep">
          <ToothIcon className="w-5 h-5" />
        </span>
        <span className="leading-none">
          <span className="block text-white font-extrabold tracking-tight text-[1.05rem]">{CLINIC.name}</span>
          <span className="block text-white/45 text-[9px] tracking-[0.22em] uppercase mt-1">Dental Care</span>
        </span>
      </a>

      <ul className="hidden md:flex items-center gap-8">
        {LINKS.map((l) => (
          <li key={l.href}>
            <a href={l.href} className="text-[12px] font-semibold tracking-wide text-white/65 hover:text-white transition-colors">
              {l.label}
            </a>
          </li>
        ))}
      </ul>

      <a
        href={waLink(`Hi ${CLINIC.name}, I'd like to book an appointment.`)}
        target="_blank"
        rel="noopener noreferrer"
        className="hidden md:inline-block rounded-full bg-mint text-deep text-[12px] font-bold px-5 py-2.5 hover:bg-white transition-colors"
      >
        Book Appointment
      </a>

      <button className="md:hidden text-white p-2" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>

      {open && (
        <div className="md:hidden absolute top-full inset-x-0 bg-deep/95 backdrop-blur-xl px-6 pb-6 pt-2 border-b border-white/10">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block py-3 text-white/80 font-semibold border-b border-white/5">
              {l.label}
            </a>
          ))}
          <a href={`tel:${CLINIC.phoneTel}`} className="block mt-4 text-center rounded-full bg-mint text-deep font-bold py-3">
            Call {CLINIC.phoneDisplay}
          </a>
        </div>
      )}
    </nav>
  );
}
