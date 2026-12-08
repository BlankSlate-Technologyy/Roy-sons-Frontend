import TDRCThemeWrapper from "./components/TDRCThemeWrapper";

export const metadata = {
  title: {
    default: "TDRC | Thal Development & Research Centre",
    template: "%s | TDRC | Thal Development & Research Centre",
  },
  description:
    "Thal Development & Research Centre (TDRC) delivers applied scientific research, statutory Environmental Impact Assessments (EIA/IEE), GIS remote sensing, aquifer hydrology, climate adaptation, and rural community development across Pakistan.",
  openGraph: {
    title: "TDRC | Thal Development & Research Centre",
    description:
      "Evidence based applied science, arid ecology restoration, groundwater hydrology, and environmental compliance across Pakistan.",
    images: [{ url: "/logos/23.png", width: 512, height: 512, alt: "TDRC Logo" }],
  },
};

export default function TDRCLayout({ children }) {
  return <TDRCThemeWrapper>{children}</TDRCThemeWrapper>;
}
