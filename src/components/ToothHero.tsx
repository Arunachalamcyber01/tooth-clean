"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CLINIC, waLink } from "@/data/clinic";

gsap.registerPlugin(ScrollTrigger);

const ToothScene = dynamic(() => import("./ToothScene"), { ssr: false });

const STEPS = [
  { from: 0.18, to: 0.42, n: "01", label: "Check-up & scan", text: "We examine every tooth and your gums, and show you exactly what needs attention — no hidden extras." },
  { from: 0.44, to: 0.66, n: "02", label: "Ultrasonic scaling", text: "Gentle vibrations and a cool water spray lift away hardened tartar and plaque. No drilling, no pain." },
  { from: 0.68, to: 0.85, n: "03", label: "Stain polish", text: "Tea, coffee and tobacco stains are polished off, leaving a smooth surface that resists new build-up." },
  { from: 0.87, to: 1.01, n: "04", label: "Your fresh smile", text: "Healthier gums, fresher breath and a brighter smile — in about 45 minutes." },
];

export default function ToothHero() {
  const container = useRef<HTMLDivElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const [step, setStep] = useState(-1);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const el = container.current;
    if (!el) return;
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      onUpdate(self) {
        progress.current = self.progress;
        setPct(self.progress);
        const i = STEPS.findIndex((s) => self.progress >= s.from && self.progress < s.to);
        setStep(i);
      },
    });
    const fade = gsap.to(intro.current, {
      opacity: 0,
      y: -50,
      ease: "power2.in",
      scrollTrigger: { trigger: el, start: "top top", end: "14% top", scrub: true },
    });
    return () => {
      st.kill();
      fade.scrollTrigger?.kill();
      fade.kill();
    };
  }, []);

  return (
    <section ref={container} id="home" className="relative" style={{ height: "520vh" }} aria-label="Teeth cleaning, step by step">
      <div className="sticky top-0 h-screen w-full overflow-hidden" style={{ background: "radial-gradient(ellipse 80% 70% at 70% 45%, #0b4a5c 0%, #062c3a 45%, #04202b 100%)" }}>
        {/* soft grid */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.07]"
          style={{ backgroundImage: "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)", backgroundSize: "64px 64px", maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)" }}
        />

        <div className="absolute inset-0">
          <ToothScene progress={progress} />
        </div>

        {/* Intro text */}
        <div ref={intro} className="absolute inset-x-0 bottom-[6vh] md:bottom-auto md:inset-y-0 md:pt-20 flex flex-col justify-center px-6 md:pl-[7vw] md:pr-[52%] z-10 pointer-events-none">
          <div className="flex items-center gap-3 mb-5">
            <span className="h-px w-8 bg-mint" />
            <p className="eyebrow text-mint">{CLINIC.tagline} · {CLINIC.city}</p>
          </div>
          <h1 className="text-white font-extrabold tracking-tight leading-[1.04] text-[2rem] md:text-[clamp(2.4rem,6.2vh,3.6rem)] mb-5">
            Teeth cleaning that feels <span className="accent text-mint">refreshing</span>, not scary.
          </h1>
          <p className="text-white/70 text-[0.98rem] md:text-lg leading-relaxed max-w-md mb-8">
            Painless ultrasonic scaling &amp; polishing from <b className="text-white">₹1,200</b>. Evening slots, sterilised instruments and a dentist who explains everything.
          </p>
          <div className="flex flex-wrap gap-3 pointer-events-auto">
            <a href={waLink(`Hi ${CLINIC.name}, I'd like to book a teeth cleaning appointment.`)} target="_blank" rel="noopener noreferrer" className="rounded-full bg-mint text-deep font-bold px-7 py-3.5 text-sm hover:bg-white transition-colors">
              Book on WhatsApp
            </a>
            <a href={`tel:${CLINIC.phoneTel}`} className="rounded-full border border-white/25 text-white font-semibold px-7 py-3.5 text-sm hover:bg-white/10 transition-colors">
              Call {CLINIC.phoneDisplay}
            </a>
          </div>
          <p className="hidden md:flex text-white/40 text-xs mt-10 items-center gap-2">
            <span className="inline-block w-4 h-7 rounded-full border border-white/30 relative"><span className="absolute left-1/2 top-1.5 -translate-x-1/2 w-0.5 h-1.5 bg-white/60 rounded" style={{ animation: "shine 1.6s infinite" }} /></span>
            Scroll to watch a cleaning, step by step
          </p>
        </div>

        {/* Step stories */}
        {STEPS.map((s, i) => (
          <div
            key={s.n}
            data-on={step === i}
            className="story absolute z-10 px-6 max-w-md bottom-[9vh] md:bottom-auto md:top-[36%] md:left-[7vw]"
          >
            <p className="font-serif italic text-mint text-6xl md:text-7xl leading-none mb-2 opacity-90">{s.n}</p>
            <p className="eyebrow text-white/60 mb-3">{s.label}</p>
            <p className="text-white text-lg md:text-xl leading-relaxed font-medium">{s.text}</p>
            {i === 3 && (
              <a href="#book" className="inline-block mt-6 rounded-full bg-white text-deep font-bold px-7 py-3 text-sm hover:bg-mint transition-colors">
                Book your cleaning
              </a>
            )}
          </div>
        ))}

        {/* progress rail */}
        <div className="hidden md:flex absolute right-8 top-1/2 -translate-y-1/2 flex-col gap-4 z-10">
          {STEPS.map((s, i) => (
            <div key={s.n} className="flex items-center gap-3 justify-end">
              <span className={`text-[10px] tracking-[0.2em] uppercase transition-colors ${step === i ? "text-white" : "text-white/30"}`}>{s.label}</span>
              <span className={`h-2 w-2 rounded-full transition-all ${pct >= s.from ? "bg-mint scale-125" : "bg-white/25"}`} />
            </div>
          ))}
        </div>
        <div className="absolute bottom-0 left-0 h-[3px] bg-mint z-10" style={{ width: `${pct * 100}%` }} />
      </div>
    </section>
  );
}
