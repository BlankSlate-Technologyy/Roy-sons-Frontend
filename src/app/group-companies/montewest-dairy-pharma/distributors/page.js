import { Suspense } from "react";
import DistributorsClient from "../components/DistributorsClient";

export const metadata = {
  title: "Become a Distributor | B2B Dealer, Veterinary Doctor & Wholesale Quote Portal",
  description:
    "Partner with MONTEWEST DAIRY PHARMA across Pakistan: apply for regional cold-chain distributorship, register as an RVMP-licensed veterinary doctor, or submit wholesale quotation requests for dairy, livestock, and poultry farms.",
};

export default function MontewestDistributorsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <DistributorsClient />
    </Suspense>
  );
}
