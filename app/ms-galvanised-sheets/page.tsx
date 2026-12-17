import { Metadata } from "next";
import ProductLandingPage, { buildMetadata, ProductPageData } from "@/components/ProductLandingPage";

const product: ProductPageData = {
  slug: "ms-galvanised-sheets",
  name: "MS Galvanised Sheets",
  seoTitle: "GI & Galvanised Sheet Supplier in Pune | Stellar Global Supplies",
  category: "Mild Steel",
  img: "/img/Galvanised-Sheets.jpg",
  tagline: "Galvanised Sheet Supplier in Pune",
  headline: "MS Galvanised Sheets — Zinc-Coated Sheet Supplier in Pune",
  desc: "MS/GI galvanised sheets in Pune: 0.25–3.2 mm, Z120/Z180/Z275, hot-dip or electro-galvanised. 1220×2440 mm or custom sizes. Request a quote.",
  longDesc: `The catalogue lists mild-steel galvanised sheets in hot-dip and electro-galvanised types, with IS 277 and JIS G3302 standards listed. Options include 0.25 mm to 3.2 mm thickness, Z120 / Z180 / Z275 coating designations and 1220 × 2440 mm or custom sheet sizes. Confirm the required standard, coating designation, thickness, size and application before ordering.`,
  specs: [
    ["Standards", "IS 277, JIS G3302 (listed)"],
    ["Thickness", "0.25 mm to 3.2 mm"],
    ["Coating", "Z120 / Z180 / Z275 g/m²"],
    ["Type", "Hot-Dip (HDG) & Electro-Galvanised"],
    ["Sheet Size", "1220 × 2440 mm / Custom"],
  ],
  applications: [
    "Roofing & cladding",
    "Electrical panels",
    "HVAC ducting",
    "Automotive body parts",
    "Agricultural sheds"
  ],
  keywords: "galvanised sheet supplier pune, gi sheet dealer india, zinc coated sheet pune, galvanised steel sheet pune, hdg sheet supplier",
  relatedProducts: [
    { name: "MS Sheet", slug: "ms-sheet", img: "/img/MS-Sheet.jpg" },
    { name: "MS Chequered Plate", slug: "ms-chequered-plate", img: "/img/Chequered-plate.jpg" },
    { name: "MS Channels", slug: "ms-channels", img: "/img/Channels.jpg" },
  ],
  faqs: [
    {
      q: "Which thicknesses are listed for MS galvanised sheets?",
      a: "The catalogue lists 0.25 mm to 3.2 mm. Confirm the required thickness and tolerance for the application."
    },
    {
      q: "Which coating designations are listed?",
      a: "The catalogue lists Z120, Z180 and Z275. Confirm the required coating designation and its basis against the applicable specification."
    },
    {
      q: "What sheet sizes and galvanising types are listed?",
      a: "The catalogue lists 1220 × 2440 mm or custom sizes, and hot-dip or electro-galvanised types. Confirm the exact requirement before quotation."
    },
    {
      q: "How should I compare Z120, Z180 and Z275 coating designations?",
      a: "The catalogue lists Z120, Z180 and Z275. Confirm the applicable standard, coating-mass basis and required designation on the project specification before comparing or ordering."
    },
    {
      q: "What details should I share for an MS/GI sheet quotation?",
      a: "Share the required standard, galvanising type, coating designation, thickness, sheet size, quantity and application so the requirement can be checked against the specification."
    }
  ],
};
export const metadata: Metadata = buildMetadata(product);
export default function Page() {
  return <ProductLandingPage product={product} />;
}