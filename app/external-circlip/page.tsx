import { Metadata } from "next";
import ProductLandingPage, { buildMetadata, ProductPageData } from "@/components/ProductLandingPage";

const product: ProductPageData = {
  slug: "external-circlip",
  name: "External Circlip",
  category: "Industrial Fasteners",
  img: "/img/External-Circlip.png",
  tagline: "External Circlip Supplier in Pune",
  headline: "External Circlips — DIN 471 Shaft Snap Ring Supplier in Pune",
  desc: "External circlips for shaft retention. The broader listing shows Ø3–Ø300 mm; the DIN 471 detail lists A6–A100. Confirm the exact size designation, shaft and groove dimensions, material and finish.",
  longDesc: `External circlips (shaft retaining rings) fit a groove on the outside of a shaft to provide an axial stop for components such as bearings, gears and bushes. The broader catalogue page lists Ø3 mm to Ø300 mm; the DIN 471 detail page lists A6 to A100. These range labels are not directly interchangeable, so confirm the exact size designation and shaft/groove dimensions against the drawing. The broader listing includes spring steel, SS 304 and SS 316; the DIN 471 detail lists 65Mn/C75S spring steel and phosphated or self-colour finishes. Confirm material, finish and dimensions for the required size.`,
  specs: [
    [
        "Standard",
        "DIN 471, IS 3075"
    ],
    [
        "Size designation",
        "Broader listing: Ø3–Ø300 mm; DIN 471 detail: A6–A100. Confirm the exact size and groove dimensions."
    ],
    [
        "Material",
        "Spring Steel, SS 304, SS 316"
    ],
    [
        "Finish",
        "Phosphated / Self-colour"
    ],
    [
        "Thickness",
        "0.4 mm to 4.0 mm"
    ],

],
  applications: [
    "Bearing retention on shafts",
    "Gearboxes",
    "Motor assemblies",
    "Automotive axles",
    "Pump shafts"
],
  keywords: "external circlip supplier pune, din 471 external circlip, shaft retaining ring supplier, external circlip sizes, retaining ring supplier india",
  relatedProducts: [
    {
        "name": "External Circlips DIN 471",
        "slug": "external-circlip-din471",
        "img": "/img/03_external_circlips_DIN471.png"
    },
    {
        "name": "Internal Circlip",
        "slug": "internal-circlip",
        "img": "/img/Internal-Circlip.png"
    },
    {
        "name": "KM Lock Nuts",
        "slug": "km-lock-nuts",
        "img": "/img/KM-Lock-Nuts.jpg"
    },
    {
        "name": "Dowel Pins",
        "slug": "dowel-pins",
        "img": "/img/Dowel-Pins.jpg"
    }
],
  faqs: [
    {
        "q": "What is the difference between DIN 471 and DIN 472 circlips?",
        "a": "DIN 471 external circlips seat in a groove on the outside of a shaft. DIN 472 internal circlips seat in a groove inside a bore or housing. Select the ring to match the drawing and groove dimensions."
    },
    {
        "q": "Which materials and finishes are listed for external circlips?",
        "a": "The broader listing includes spring steel, SS 304 and SS 316. The DIN 471 detail lists 65Mn/C75S spring steel with phosphated or self-colour finishes. Confirm the material and finish for the required size."
    },
    {
        "q": "How do I choose the correct external circlip size?",
        "a": "Confirm shaft diameter, groove diameter, groove width, tolerance, ring thickness and the applicable designation. Do not select by shaft diameter alone; check the drawing or specification."
    },
  ],
};

export const metadata: Metadata = buildMetadata(product);

export default function Page() {
  return <ProductLandingPage product={product} />;
}
