import { Metadata } from "next";
import ProductLandingPage, { buildMetadata, ProductPageData } from "@/components/ProductLandingPage";

const product: ProductPageData = {
  slug: "nylock-nuts",
  name: "Nylock Nuts",
  category: "Industrial Fasteners",
  img: "/img/Nylock-Nuts.jpg",
  tagline: "Nylock Nut Supplier in Pune",
  headline: "Nylock Nuts — Nylon Insert Lock Nut Supplier in Pune",
  desc: "Nylon-insert lock nuts for vibration-resistant fastening. The catalogue lists M4–M48, Grade 8 MS (confirm property class), SS 304 and SS 316 options. DIN 985 is listed; confirm nut form, pitch and property class.",
  longDesc: `Nylon-insert lock nuts use a polymer insert that creates prevailing resistance on the mating thread. The catalogue lists DIN 985; confirm the exact nut form, height, thread pitch, material class and finish against the drawing before specifying. ISO 7042 is an all-metal prevailing-torque nut standard and should not be used to describe a nylon-insert nut.`,
  specs: [
    ["Standard", "DIN 985 listed (nylon-insert form; verify dimensions)"],
    ["Thread", "M4 to M48 listed"],
    ["Material", "Grade 8 MS (confirm property class), SS 304, SS 316"],
    ["Insert", "Nylon (PA 66)"],
    ["Finish", "Zinc / HDG / Self-colour"],
  ],
  applications: [
    "Automotive assemblies",
    "Conveyor systems",
    "Pumps & motors",
    "Agricultural equipment",
    "Structural joints"
  ],
  keywords: "nylock nut supplier pune, nylon insert lock nut india, din 985 nut dealer pune, ms nylock nut pune, vibration resistant nut supplier",
  relatedProducts: [
    { name: "Castle Nuts", slug: "castle-nuts", img: "/img/Castle-nuts.jpg" },
    { name: "Hex Bolts", slug: "hex-bolts", img: "/img/Hex-Bolts.jpg" },
    { name: "Studs", slug: "studs", img: "/img/Studs.jpg" },
  ],
  faqs: [
    {
      q: "Up to what temperature can nylon-insert lock nuts be used?",
      a: "Temperature limits depend on the insert material and specific nut. The catalogue for the MS Nylock Nut listing specifies PA 66 and −30°C to +110°C; confirm the selected product and service conditions."
    },
    {
      q: "Are nylock nuts reusable?",
      a: "Prevailing locking resistance can decrease with repeated use. Follow the drawing, manufacturer instructions and inspection criteria; do not assume a fixed reuse count."
    },
    {
      q: "What should I specify for a nylock nut quotation?",
      a: "Share thread size and pitch, nut form or height, material/property class, insert, finish, quantity and application so the exact requirement can be checked."
    }
  ],
};
export const metadata: Metadata = buildMetadata(product);
export default function Page() {
  return <ProductLandingPage product={product} />;
}