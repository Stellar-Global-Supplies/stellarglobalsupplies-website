import type { Metadata } from "next";
import PromoProductLandingPage, { buildPromoMetadata, PromoProductData } from "@/components/PromoProductLandingPage";

const product: PromoProductData = {
  slug: "ms-nylock-nut",
  name: "MS Nylock Nut",
  grade: "DIN 985",
  img: "/img/01_nyloc_nut.png",
  tagline: "Nylon-insert locking feature",
  headline: "MS Nylock Nuts — Nylon Insert Lock Nut Supplier in Pune",
  metaDesc: "MS nylon-insert lock nuts in listed M5–M10 thread options, PA 66 insert, zinc-plated or self-colour finish. DIN 985 is listed; confirm pitch and nut form.",
  desc: "MS nylon-insert lock nuts with listed M5–M10 thread options and PA 66 insert. Share thread pitch, nut form, finish and quantity for a quotation.",
  longDesc: "The catalogue lists DIN 985 nylon-insert lock nuts in M5 to M10 thread options, with PA 66 insert and zinc-plated or self-colour finishes. The insert creates prevailing resistance on the mating thread. Confirm nut height/form, exact thread pitch, material property class, insert temperature limits and finish against the drawing. ISO 7042 is an all-metal prevailing-torque nut standard and is not the nylon-insert designation for this product.",
  sizes: ["M5×0.80", "M6×1.00", "M8×1.25", "M10×1.00", "M10×1.50"],
  specs: [
    ["Standard", "DIN 985 listed (nylon-insert form; verify dimensions)"],
    ["Thread Range", "M5 to M10 listed"],
    ["Material", "Medium Carbon Steel (catalogue Grade 8; confirm property class)"],
    ["Insert", "PA 66 Nylon (catalogue range −30°C to +110°C)"],
    ["Finish", "Zinc Plated / Self-colour"],
  ],
  features: [
    "Nylon insert for prevailing thread resistance",
    "PA 66 insert temperature range listed as −30°C to +110°C; confirm application",
    "Zinc-plated or self-colour finishes listed",
    "DIN 985 nylon-insert designation listed; verify nut form and dimensions",
  ],
  applications: [
    "Automotive assemblies",
    "Conveyor & material handling",
    "Agricultural equipment",
    "Pump & motor assemblies",
    "Structural steel connections",
  ],
  faqs: [
    { q: "Are Nylock nuts reusable?", a: "Locking resistance can reduce with repeated assembly. Follow the drawing and manufacturer instructions; do not assume a fixed reuse count." },
    { q: "What temperature range is listed for the nylon insert?", a: "The catalogue lists PA 66 and −30°C to +110°C for this product. Confirm actual service conditions and suitability." },
    { q: "Which sizes are listed for the MS Nylock Nut?", a: "The listed options are M5×0.80, M6×1.00, M8×1.25, M10×1.00 and M10×1.50. The broader Nylock catalogue lists M4–M48; confirm the exact nut form and pitch for your requirement." },
  ],
  relatedProducts: [
    { name: "Castle Nuts", slug: "castle-nuts", img: "/img/Castle-nuts.jpg" },
    { name: "Hex Bolts", slug: "hex-bolts", img: "/img/Hex-Bolts.jpg" },
    { name: "External Circlips DIN 471", slug: "external-circlip-din471", img: "/img/03_external_circlips_DIN471.png" },
  ],
  keywords: "ms nylock nut supplier pune, nylon insert lock nut pune, din 985 nut, m5 m6 m8 m10 nylock nut, nylon insert nut",
};
export const metadata: Metadata = buildPromoMetadata(product);
export default function Page() {
  return <PromoProductLandingPage product={product} />;
}