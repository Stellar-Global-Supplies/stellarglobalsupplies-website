import type { Metadata } from "next";
import PromoProductLandingPage, { buildPromoMetadata, PromoProductData } from "@/components/PromoProductLandingPage";

const product: PromoProductData = {
  slug: "internal-circlips-din472",
  name: "Internal Circlips DIN 472",
  grade: "DIN 472",
  img: "/img/02_internal_circlips_DIN472.png",
  tagline: "Precision Bore Retention Snap Rings",
  headline: "Internal Circlips DIN 472 — Bore Snap Ring Supplier in Pune",
  metaDesc: "DIN 472 internal circlips for bore retention, listed B8–B100 sizes, spring steel 65Mn/C75S, phosphated or self-colour finish. Check groove details and request a quote.",
  desc: "DIN 472 internal circlips (bore rings) in spring steel for axial retention of components inside housings and bores. Confirm bore and groove dimensions.",
  longDesc: "DIN 472 internal circlips fit into a groove inside a bore or housing to retain components axially. The catalogue lists B8 to B100 sizes and spring steel 65Mn/C75S with phosphated or self-colour finish options. Internal circlip pliers compress the ring so it can enter the bore groove; use tips that suit the circlip ear holes and size. Confirm bore, groove dimensions, material and finish against the drawing.",
  sizes: ["B8 to B100"],
  specs: [
    ["Standard", "DIN 472, IS 3075"],
    ["Bore Diameter", "B8 to B100 (listed sizes)"],
    ["Material", "Spring Steel (65Mn / C75S)"],
    ["Finish", "Phosphated / Self-colour"],
    ["Groove Standard", "DIN 472 groove dimensions"],
  ],
  features: [
    "DIN 472 bore-retaining ring designation",
    "Catalogue-listed spring steel 65Mn / C75S",
    "Phosphated or self-colour finish options",
    "Confirm groove dimensions and fit against drawing",
  ],
  applications: [
    "Bearing housing retention",
    "Motor & gearbox housings",
    "Hydraulic cylinders",
    "Industrial pumps",
    "Automotive differentials",
  ],
  faqs: [
    { q: "What is the difference between DIN 471 and DIN 472 circlips?", a: "DIN 471 is an external circlip for a groove on a shaft. DIN 472 is an internal circlip for a groove inside a bore or housing. Confirm the type and groove dimensions for the assembly." },
    { q: "What tools are needed to install internal circlips?", a: "Internal circlip pliers compress the ring so it can enter the bore groove. Use plier tips that fit the ear holes and suit the circlip size." },
    { q: "Do you supply DIN 472 circlips in stainless steel?", a: "Stainless options are listed in the broader circlip catalogue. Confirm material, size, finish and availability for the requirement." },
  ],
  relatedProducts: [
    { name: "External Circlips DIN 471", slug: "external-circlip-din471", img: "/img/03_external_circlips_DIN471.png" },
    { name: "KM Lock Nuts", slug: "km-lock-nuts", img: "/img/KM-Lock-Nuts.jpg" },
    { name: "MB Lock Washer", slug: "mb-lock-washer", img: "/img/MB-Lock-Washer.jpg" },
  ],
  keywords: "internal circlip din 472 supplier pune, bore snap ring dealer india, din 472 circlip pune, b8 b100 circlip india, bore retaining ring supplier pune, internal retaining ring india",
};
export const metadata: Metadata = buildPromoMetadata(product);
export default function Page() {
  return <PromoProductLandingPage product={product} />;
}