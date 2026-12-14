"use client";

import { useState } from "react";
import { SERVICES, CLINIC, waLink } from "@/data/clinic";
import ToothIcon from "./ToothIcon";

/** Expanding hover cards (adapted from the sample's FeatureCards), with illustrated gradients instead of photos. */
export default function ServiceCards() {
  const [active, setActive] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });

  return (
    <div className="flex flex-col md:flex-row gap-3 md:h-[520px]" style={{ perspective: 1200 }}>
      {SERVICES.map((s, i) => {
        const on = active === i;
        return (
          <div
            key={s.key}
            onMouseEnter={() => setActive(i)}
            onClick={() => setActive(i)}
            onMouseMove={(e) => {
              if (!on) return;
              const r = e.currentTarget.getBoundingClientRect();
              const x = (e.clientX - r.left) / r.width;
              const y = (e.clientY - r.top) / r.height;
              setTilt({ rx: (y - 0.5) * -10, ry: (x - 0.5) * 10, mx: x * 100, my: y * 100 });
            }}
            onMouseLeave={() => setTilt({ rx: 0, ry: 0, mx: 50, my: 50 })}
            className={`relative overflow-hidden rounded-3xl cursor-pointer min-w-0 min-h-[96px] ${on ? "md:flex-[3_0_0]" : "md:flex-[1_0_0]"}`}
            style={{
              background: `linear-gradient(150deg, ${s.from} 0%, ${s.to} 140%)`,
              transform: on ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` : "none",
              transition: "flex .6s cubic-bezier(.4,0,.2,1), transform .25s ease, box-shadow .3s",
              boxShadow: on ? "0 30px 70px rgba(4,32,43,.35)" : "0 8px 24px rgba(4,32,43,.12)",
            }}
          >
            {/* light follow */}
            <div
              className="absolute inset-0 pointer-events-none transition-opacity"
              style={{ opacity: on ? 1 : 0, background: `radial-gradient(circle at ${tilt.mx}% ${tilt.my}%, rgba(255,255,255,.22), transparent 55%)` }}
            />
            {/* illustration */}
            <div
              className="absolute -right-10 -bottom-10 transition-all duration-700"
              style={{ width: on ? 340 : 200, height: on ? 340 : 200, opacity: on ? 0.22 : 0.12 }}
            >
              <ToothIcon sparkle className="w-full h-full text-white" />
            </div>

            <div className="relative h-full p-6 md:p-7 flex flex-col">
              <span className={`self-start rounded-full bg-white/15 ${on ? "" : "md:hidden"} text-white text-[10px] font-bold tracking-[0.18em] uppercase px-3 py-1.5 backdrop-blur`}>
                {s.label}
              </span>
              <h3
                className={`text-white font-extrabold tracking-tight leading-[1.05] mt-4 transition-all ${
                  on ? "whitespace-pre-line text-3xl md:text-[2.4rem]" : "text-xl md:text-lg md:whitespace-nowrap md:[writing-mode:vertical-rl] md:rotate-180 md:mt-6 md:self-start"
                }`}
              >
                {s.title}
              </h3>
              {on && (
                <div className="mt-auto pt-6" style={{ animation: "rise .5s ease both" }}>
                  <p className="text-white/80 leading-relaxed max-w-sm mb-5">{s.desc}</p>
                  <div className="flex items-end justify-between gap-4 flex-wrap">
                    <div>
                      <p className="text-white text-3xl font-extrabold">{s.price}</p>
                      <p className="text-white/55 text-xs">{s.note}</p>
                    </div>
                    <a
                      href={waLink(`Hi ${CLINIC.name}, I'd like to know more about ${s.title.replace("\n", " ")}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-white text-deep font-bold text-sm px-5 py-2.5 hover:bg-mint transition-colors"
                    >
                      Enquire →
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
