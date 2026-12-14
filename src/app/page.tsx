import Preloader from "@/components/Preloader";
import SiteMotion from "@/components/SiteMotion";
import Nav from "@/components/Nav";
import ToothHero from "@/components/ToothHero";
import ServiceCards from "@/components/ServiceCards";
import BookingForm, { WaGlyph } from "@/components/BookingForm";
import ToothIcon from "@/components/ToothIcon";
import { CLINIC, PRICING, TESTIMONIALS, FAQS, DEMO_MODE, waLink } from "@/data/clinic";

const TICKER = [
  "Painless ultrasonic scaling",
  "Evening slots till 9 PM",
  "Class-B autoclave sterilisation",
  "Transparent pricing — no surprises",
  "Tamil & English speaking doctor",
  "Kids-friendly clinic",
];

const WHY = [
  { t: "Pain-free by design", d: "Numbing gel, gentle ultrasonic tools and breaks whenever you need them." },
  { t: "Hospital-grade hygiene", d: "Every instrument pouched and autoclaved. Single-use items are never reused." },
  { t: "Price before treatment", d: "You get a clear written estimate after the check-up — before anything begins." },
  { t: "Fits your schedule", d: "Evening appointments and WhatsApp booking, with reminders before your visit." },
];

function Heading({ eyebrow, title, sub, light = false }: { eyebrow: string; title: React.ReactNode; sub?: string; light?: boolean }) {
  return (
    <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12">
      <div>
        <p className={`eyebrow mb-3 ${light ? "text-mint" : "text-mint-dark"}`}>{eyebrow}</p>
        <h2 className={`font-extrabold tracking-tight leading-[1.08] text-[2rem] md:text-[2.8rem] ${light ? "text-white" : "text-ink"}`}>{title}</h2>
      </div>
      {sub && <p className={`max-w-sm text-[0.95rem] leading-relaxed md:text-right ${light ? "text-white/55" : "text-muted"}`}>{sub}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <Preloader />
      <SiteMotion />
      <Nav />

      {DEMO_MODE && (
        <div className="fixed bottom-4 left-4 z-40 rounded-full bg-ink/80 text-white/80 text-[10px] font-semibold tracking-wider px-3 py-1.5 backdrop-blur">
          DEMO PREVIEW · sample content
        </div>
      )}

      {/* ── 3D scroll hero ───────────────────────────────── */}
      <ToothHero />

      {/* ── Ticker ───────────────────────────────────────── */}
      <div className="overflow-hidden bg-mint py-3">
        <div className="ticker-track">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span key={i} className="text-deep text-[11px] font-bold tracking-[0.18em] uppercase pr-14 flex items-center gap-3">
              <ToothIcon className="w-3.5 h-3.5" /> {t}
            </span>
          ))}
        </div>
      </div>

      {/* ── Treatments ───────────────────────────────────── */}
      <section id="services" className="bg-pearl px-5 md:px-14 py-20 md:py-28">
        <Heading
          eyebrow="Treatments"
          title={<>Everything your smile needs, <span className="accent text-mint-dark">under one roof</span></>}
          sub="Hover or tap a treatment to see what it involves and the starting price."
        />
        <div className="reveal">
          <ServiceCards />
        </div>
      </section>

      {/* ── Why us + stats ───────────────────────────────── */}
      <section className="bg-deep px-5 md:px-14 py-20 md:py-28 relative overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full opacity-25 blur-3xl" style={{ background: "radial-gradient(circle,#2dd4bf,transparent 65%)" }} />
        <Heading
          light
          eyebrow={`Why ${CLINIC.name}`}
          title={<>Dentistry that puts <span className="accent text-mint">comfort</span> first</>}
          sub="Most people delay the dentist because of fear or surprise bills. We built our clinic to remove both."
        />
        <div className="stagger grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
          {CLINIC.stats.map((s) => (
            <div key={s.label} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
              <p className="text-white text-4xl md:text-5xl font-extrabold tracking-tight" data-count={s.value}>{s.value}</p>
              <p className="text-white/50 text-sm mt-2">{s.label}</p>
            </div>
          ))}
        </div>
        <div className="stagger grid md:grid-cols-4 gap-4">
          {WHY.map((w, i) => (
            <div key={w.t} className="rounded-3xl bg-white/[0.06] p-6 border border-white/5">
              <span className="grid place-items-center w-10 h-10 rounded-xl bg-mint/15 text-mint font-bold mb-5">0{i + 1}</span>
              <h3 className="text-white font-bold text-lg mb-2">{w.t}</h3>
              <p className="text-white/55 text-sm leading-relaxed">{w.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Pricing ──────────────────────────────────────── */}
      <section id="pricing" className="bg-ice px-5 md:px-14 py-20 md:py-28">
        <Heading
          eyebrow="Clear pricing"
          title={<>Know the cost <span className="accent text-mint-dark">before</span> you sit in the chair</>}
          sub="Starting prices. Your exact estimate is shared after a quick check-up — no hidden charges."
        />
        <div className="stagger grid md:grid-cols-3 gap-5 max-w-6xl mx-auto">
          {PRICING.map((p) => (
            <div
              key={p.name}
              className={`rounded-[28px] p-8 flex flex-col ${p.highlight ? "bg-deep text-white shadow-2xl shadow-deep/30 md:-translate-y-4" : "bg-white text-ink border border-ink/5"}`}
            >
              {p.highlight && <span className="self-start rounded-full bg-mint text-deep text-[10px] font-bold tracking-[0.18em] uppercase px-3 py-1 mb-4">Most popular</span>}
              <h3 className="font-bold text-lg">{p.name}</h3>
              <p className="mt-3 mb-6">
                <span className="text-5xl font-extrabold tracking-tight">{p.price}</span>
                <span className={`ml-2 text-sm ${p.highlight ? "text-white/50" : "text-muted"}`}>{p.period}</span>
              </p>
              <ul className="space-y-3 mb-8">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3 text-sm">
                    <span className={p.highlight ? "text-mint" : "text-mint-dark"}>✓</span>
                    <span className={p.highlight ? "text-white/80" : "text-ink/75"}>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href={waLink(`Hi ${CLINIC.name}, I'd like to book the ${p.name} package.`)}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-auto text-center rounded-full font-bold py-3.5 text-sm transition-colors ${p.highlight ? "bg-mint text-deep hover:bg-white" : "bg-deep text-white hover:bg-mint-dark"}`}
              >
                Book {p.name}
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* ── Doctor ───────────────────────────────────────── */}
      <section id="doctor" className="bg-pearl px-5 md:px-14 py-20 md:py-28">
        <div className="reveal grid md:grid-cols-2 gap-10 md:gap-16 items-center max-w-6xl mx-auto">
          <div className="relative aspect-[4/5] rounded-[32px] overflow-hidden" style={{ background: "linear-gradient(160deg,#0b4f63,#04202b)" }}>
            <div className="absolute inset-0 grid place-items-center">
              <ToothIcon sparkle className="w-1/2 h-1/2 text-white/10" />
            </div>
            <p className="absolute inset-x-0 bottom-6 text-center text-white/40 text-xs tracking-widest uppercase">Doctor photo goes here</p>
          </div>
          <div>
            <p className="eyebrow text-mint-dark mb-3">Meet your dentist</p>
            <h2 className="text-ink font-extrabold tracking-tight text-[2rem] md:text-[2.6rem] leading-tight">{CLINIC.doctor}</h2>
            <p className="text-mint-dark font-semibold mt-1 mb-6">{CLINIC.doctorQualification}</p>
            <p className="text-ink/70 text-lg leading-relaxed mb-8">{CLINIC.doctorBio}</p>
            <div className="grid grid-cols-2 gap-4">
              {["Gum (periodontal) care specialist", "Explains in Tamil & English", "Gentle with nervous patients", "Member, Indian Dental Association"].map((x) => (
                <div key={x} className="flex gap-3 items-start text-sm text-ink/75">
                  <span className="mt-0.5 grid place-items-center w-5 h-5 rounded-full bg-mint/20 text-mint-dark text-xs">✓</span>
                  {x}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Reviews marquee ──────────────────────────────── */}
      <section className="bg-deep py-20 md:py-24 overflow-hidden">
        <div className="px-5 md:px-14">
          <Heading
            light
            eyebrow="Patient stories"
            title={<>Smiles that <span className="accent text-mint">speak</span> for us</>}
            sub={DEMO_MODE ? "Sample reviews for the demo — replaced with real Google reviews before launch." : "Real reviews from our Google Business Profile."}
          />
        </div>
        <div className="marquee-track">
          {[...TESTIMONIALS, ...TESTIMONIALS].map((r, i) => (
            <figure key={i} className="w-[320px] md:w-[380px] shrink-0 rounded-3xl bg-white/[0.06] border border-white/10 p-7">
              <p className="text-mint tracking-widest mb-3" aria-label={`${r.stars} stars`}>{"★".repeat(r.stars)}</p>
              <blockquote className="text-white/85 leading-relaxed mb-5">“{r.text}”</blockquote>
              <figcaption className="text-white/50 text-sm font-semibold">
                {r.name} {DEMO_MODE && <span className="ml-2 text-[10px] uppercase tracking-wider text-white/30">sample</span>}
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="text-center mt-10">
          <a href={CLINIC.googleReviewUrl} target="_blank" rel="noopener noreferrer" className="inline-block rounded-full border border-white/20 text-white font-semibold text-sm px-6 py-3 hover:bg-white/10 transition-colors">
            Read all reviews on Google →
          </a>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────── */}
      <section id="faq" className="bg-pearl px-5 md:px-14 py-20 md:py-28">
        <div className="max-w-3xl mx-auto">
          <Heading eyebrow="FAQ" title={<>Questions about <span className="accent text-mint-dark">teeth cleaning</span></>} />
          <div className="stagger space-y-3">
            {FAQS.map((f) => (
              <details key={f.q} className="group rounded-2xl bg-white border border-ink/5 px-6 py-5">
                <summary className="flex justify-between items-center gap-6 font-bold text-ink">
                  {f.q}
                  <span className="faq-plus text-2xl text-mint-dark leading-none">+</span>
                </summary>
                <p className="text-ink/70 leading-relaxed mt-3">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Booking + visit ──────────────────────────────── */}
      <section id="book" className="bg-ice px-5 md:px-14 py-20 md:py-28">
        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <div className="reveal rounded-[32px] bg-white p-7 md:p-10 shadow-xl shadow-deep/5">
            <p className="eyebrow text-mint-dark mb-3">Book a visit</p>
            <h2 className="text-ink font-extrabold tracking-tight text-[1.9rem] md:text-[2.4rem] leading-tight mb-6">
              Reserve your <span className="accent text-mint-dark">cleaning</span> slot
            </h2>
            <BookingForm />
          </div>
          <div className="reveal flex flex-col gap-5">
            <div className="rounded-[32px] overflow-hidden flex-1 min-h-[300px] bg-white">
              <iframe
                title={`Map to ${CLINIC.name}`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(CLINIC.mapQuery)}&output=embed`}
                className="w-full h-full min-h-[300px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="rounded-3xl bg-deep text-white p-6">
                <p className="eyebrow text-mint mb-3">Visit us</p>
                <address className="not-italic text-white/80 text-sm leading-relaxed">
                  {CLINIC.name}<br />{CLINIC.street}<br />{CLINIC.area}, {CLINIC.city} – {CLINIC.pincode}
                </address>
                <a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(CLINIC.mapQuery)}`} target="_blank" rel="noopener noreferrer" className="inline-block mt-4 text-mint text-sm font-bold">
                  Get directions →
                </a>
              </div>
              <div className="rounded-3xl bg-white p-6">
                <p className="eyebrow text-mint-dark mb-3">Timings</p>
                {CLINIC.hours.map((h) => (
                  <div key={h.days} className="mb-2 text-sm">
                    <p className="font-bold text-ink">{h.days}</p>
                    <p className="text-muted">{h.time}</p>
                  </div>
                ))}
                <a href={`tel:${CLINIC.phoneTel}`} className="inline-block mt-2 text-mint-dark text-sm font-bold">{CLINIC.phoneDisplay}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────── */}
      <footer className="bg-deep text-white px-5 md:px-14 pt-16 pb-10">
        <div className="reveal rounded-[32px] p-10 md:p-16 text-center mb-14" style={{ background: "linear-gradient(135deg,#0d9488,#0b4f63)" }}>
          <h2 className="font-extrabold tracking-tight text-[2rem] md:text-[3.2rem] leading-tight mb-4">
            It&apos;s been 6 months? <span className="accent">Time for a clean.</span>
          </h2>
          <p className="text-white/70 mb-8">45 minutes. Painless. From ₹1,200.</p>
          <a href={waLink(`Hi ${CLINIC.name}, I'd like to book a teeth cleaning.`)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white text-deep font-bold px-8 py-4 hover:bg-mint transition-colors">
            <WaGlyph /> Book on WhatsApp
          </a>
        </div>
        <div className="flex flex-col md:flex-row justify-between gap-6 text-sm text-white/45">
          <div className="flex items-center gap-2.5">
            <ToothIcon className="w-5 h-5 text-mint" />
            <span className="text-white font-bold">{CLINIC.name}</span> — {CLINIC.tagline}, {CLINIC.city}
          </div>
          <div className="flex gap-6">
            <a href="#services" className="hover:text-white">Treatments</a>
            <a href="#pricing" className="hover:text-white">Prices</a>
            <a href="#faq" className="hover:text-white">FAQ</a>
            <a href="#book" className="hover:text-white">Contact</a>
          </div>
          <p>© {new Date().getFullYear()} {CLINIC.name}. All rights reserved.</p>
        </div>
      </footer>

      {/* ── Floating WhatsApp ────────────────────────────── */}
      <a
        href={waLink(`Hi ${CLINIC.name}, I have a question.`)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 grid place-items-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-xl"
      >
        <span className="pulse-ring absolute inset-0 rounded-full bg-[#25D366]" />
        <WaGlyph className="relative w-7 h-7" />
      </a>
    </main>
  );
}
