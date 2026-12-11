import { Metadata } from "next";
import ProductLandingPage, { buildMetadata, ProductPageData } from "@/components/ProductLandingPage";

const product: ProductPageData = {
  slug: "ms-sheet",
  name: "MS Sheets",
  seoTitle: "MS Sheets Supplier in Pune | HR & CR Steel Sheets",
  category: "Mild Steel",
  img: "/img/MS-Sheet.jpg",
  tagline: "MS Sheets Supplier in Pune",
  headline: "MS Sheets — Mild Steel Sheet Supplier in Pune",
  desc: "HR and CR mild steel sheets, 0.8–25 mm thick, in 1250 × 2500 mm or custom sizes. Share type, dimensions and quantity for a fabrication quote.",
  longDesc: `Hot-rolled (HR) and cold-rolled (CR) mild steel sheets are used in fabrication, automotive parts, enclosures, tank fabrication and cladding. The catalogue lists IS 2062, 0.8 mm to 25 mm thickness, 1250 × 2500 mm or custom sizes, and mill-scale or pickled-and-oiled surfaces. Shearing and cut-to-size options are listed. Share your required type, dimensions, finish and quantity to confirm quotation details.`,
  specs: [
    [
        "Grade",
        "IS 2062, HR / CR"
    ],
    [
        "Thickness",
        "0.8 mm to 25 mm"
    ],
    [
        "Sheet Size",
        "1250\u00d72500 mm / Custom"
    ],
    [
        "Type",
        "HR (Hot Rolled), CR (Cold Rolled)"
    ],
    [
        "Surface",
        "Mill Scale / Pickled & Oiled"
    ],
],
  applications: [
    "Body panels",
    "Industrial enclosures",
    "Tank fabrication",
    "Automotive parts",
    "Building cladding"
],
  keywords: "ms sheets supplier pune, mild steel sheets pune, hr ms sheets, cr ms sheets, ms sheet 0.8 mm to 25 mm, ms sheets cut to size, 1250 x 2500 ms sheets",
  relatedProducts: [
    {
        "name": "MS Chequered Plate",
        "slug": "ms-chequered-plate",
        "img": "/img/Chequered-plate.jpg"
    },
    {
        "name": "MS Galvanised Sheets",
        "slug": "ms-galvanised-sheets",
        "img": "/img/Galvanised-Sheets.jpg"
    },
    {
        "name": "MS Flats",
        "slug": "ms-flats",
        "img": "/img/MS-Flats.jpg"
    }
],
  faqs: [
    {
        "q": "What is the difference between HR and CR steel sheet?",
        "a": "HR (Hot Rolled) sheets are produced at high temperature and have a mill scale surface \u2014 suited for structural and general fabrication. CR (Cold Rolled) sheets are processed further at room temperature for a smoother surface, with the intended finish and dimensional requirements confirmed against the purchase specification."
    },
    {
        "q": "Do you offer shearing / cut-to-size for MS sheets?",
        "a": "The catalogue lists shearing and cut-to-size options. Share the required dimensions, tolerance, sheet type and quantity so the specific requirement can be reviewed for quotation."
    }
],
};

export const metadata: Metadata = buildMetadata(product);

export default function Page() {
  return <ProductLandingPage product={product} />;
}
