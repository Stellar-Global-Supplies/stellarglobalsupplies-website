import type { Metadata } from "next";
import PromoProductLandingPage, { buildPromoMetadata, PromoProductData } from "@/components/PromoProductLandingPage";

const product: PromoProductData = {
  slug: "external-circlip-din471",
  name: "External Circlips DIN 471",
  grade: "DIN 471",
  img: "/img/03_external_circlips_DIN471.png",
  tagline: "Reliable Shaft Retention Snap Rings",
  headline: "External Circlips DIN 471 — Shaft Snap Ring Supplier in Pune",
  metaDesc: "DIN 471 external circlips for shaft retention, listed A6–A100 sizes, spring steel 65Mn/C75S, phosphated or self-colour finish. Check groove details and request a quote.",
  desc: "DIN 471 external circlips in spring steel for axial retention of components on shafts. Catalogue-listed sizes A6 to A100.",
  longDesc: "DIN 471 external circlips fit into a groove on the outside of a shaft to provide an axial stop for assembled components. The catalogue lists A6 to A100 sizes and spring steel 65Mn/C75S with phosphated or self-colour finish options. External circlip pliers expand the ring so it can pass over the shaft; avoid excessive expansion and confirm the ring is fully seated in its groove. Check shaft and groove dimensions against the drawing.",
  sizes: ["A6 to A100"],
  specs: [
    ["Standard", "DIN 471, IS 3075"],
    ["Shaft Diameter", "A6 to A100 (listed sizes)"],
    ["Material", "Spring Steel (65Mn / C75S)"],
    ["Finish", "Phosphated / Self-colour"],
    ["Groove Standard", "DIN 471 groove dimensions"],
  ],
  features: [
    "DIN 471 shaft-retaining ring designation",
    "Catalogue-listed spring steel 65Mn / C75S",
    "Phosphated or self-colour finish options",
    "Confirm shaft and groove dimensions against drawing",
  ],
  applications: [
    "Bearing retention on shafts",
    "Gearbox & transmission shafts",
    "Motor output shafts",
    "Automotive axles & hubs",
    "Agricultural machinery",
  ],
  faqs: [
    { q: "How do I select the correct DIN 471 external circlip?", a: "External circlips are selected by shaft diameter. Confirm shaft diameter, groove diameter, groove width, ring thickness and material against the drawing." },
    { q: "Do you supply stainless steel DIN 471 circlips?", a: "Stainless options are listed in the broader circlip catalogue. Confirm material, size, finish and availability for the requirement." },
    { q: "What pliers are needed for DIN 471 external circlips?", a: "External circlip pliers expand the ring so it can pass over the shaft. Choose tips that fit the circlip ear holes and size, avoid excessive expansion, and ensure the ring seats fully in the groove." },
  ],
  relatedProducts: [
    { name: "Internal Circlips DIN 472", slug: "internal-circlips-din472", img: "/img/02_internal_circlips_DIN472.png" },
    { name: "MS Nylock Nut", slug: "ms-nylock-nut", img: "/img/01_nyloc_nut.png" },
    { name: "Dowel Pins", slug: "dowel-pins", img: "/img/Dowel-Pins.jpg" },
  ],
  keywords: "external circlip din 471 supplier pune, shaft snap ring dealer india, din 471 circlip pune, a6 a100 circlip india, shaft retaining ring supplier pune, external retaining ring india",
};
export const metadata: Metadata = buildPromoMetadata(product);
export default function Page() {
  return <PromoProductLandingPage product={product} />;
}