/**
 * ─────────────────────────────────────────────────────────────
 *  TOOTH CLEAN — all clinic details live in this one file.
 *  Replace every value marked  TODO  with the clinic's real data
 *  (collected through the Requirements Form) before going live.
 * ─────────────────────────────────────────────────────────────
 */

/** While true, a small "demo preview" bar shows and reviews are labelled as samples.
 *  Set to false only after real details + real Google reviews are filled in. */
export const DEMO_MODE = true;

export const CLINIC = {
  name: "Tooth Clean",
  tagline: "Dental Care & Smile Studio",
  doctor: "Dr. [Doctor Name]", // TODO
  doctorQualification: "BDS, MDS — Periodontics", // TODO
  doctorBio:
    "Gentle, evidence-based dentistry with a focus on preventive care. Every treatment plan is explained in simple Tamil or English before we begin.", // TODO
  phoneDisplay: "+91 90000 00000", // TODO
  phoneTel: "+919000000000", // TODO
  whatsapp: "919000000000", // TODO  (country code + number, no +)
  email: "hello@toothclean.in", // TODO
  street: "[Door No, Street Name]", // TODO
  area: "[Area]", // TODO
  city: "Chennai", // TODO
  pincode: "600000", // TODO
  state: "Tamil Nadu",
  mapQuery: "Tooth Clean Dental Clinic Chennai", // TODO  exact Google Maps name/address
  googleReviewUrl: "#", // TODO  link from Google Business Profile
  siteUrl: "https://www.toothclean.in", // TODO  final domain
  hours: [
    { days: "Mon – Sat", time: "10:00 AM – 1:30 PM · 5:00 PM – 9:00 PM" },
    { days: "Sunday", time: "By appointment only" },
  ],
  stats: [
    { value: "10+", label: "Years of practice" }, // TODO
    { value: "5,000+", label: "Smiles cared for" }, // TODO
    { value: "4.9★", label: "Google rating" }, // TODO
    { value: "100%", label: "Sterilised instruments" },
  ],
};

export const SERVICES = [
  {
    key: "cleaning",
    label: "Most booked",
    title: "Scaling &\nPolishing",
    desc: "Ultrasonic cleaning removes tartar and stains in about 30–45 minutes. Fresher breath, healthier gums, no pain.",
    price: "₹1,200",
    note: "Starting price",
    from: "#0b4f63",
    to: "#14b8a6",
  },
  {
    key: "whitening",
    label: "Cosmetic",
    title: "Teeth\nWhitening",
    desc: "In-clinic whitening that lifts years of tea and coffee stains in a single sitting — safely, under supervision.",
    price: "₹8,000",
    note: "Starting price",
    from: "#1e3a8a",
    to: "#38bdf8",
  },
  {
    key: "rct",
    label: "Pain relief",
    title: "Root Canal\nTreatment",
    desc: "Modern rotary RCT with local anaesthesia — usually completed in one or two short visits.",
    price: "₹4,500",
    note: "Starting price",
    from: "#4c1d95",
    to: "#a78bfa",
  },
  {
    key: "aligners",
    label: "Smile design",
    title: "Braces &\nAligners",
    desc: "Metal, ceramic or clear aligners — with a digital smile preview before you decide.",
    price: "₹35,000",
    note: "Starting price",
    from: "#7c2d12",
    to: "#fb923c",
  },
  {
    key: "kids",
    label: "Family",
    title: "Kids\nDentistry",
    desc: "Friendly first visits, fluoride and sealants to protect little teeth from cavities.",
    price: "₹500",
    note: "Starting price",
    from: "#065f46",
    to: "#4ade80",
  },
];

/** TODO confirm every price with the clinic. "From" prices are typical Chennai ranges. */
export const PRICING = [
  {
    name: "Check-up",
    price: "₹300",
    period: "per visit",
    features: ["Full oral examination", "Digital X-ray (if needed) extra", "Personalised treatment plan", "Brushing & diet advice"],
    highlight: false,
  },
  {
    name: "Deep Clean",
    price: "₹1,200",
    period: "starting",
    features: ["Ultrasonic scaling", "Stain removal & polishing", "Gum health check", "Free follow-up in 6 months"],
    highlight: true,
  },
  {
    name: "Bright Smile",
    price: "₹8,000",
    period: "starting",
    features: ["Scaling & polishing first", "In-clinic whitening session", "Shade before/after record", "Aftercare kit"],
    highlight: false,
  },
];

export const TESTIMONIALS = [
  { name: "Priya S.", text: "Scaling was totally painless and the clinic is spotless. Explained everything in Tamil — very comfortable.", stars: 5 },
  { name: "Karthik R.", text: "Got an evening slot after office. Teeth feel super clean and my gums stopped bleeding.", stars: 5 },
  { name: "Meena V.", text: "My son was scared of dentists — now he asks when the next visit is! Very patient doctor.", stars: 5 },
  { name: "Arvind K.", text: "Root canal done in one sitting without pain. Clear pricing, no surprises at the end.", stars: 5 },
  { name: "Divya M.", text: "Booked on WhatsApp in two minutes. Whitening results are visible right away.", stars: 5 },
  { name: "Suresh P.", text: "Proper sterilisation, modern equipment and honest advice. Recommended to my whole family.", stars: 5 },
];

export const FAQS = [
  {
    q: "How often should I get my teeth cleaned?",
    a: "For most people, a professional scaling and polishing every 6 months keeps tartar and gum disease away. Smokers, people with braces, or those with bleeding gums may need it every 3–4 months.",
  },
  {
    q: "Does teeth cleaning (scaling) hurt?",
    a: "No. Ultrasonic scaling feels like gentle vibration and water spray. If your teeth are sensitive we use a numbing gel so you stay comfortable.",
  },
  {
    q: "Will scaling make my teeth loose or weak?",
    a: "No — that is a common myth. Scaling only removes hardened tartar. Teeth can feel slightly different afterwards because the tartar that was filling the gaps is gone, and the gums tighten again within days.",
  },
  {
    q: "How much does teeth cleaning cost in Chennai?",
    a: "At Tooth Clean, scaling and polishing starts at ₹1,200. The exact price depends on how much tartar is present — you will get the final price after a quick check-up, before any work begins.",
  },
  {
    q: "Do you take appointments on WhatsApp?",
    a: "Yes. Tap the WhatsApp button or fill the booking form — we confirm your slot on WhatsApp, usually within an hour during clinic timings.",
  },
  {
    q: "How do you sterilise instruments?",
    a: "Every instrument is cleaned, pouched and sterilised in a Class-B autoclave. Single-use items such as gloves, masks and suction tips are never reused.",
  },
];

export const waLink = (text: string) =>
  `https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(text)}`;
