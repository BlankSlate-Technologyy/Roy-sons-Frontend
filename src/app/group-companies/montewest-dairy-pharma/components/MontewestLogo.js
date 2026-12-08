"use client";

import React from "react";

// Modern Pharmaceutical Shield Logo incorporating:
// 1) Precision pharmaceutical shield (#103B65 & #008D80)
// 2) Stylized bovine/livestock head silhouette
// 3) Clinical medical cross (#FFFFFF / #70B544)
// 4) Scientific molecular hexagon & orbital node bonds
export default function MontewestLogo({ variant = "light", size = "md", showTagline = false }) {
  const isDark = variant === "dark";
  const iconDim = size === "lg" ? 52 : size === "sm" ? 36 : 44;

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <svg
        width={iconDim}
        height={iconDim}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 drop-shadow-sm"
      >
        <defs>
          <linearGradient id="mwShieldGrad" x1="8" y1="6" x2="56" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#103B65" />
            <stop offset="60%" stopColor="#0E5E76" />
            <stop offset="100%" stopColor="#008D80" />
          </linearGradient>
          <linearGradient id="mwAccentGrad" x1="16" y1="16" x2="52" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#70B544" />
            <stop offset="100%" stopColor="#008D80" />
          </linearGradient>
        </defs>

        {/* Outer Pharmaceutical Shield */}
        <path
          d="M32 4L54 12.5V29.5C54 44.2 44.6 54.9 32 60C19.4 54.9 10 44.2 10 29.5V12.5L32 4Z"
          fill="url(#mwShieldGrad)"
          stroke={isDark ? "#EAF4F8" : "#103B65"}
          strokeOpacity={isDark ? "0.45" : "0.18"}
          strokeWidth="1.8"
        />

        {/* Inner Molecular Hexagon Ring */}
        <path
          d="M32 10.5L47.5 19.5V37.5L32 46.5L16.5 37.5V19.5L32 10.5Z"
          stroke="#EAF4F8"
          strokeOpacity="0.28"
          strokeWidth="1.2"
        />

        {/* Scientific Molecular Bonds & Nodes */}
        <circle cx="32" cy="10.5" r="2.2" fill="#70B544" />
        <circle cx="47.5" cy="19.5" r="2.2" fill="#EAF4F8" />
        <circle cx="16.5" cy="19.5" r="2.2" fill="#EAF4F8" />
        <circle cx="47.5" cy="37.5" r="2.1" fill="#70B544" />
        <circle cx="16.5" cy="37.5" r="2.1" fill="#70B544" />

        {/* Stylized Dairy / Livestock Silhouette (Horns + Head Crest) */}
        <path
          d="M19 23.5C21.2 19.2 25.4 18.2 27.6 21.8C29.4 20.9 34.6 20.9 36.4 21.8C38.6 18.2 42.8 19.2 45 23.5C43.1 24.4 40.8 24.8 39.4 24.2L37.4 33.4C36.6 36.4 34.6 38.2 32 38.2C29.4 38.2 27.4 36.4 26.6 33.4L24.6 24.2C23.2 24.8 20.9 24.4 19 23.5Z"
          fill="#FFFFFF"
          fillOpacity="0.96"
        />

        {/* Clinical Medical Cross Integrated at Center / Lower Crest */}
        <rect x="30.2" y="24.5" width="3.6" height="10.2" rx="1.1" fill="#103B65" />
        <rect x="26.9" y="27.8" width="10.2" height="3.6" rx="1.1" fill="#103B65" />

        {/* Animal Health Green Vitality Leaf / Pulse Base */}
        <path
          d="M23.5 45.8C26.8 49.4 30.2 51.4 32 52.4C33.8 51.4 37.2 49.4 40.5 45.8C37.4 46.8 34.6 47.2 32 47.2C29.4 47.2 26.6 46.8 23.5 45.8Z"
          fill="url(#mwAccentGrad)"
        />
      </svg>

      <div className="leading-tight">
        <span
          className={`block mw-heading font-extrabold tracking-tight ${
            size === "lg" ? "text-xl sm:text-2xl" : size === "sm" ? "text-sm" : "text-base sm:text-[17px]"
          } ${isDark ? "text-white" : "text-[#103B65]"}`}
        >
          MONTEWEST <span className={isDark ? "text-[#70B544]" : "text-[#008D80]"}>DAIRY PHARMA</span>
        </span>
        <span
          className={`block text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase ${
            isDark ? "text-[#EAF4F8]/80" : "text-[#526A80]"
          }`}
        >
          {showTagline ? "Western Quality · Local Expertise" : "Veterinary Pharmaceuticals & Vaccines"}
        </span>
      </div>
    </div>
  );
}
