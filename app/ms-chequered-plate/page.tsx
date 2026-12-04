import { Metadata } from "next";
import ProductLandingPage, { buildMetadata, ProductPageData } from "@/components/ProductLandingPage";

const product: ProductPageData = {
  slug: "ms-chequered-plate",
  name: "MS Chequered Plate",
  seoTitle: "MS Chequered Plate Supplier in Pune | Tread Plate",
  category: "Mild Steel",
  img: "/img/Chequered-plate.jpg",
  tagline: "MS Chequered Plate Supplier in Pune",
  headline: "MS Chequered Plates — Tread Plate Specifications",
  desc: "MS chequered (tread) plates with raised diamond or lentil pattern, listed in 2.5–10 mm base thickness and 1250 × 2500 mm / custom sizes.",
  longDesc: `MS chequered plates, also called tread plates, have a raised diamond or lentil pattern. The catalogue lists hot-rolled, mill-finish plates with a 2.5 mm to 10 mm base thickness and 1250 × 2500 mm or custom sheet sizes. Confirm the required pattern, base thickness, sheet dimensions, grade reference and quantity against the purchase specification before requesting a quotation.`,
  specs: [
    ["Grade / standard reference", "IS 3502, IS 2062 (listed)"],
    ["Base thickness", "2.5 mm to 10 mm (listed)"],
    ["Pattern", "Diamond / Lentil (Teardrop)"],
    ["Sheet size", "1250 × 2500 mm / Custom (listed)"],
    ["Surface", "Hot rolled, mill finish"],
  ],
  applications: [
    "Industrial flooring",
    "Loading ramps",
    "Stair treads",
    "Vehicle floor plates",
    "Marine decking"
  ],
  keywords: "ms chequered plate supplier pune, tread plate dealer india, anti-slip plate pune, diamond plate supplier, ms floor plate",
  relatedProducts: [
    { name: "MS Sheet", slug: "ms-sheet", img: "/img/MS-Sheet.jpg" },
    { name: "MS Galvanised Sheets", slug: "ms-galvanised-sheets", img: "/img/Galvanised-Sheets.jpg" },
    { name: "MS Angles", slug: "ms-angles", img: "/img/MS-Angles.jpg" }
  ],
  faqs: [
    {
      q: "What base thicknesses are listed for MS chequered plates?",
      a: "The catalogue lists a base-thickness range of 2.5 mm to 10 mm. Confirm the required thickness and whether the stated value refers to the base metal, excluding the raised pattern."
    },
    {
      q: "Which patterns are listed?",
      a: "The listed patterns are diamond and lentil (teardrop). State the required pattern in the enquiry."
    },
    {
      q: "What sheet dimensions are listed?",
      a: "The catalogue lists 1250 × 2500 mm sheets and custom sizes. Confirm the required dimensions for the specific enquiry."
    },
    {
      q: "What details should I include in a chequered plate RFQ?",
      a: "Share the grade or standard reference, base thickness, pattern, sheet dimensions, quantity and any project drawing or inspection requirement."
    }
  ],
};

export const metadata: Metadata = buildMetadata(product);

export default function Page() {
  return <ProductLandingPage product={product} />;
}
