import { Metadata } from "next";
import ProductLandingPage, { buildMetadata, ProductPageData } from "@/components/ProductLandingPage";

const product: ProductPageData = {
  slug: "ms-round-pipes",
  name: "MS Round Pipes",
  category: "Mild Steel",
  img: "/img/MS-Round-Pipes.jpg",
  tagline: "MS Round Pipe Supplier in Pune",
  headline: "MS Round Pipes — Mild Steel Pipe Supplier in Pune",
  desc: "ERW and seamless mild steel round pipes in listed ½–24 inch nominal sizes. Share standard, nominal size, schedule, type and quantity for a quotation.",
  longDesc: `Mild steel round pipes are listed in ERW (electric-resistance-welded) and seamless types, with IS 1239 and IS 3589 standards in the catalogue. The size range is stated as ½ inch to 24 inch nominal pipe size. Nominal size is not the actual outside diameter; confirm the actual OD, wall thickness or schedule against the applicable standard and drawing before specifying. Black and galvanised surface options are listed.`,
  specs: [
    ["Standards", "IS 1239, IS 3589 (listed)"],
    ["Nominal Pipe Size", "½ inch to 24 inch"],
    ["Schedule", "Sch 20 / 40 / 80 / XH"],
    ["Type", "ERW & Seamless"],
    ["Surface", "Black / Galvanised"],
  ],
  applications: [
    "Fluid pipelines",
    "Structural columns",
    "Scaffolding",
    "Hydraulic systems",
    "General fabrication"
  ],
  keywords: "ms round pipe supplier pune, mild steel pipe pune, erw pipe dealer pune, ms pipe supplier india, structural pipe supplier",
  relatedProducts: [
    { name: "MS Square Tubes", slug: "ms-square-tubes", img: "/img/Square-Tubes.jpg" },
    { name: "MS Channels", slug: "ms-channels", img: "/img/Channels.jpg" },
    { name: "MS Sheet", slug: "ms-sheet", img: "/img/MS-Sheet.jpg" },
  ],
  faqs: [
    {
      q: "What is the difference between ERW and seamless MS pipe?",
      a: "ERW pipe has a longitudinal welded seam; seamless pipe is manufactured without that seam. Select the type required by the drawing and service conditions."
    },
    {
      q: "Does ½ inch nominal pipe size mean a ½ inch outside diameter?",
      a: "No. Nominal pipe size is a designation, not the actual outside diameter. Confirm the actual OD and wall thickness for the selected size and standard."
    },
    {
      q: "Which schedules are listed for MS round pipes?",
      a: "The catalogue lists Schedule 20, 40, 80 and XH. Confirm the schedule and dimensions required for your application."
    }
  ],
};
export const metadata: Metadata = buildMetadata(product);
export default function Page() {
  return <ProductLandingPage product={product} />;
}