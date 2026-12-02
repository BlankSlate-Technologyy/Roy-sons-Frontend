"use client";

import { useEffect } from "react";

export default function MaxPakThemeWrapper({ children }) {
  useEffect(() => {
    document.body.classList.add("max-pak-theme");
    return () => {
      document.body.classList.remove("max-pak-theme");
    };
  }, []);

  return (
    <div className="max-pak-theme min-h-screen bg-white text-[#334155]">
      {children}
    </div>
  );
}
