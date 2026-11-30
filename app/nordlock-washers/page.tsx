import type { Metadata } from "next";
import ProductLandingPage, { buildMetadata, ProductPageData } from "@/components/ProductLandingPage";

const product: ProductPageData = {
  slug: "nordlock-washers",
  name: "Nordlock Washers",
  category: "Industrial Fasteners",
  img: "/img/Nordlock-Washer.jpg",
  tagline: "Wedge-Lock Washer Supplier in Pune",
  headline: "Nordlock Washers — Wedge-Lock Washer Supplier in Pune",
  desc: "Wedge-lock washer pairs use cams facing each other and outward serrations to resist loosening under vibration when correctly installed with suitable preload and joint design.",
  longDesc: "Wedge-lock washer pairs have cams on one face and serrations on the other. In the installed pair, the cams face each other and the serrations face outward to engage the bolt or nut bearing face and the joint surface. The cam geometry creates a wedge effect during loosening rotation. Correct installation, compatible fasteners, preload and joint design remain important.",
  specs: [
    ["Type", "Wedge-locking washer pair"],
    ["Size Range", "M6 to M24 (catalogue-listed)"],
    ["Material", "Hardened Carbon Steel"],
    ["Surface", "Delta Coat / Zinc Flake"],
    ["Compatibility", "Standard hex bolts & nuts, grade 8.8+ (listed)"],
    ["Principle", "Wedge-locking cam geometry"],
  ],
  applications: [
    "Mining & earthmoving equipment",
    "Construction & heavy machinery",
    "Wind turbine tower joints",
    "Rail & infrastructure bolted connections",
    "Heavy industrial machinery frames",
  ],
  keywords: "nordlock washer supplier pune, wedge lock washer dealer india, nordlock m6 m24 pune, bolt locking washer pune, anti-vibration washer supplier india, cam lock washer pune",
  relatedProducts: [
    { name: "Nylock Nuts", slug: "nylock-nuts", img: "/img/Nylock-Nuts.jpg" },
    { name: "MB Lock Washer", slug: "mb-lock-washer", img: "/img/MB-Lock-Washer.jpg" },
    { name: "Hex Bolts", slug: "hex-bolts", img: "/img/Hex-Bolts.jpg" },
    { name: "KM Lock Nuts", slug: "km-lock-nuts", img: "/img/KM-Lock-Nuts.jpg" },
  ],
  faqs: [
    {
      q: "How are wedge-lock washers different from spring washers?",
      a: "Spring washers rely on spring action. Wedge-lock pairs use serrations that engage the mating surfaces and cams that face each other to create a wedge effect. Joint design, suitable preload and installation remain important."
    },
    {
      q: "How should the washer pair be oriented?",
      a: "Place the pair with cam faces against each other and serrations facing outward toward the bolt or nut bearing face and the joint surface. Confirm installation instructions for the selected washer."
    },
    {
      q: "What bolt grade is listed for these washers?",
      a: "The catalogue lists compatibility with standard hex bolts and nuts, Grade 8.8 or higher. Confirm the joint and fastener specification before use."
    },
    {
      q: "Which sizes and surfaces are listed?",
      a: "The catalogue lists M6 to M24 pairs in hardened carbon steel with Delta Coat or zinc-flake surface options. Confirm the exact size and finish."
    }
  ],
};
export const metadata: Metadata = buildMetadata(product);
export default function Page() {
  return <ProductLandingPage product={product} />;
}