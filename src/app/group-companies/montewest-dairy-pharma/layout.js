import { Montserrat } from "next/font/google";
import "./montewest.css";
import MontewestThemeShell from "./components/MontewestThemeShell";
import { MW_CONFIG } from "./data/site-config";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata = {
  title: {
    default: "MONTEWEST DAIRY PHARMA | Western Quality. Local Expertise. Healthier Animals.",
    template: "%s | MONTEWEST DAIRY PHARMA",
  },
  description:
    "MONTEWEST DAIRY PHARMA specializes in high-quality Western veterinary pharmaceuticals, strain-evaluated animal vaccines, precision animal nutrition, and Pakistan-specific disease protection for dairy cattle, buffaloes, sheep, goats, poultry, horses, camels, pets, aquaculture, and wildlife.",
  keywords: [
    "MONTEWEST DAIRY PHARMA",
    "Veterinary Pharmaceuticals Pakistan",
    "Animal Vaccines Pakistan",
    "FMD Vaccine Pakistan SAT1",
    "Lumpy Skin Disease Vaccine Cattle Pakistan",
    "Hemorrhagic Septicemia Buffalo Vaccine",
    "PPR Vaccine Goats Sheep Pakistan",
    "Dairy Mastitis Udder Care Pakistan",
    "Veterinary Cold Chain DRAP Compliance",
    "Animal Nutrition Supplements Pakistan",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "MONTEWEST DAIRY PHARMA | Western Quality. Local Expertise. Healthier Animals.",
    description:
      "Protecting Precious Animals, Advancing Pakistan’s Livestock Industry. Western veterinary medicines, vaccines, nutrition, and Pakistan-specific disease surveillance.",
    siteName: "MONTEWEST DAIRY PHARMA",
    images: [
      {
        url: "/montewest/hero-pakistan-surveillance.jpg",
        width: 1200,
        height: 675,
        alt: "MONTEWEST DAIRY PHARMA — Veterinary Pharmaceuticals & Animal Vaccines in Pakistan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MONTEWEST DAIRY PHARMA | Veterinary Pharmaceuticals & Animal Vaccines",
    description:
      "Western Quality. Local Expertise. Healthier Animals. Protecting Pakistan’s dairy, livestock, poultry, equine, and companion animals.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: MW_CONFIG.brandName,
  slogan: MW_CONFIG.tagline,
  description: MW_CONFIG.profile,
  email: MW_CONFIG.email,
  telephone: MW_CONFIG.phoneDisplay,
  areaServed: "Pakistan",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Plot 22-B, Veterinary Pharma & Biologics Enclave, Sundar / Raiwind Industrial Corridor",
    addressLocality: "Lahore",
    addressRegion: "Punjab",
    addressCountry: "PK",
  },
};

export default function MontewestLayout({ children }) {
  return (
    <MontewestThemeShell fontClassName={montserrat.variable}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_SCHEMA) }}
      />
      {children}
    </MontewestThemeShell>
  );
}
