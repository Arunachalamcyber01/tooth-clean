"use client";

import { useEffect, useState } from "react";
import { CLINIC } from "@/data/clinic";
import ToothIcon from "./ToothIcon";

export default function Preloader() {
  const [state, setState] = useState<"show" | "fade" | "gone">("show");

  useEffect(() => {
    const a = setTimeout(() => setState("fade"), 1700);
    const b = setTimeout(() => setState("gone"), 2500);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, []);

  if (state === "gone") return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-deep"
      style={{ opacity: state === "fade" ? 0 : 1, transition: "opacity .8s cubic-bezier(.4,0,.2,1)", pointerEvents: state === "fade" ? "none" : "all" }}
    >
      <div style={{ animation: "rise .9s cubic-bezier(.16,1,.3,1) both" }}>
        <ToothIcon className="w-14 h-14 text-mint mx-auto mb-5" />
      </div>
      <p className="text-white text-3xl font-extrabold tracking-tight" style={{ animation: "rise .9s cubic-bezier(.16,1,.3,1) .1s both" }}>
        {CLINIC.name}
      </p>
      <p className="eyebrow text-white/40 mt-2" style={{ animation: "rise .9s cubic-bezier(.16,1,.3,1) .2s both" }}>
        {CLINIC.tagline}
      </p>
      <div className="mt-8 h-px w-40 bg-white/10 overflow-hidden">
        <div className="h-full bg-mint origin-left" style={{ animation: "bar 1.6s cubic-bezier(.65,0,.35,1) both" }} />
      </div>
    </div>
  );
}
