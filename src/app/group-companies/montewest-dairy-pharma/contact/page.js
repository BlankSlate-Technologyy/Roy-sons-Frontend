import { Suspense } from "react";
import ContactClient from "../components/ContactClient";

export const metadata = {
  title: "Contact Us | Sales, Technical Veterinary Support & Pakistan Hubs",
  description:
    "Contact MONTEWEST DAIRY PHARMA for veterinary technical support, commercial sales, cold-chain distribution, DRAP regulatory matters, or Western manufacturer partnerships across Lahore, Islamabad, and Karachi.",
};

export default function MontewestContactPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <ContactClient />
    </Suspense>
  );
}
