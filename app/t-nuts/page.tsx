import type { Metadata } from "next";
import ProductLandingPage, { buildMetadata, ProductPageData } from "@/components/ProductLandingPage";

const product: ProductPageData = {
  slug: "t-nuts",
  name: "T-Nuts",
  category: "Industrial Fasteners",
  img: "/img/T-Nuts.jpg",
  tagline: "T-Nut Supplier in Pune",
  headline: "T-Nuts — Roll-In & Drop-In T-Nut Supplier in Pune",
  desc: "Roll-in and drop-in T-nuts for aluminium extrusion profiles. The listing gives 20-, 30- and 40-series compatibility, M4–M8 threads, carbon steel or stainless steel, and zinc- or nickel-plated finishes; confirm profile fitment.",
  longDesc: "T-nuts provide a threaded fixing point inside the T-slot channel of an aluminium extrusion profile. Roll-in designs typically tilt through the slot opening and rotate into position; drop-in designs are placed through the opening in the orientation intended by their design. Both must be checked against the exact profile. The correct choice depends on the extrusion's slot width and internal geometry as well as the required insertion method. The product listing describes compatibility with 20-, 30- and 40-series profiles and records M4 to M8 threads, carbon steel or stainless steel, and zinc-plated or nickel-plated finishes. Confirm the exact profile, slot dimensions, thread pitch, material and finish against the drawing before specifying.",
  specs: [
    ["Type", "Roll-in / Drop-in T-nut"],
    ["Compatibility", "20-, 30- and 40-series aluminium extrusion slots (verify slot geometry)"],
    ["Thread Size", "M4 to M8 listed; confirm pitch"],
    ["Material", "Carbon Steel / Stainless Steel"],
    ["Surface", "Zinc Plated / Nickel Plated"],
    ["Standard", "Industrial extrusion T-slot fastening"],
  ],
  applications: [
    "Aluminium extrusion machine frames",
    "CNC and 3D-printer frame assembly",
    "Workstation and conveyor structures",
    "Modular enclosures",
    "Fixtures and jigs",
  ],
  keywords: "t-nuts supplier pune, roll-in t-nut, drop-in t-nut, aluminium extrusion t-nut, t-slot nut M4 M8",
  relatedProducts: [
    { name: "Nylock Nuts", slug: "nylock-nuts", img: "/img/Nylock-Nuts.jpg" },
    { name: "Hex Bolts", slug: "hex-bolts", img: "/img/Hex-Bolts.jpg" },
    { name: "Allen Bolts", slug: "allen-bolts", img: "/img/Allen-Bolts.jpg" },
    { name: "Star Washers", slug: "star-washers", img: "/img/Star-Washers.jpg" },
  ],
  faqs: [
    {
      q: "What's the difference between roll-in and drop-in T-nuts?",
      a: "Roll-in designs typically tilt through the slot opening and rotate into position. Drop-in designs are placed through the opening in their intended orientation. End-fed sliding nuts are a distinct insertion type; confirm the exact nut and profile.",
    },
    {
      q: "Which extrusion profiles are listed as compatible?",
      a: "The product listing describes 20-series, 30-series and 40-series aluminium extrusion compatibility. Confirm the slot opening and internal geometry against the specific profile before ordering.",
    },
    {
      q: "Which thread sizes are listed?",
      a: "The listed thread range is M4 to M8. Confirm the exact diameter and pitch required for the mating bolt.",
    },
    {
      q: "What material and finish options are listed?",
      a: "Carbon steel and stainless steel are listed, with zinc-plated and nickel-plated surface options. Confirm the required combination for the selected size.",
    },
  ],
};

export const metadata: Metadata = buildMetadata(product);

export default function Page() {
  return <ProductLandingPage product={product} />;
}
