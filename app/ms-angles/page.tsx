import { Metadata } from "next";
import ProductLandingPage, { buildMetadata, ProductPageData } from "@/components/ProductLandingPage";

const product: ProductPageData = {
  slug: "ms-angles",
  name: "MS Angles",
  category: "Mild Steel",
  img: "/img/MS-Angles.jpg",
  tagline: "MS Angle Supplier in Pune",
  headline: "MS Angles — Mild Steel Angle Supplier in Pune",
  desc: "Mild steel equal and unequal angles for structural frameworks and fabrication. Catalogue-listed IS 2062 E250 grade and section sizes; share your drawing and quantity for a quotation.",
  longDesc: `The Stellar Global Supplies catalogue lists mild steel angles in equal-leg and unequal-leg sections, with IS 2062 E250 shown as the grade. Listed size options range from 20 × 20 × 3 mm to 200 × 200 × 20 mm, with standard 6 m / 12 m lengths or cut-to-size requirements. Confirm the exact section dimensions, grade, length, surface condition and quantity against your drawing or purchase specification before ordering.`,
  specs: [
    ["Grade", "IS 2062, E250 (catalogue-listed)"],
    ["Size Range", "20 × 20 × 3 mm to 200 × 200 × 20 mm (catalogue-listed)"],
    ["Section Type", "Equal & Unequal Leg"],
    ["Length", "Standard 6 m / 12 m or cut-to-size requirement"],
    ["Surface", "Mill Finish / Painted (catalogue-listed)"],
  ],
  applications: [
    "Structural frameworks",
    "Roof trusses",
    "Tower fabrication",
    "Conveyor structures",
    "Industrial sheds"
  ],
  keywords: "ms angle supplier pune, mild steel angle pune, ms angle dealer india, structural steel angle pune, is 2062 angle supplier",
  relatedProducts: [
    {
      "name": "MS Flats",
      "slug": "ms-flats",
      "img": "/img/MS-Flats.jpg"
    },
    {
      "name": "MS Channels",
      "slug": "ms-channels",
      "img": "/img/Channels.jpg"
    },
    {
      "name": "MS Sheet",
      "slug": "ms-sheet",
      "img": "/img/MS-Sheet.jpg"
    }
],
  faqs: [
    {
      "q": "What lengths are listed for MS angles?",
      "a": "The catalogue lists standard 6 m and 12 m lengths, as well as cut-to-size requirements. Share the required length and quantity so the details can be confirmed for your quotation."
    },
    {
      "q": "Which grade is listed for MS angles?",
      "a": "The catalogue lists IS 2062 E250. Confirm the required grade and applicable specification against your drawing or purchase requirement."
    },
    {
      "q": "Are equal-leg and unequal-leg MS angles listed?",
      "a": "The catalogue lists both equal-leg and unequal-leg sections. Share the leg dimensions and thickness shown on your drawing to identify the required section."
    }
  ],
};

export const metadata: Metadata = buildMetadata(product);

export default function Page() {
  return <ProductLandingPage product={product} />;
}
