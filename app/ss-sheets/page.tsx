import { Metadata } from "next";
import ProductLandingPage, { buildMetadata, ProductPageData } from "@/components/ProductLandingPage";

const product: ProductPageData = {
  slug: "ss-sheets",
  name: "SS Sheets",
  category: "Stainless Steel",
  img: "/img/SS-Sheets.jpg",
  tagline: "SS Sheet Supplier in Pune",
  headline: "SS Sheets — Stainless Steel Sheet Supplier in Pune",
  desc: "SS 202, 304 & 316 sheets, 0.5–10 mm, in 2B, No.4, mirror and hairline finishes. Listed sizes: 1219×2438 and 1500×3000 mm. Request a quote.",
  longDesc: `The catalogue lists stainless steel sheets in grades 202, 304 and 316, with thicknesses from 0.5 mm to 10 mm. Listed sheet sizes are 1219 × 2438 mm and 1500 × 3000 mm. Finishes include 2B, No.4, mirror (#8) and hairline; listed standards are ASTM A240 and JIS G4304. Confirm grade, thickness, dimensions, finish and applicable standard against the drawing or specification before ordering.`,
  specs: [
    [
        "Grade",
        "SS 202, SS 304, SS 316"
    ],
    [
        "Thickness",
        "0.5 mm to 10 mm"
    ],
    [
        "Sheet Size",
        "1219\u00d72438 mm / 1500\u00d73000 mm"
    ],
    [
        "Finish",
        "2B / No.4 / Mirror (#8) / Hairline"
    ],
    [
        "Standards",
        "ASTM A240, JIS G4304"
    ],
],
  applications: [
    "Kitchen equipment",
    "Cladding & facades",
    "Chemical vessels",
    "Elevator interiors",
    "Pharmaceutical tables"
],
  keywords: "ss sheet supplier pune, stainless steel sheet pune, grade 304 sheet dealer, mirror finish ss sheet pune, ss 316 sheet india",
  relatedProducts: [
    {
        "name": "SS Circles",
        "slug": "ss-circles",
        "img": "/img/SS-Circles.jpg"
    },
    {
        "name": "SS Flats",
        "slug": "ss-flats",
        "img": "/img/SS-Flats.jpg"
    },
    {
        "name": "SS Channels",
        "slug": "ss-channels",
        "img": "/img/SS-Channels.jpg"
    }
],
  faqs: [
    {
      q: "Which grades and thicknesses are listed for SS sheets?",
      a: "The catalogue lists SS 202, SS 304 and SS 316 in 0.5 mm to 10 mm thickness. Confirm the required grade and thickness against your drawing or specification."
    },
    {
      q: "Which sheet sizes and finishes are listed?",
      a: "Listed sizes are 1219 × 2438 mm and 1500 × 3000 mm. Finishes include 2B, No.4, mirror (#8) and hairline. Confirm the required finish and size before quotation."
    },
    {
      q: "What is the difference between 2B, No.4, mirror and hairline finishes?",
      a: "2B is a mill finish with a smooth, moderately reflective appearance; No.4 is a brushed directional finish; mirror (#8) is highly reflective; hairline has a linear appearance. Confirm the required finish or sample against the project specification."
    },
    {
      q: "What details should I share for an SS sheet quotation?",
      a: "Share grade, thickness, sheet size, finish, applicable standard and quantity. Include a drawing or specification when the requirement has tolerances or special surface criteria."
    }
  ],
};

export const metadata: Metadata = buildMetadata(product);

export default function Page() {
  return <ProductLandingPage product={product} />;
}
