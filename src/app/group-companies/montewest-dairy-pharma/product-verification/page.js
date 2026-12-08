import { Suspense } from "react";
import VerificationClient from "../components/VerificationClient";

export const metadata = {
  title: "Product Verification | QR Authenticity, Batch Number & Expiry Check",
  description:
    "Verify MONTEWEST DAIRY PHARMA veterinary vaccines and pharmaceuticals instantly via QR serial or batch number. Check expiry dates, 2°C–8°C cold-chain status, and report suspected counterfeit stock.",
};

export default function MontewestVerificationPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <VerificationClient />
    </Suspense>
  );
}
