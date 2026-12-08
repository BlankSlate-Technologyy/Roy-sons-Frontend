import { Suspense } from "react";
import VaccinesClient from "../components/VaccinesClient";

export const metadata = {
  title: "Our Vaccines | Complete Veterinary Vaccine Catalogue for Pakistan",
  description:
    "Explore MONTEWEST DAIRY PHARMA’s complete proposed veterinary vaccine portfolio for Pakistan covering Cattle & Buffaloes (18), Sheep & Goats (12), Poultry (18), Equine (7), Dogs (10), Cats (7), and Other Animals (Camels, Rabbits, Pigeons, Fish, Wildlife).",
};

export default function MontewestVaccinesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <VaccinesClient />
    </Suspense>
  );
}
