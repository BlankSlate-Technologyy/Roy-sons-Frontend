import "./monte-vet.css";
import MonteVetThemeShell from "./components/MonteVetThemeShell";

export const metadata = {
  title: {
    default: "MONTE VET SERVICES | Compassionate Veterinary & Animal Healthcare",
    template: "%s | MONTE VET SERVICES",
  },
  description:
    "MONTE VET SERVICES provides comprehensive veterinary healthcare solutions for pets, livestock, and farm animals across Lahore and Islamabad, including 24/7 emergency care, surgery, diagnostics, vaccination, and mobile vet visits.",
  keywords: [
    "Monte Vet Services",
    "Veterinary Clinic Lahore",
    "Veterinary Hospital Islamabad",
    "24/7 Emergency Vet Care Pakistan",
    "Pet Vaccination & Surgery",
    "Digital X Ray Ultrasound Vet",
    "Livestock Veterinary Services Pakistan",
    "Artificial Insemination Dairy Farms",
    "Online Vet Telemedicine Consultation",
    "Pet Health Certificate Travel Export",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "MONTE VET SERVICES | Compassionate Care for Every Animal, Every Time.",
    description:
      "Full spectrum veterinary medicine, diagnostics, surgery, pet wellness, telemedicine, and livestock herd healthcare across Pakistan.",
    siteName: "MONTE VET SERVICES",
    images: [
      {
        url: "/monte-vet/hero-companion-clinic.jpg",
        width: 1200,
        height: 675,
        alt: "MONTE VET SERVICES Compassionate Veterinary Care",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MONTE VET SERVICES | Veterinary & Animal Healthcare",
    description:
      "Compassionate Care for Every Animal, Every Time. 25 specialized pet and livestock veterinary treatments in Lahore and Islamabad.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const VETERINARY_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "VeterinaryCare",
  name: "MONTE VET SERVICES",
  slogan: "Compassionate Care for Every Animal, Every Time.",
  description:
    "MONTE VET SERVICES provides comprehensive veterinary healthcare solutions for pets, livestock, and other animals including preventive medicine, advanced diagnostics, surgery, emergency care, and farm visits.",
  telephone: "+92-42-38924737",
  email: "care@montevetservices.com",
  areaServed: ["Lahore", "Islamabad", "Rawalpindi", "Punjab", "Pakistan"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Plot 14, Main Boulevard Veterinary Medical Complex, DHA Phase 5",
    addressLocality: "Lahore",
    addressRegion: "Punjab",
    addressCountry: "PK",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
  ],
};

export default function MonteVetLayout({ children }) {
  return (
    <MonteVetThemeShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(VETERINARY_SCHEMA) }}
      />
      {children}
    </MonteVetThemeShell>
  );
}
