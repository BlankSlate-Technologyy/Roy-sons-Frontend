"use client";

import { useEffect } from "react";

export default function MonteVetThemeShell({ children }) {
  useEffect(() => {
    document.body.classList.add("monte-vet-theme");
    return () => {
      document.body.classList.remove("monte-vet-theme");
    };
  }, []);

  return (
    <div className="monte-vet-theme min-h-screen bg-white text-[#0F172A] antialiased">
      {children}
    </div>
  );
}
