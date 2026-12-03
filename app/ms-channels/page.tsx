import { Metadata } from "next";
import ProductLandingPage, { buildMetadata, ProductPageData } from "@/components/ProductLandingPage";

const product: ProductPageData = {
  slug: "ms-channels",
  name: "MS Channels",
  seoTitle: "MS Channel Supplier in Pune | ISMC Sections",
  category: "Mild Steel",
  img: "/img/Channels.jpg",
  tagline: "MS Channel Supplier in Pune",
  headline: "MS Channels — Mild Steel ISMC Sections",
  desc: "MS/ISMC channels listed from ISMC 75 to 400, with 6 m or 12 m lengths. Share section designation, grade, quantity and drawing for a quotation.",
  longDesc: "The catalogue lists mild steel channels in ISMC section designations from 75 to 400. Listed details include flange widths from 40 mm to 100 mm, standard lengths of 6 m or 12 m, IS 2062 and mill-finish surface. Section dimensions and mass vary by designation, so confirm the exact section, grade, length and applicable specification against the drawing or purchase requirement before ordering.",
  specs: [
    ["Grade / designation", "IS 2062, ISMC (listed)"],
    ["Section range", "ISMC 75 to ISMC 400 (listed)"],
    ["Flange width", "40 mm to 100 mm (listed range; verify by section)"],
    ["Length", "6 m or 12 m (listed)"],
    ["Surface", "Mill finish"],
  ],
  applications: [
    "Structural frames",
    "Equipment supports",
    "Cable support structures",
    "Fabricated platforms",
    "Industrial frameworks"
  ],
  keywords: "ms channel supplier pune, ismc channel supplier, mild steel c channel, ismc 100 channel, ismc 150 channel",
  relatedProducts: [
    { name: "MS Angles", slug: "ms-angles", img: "/img/MS-Angles.jpg" },
    { name: "MS Flats", slug: "ms-flats", img: "/img/MS-Flats.jpg" },
    { name: "MS Square Tubes", slug: "ms-square-tubes", img: "/img/Square-Tubes.jpg" }
  ],
  faqs: [
    {
      q: "Which ISMC section designations are listed?",
      a: "The catalogue lists ISMC 75 to ISMC 400. Confirm the exact section designation and dimensions against the project drawing before requesting a quotation."
    },
    {
      q: "Which lengths are listed for MS channels?",
      a: "The listed standard lengths are 6 m and 12 m. Share the required length and any cutting requirement for confirmation."
    },
    {
      q: "Are flange width and section dimensions the same for every ISMC size?",
      a: "No. Dimensions vary by section designation. The catalogue lists a flange-width range of 40 mm to 100 mm; use the exact section drawing or applicable section specification for dimensional checks."
    },
    {
      q: "What details should I include in an MS channel RFQ?",
      a: "Share the ISMC designation, required grade or standard, length, quantity, drawing and delivery location. Include any cutting or inspection requirements that apply to the order."
    }
  ],
};

export const metadata: Metadata = buildMetadata(product);

export default function Page() {
  return <ProductLandingPage product={product} />;
}
