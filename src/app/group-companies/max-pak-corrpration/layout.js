import "./maxpak.css";
import MaxPakThemeWrapper from "./components/MaxPakThemeWrapper";

export const metadata = {
  title: {
    default: "Max Pak Corporation | Industrial Trading & Commercial Supplies",
    template: "%s | Max Pak Corporation",
  },
  description:
    "Max Pak Corporation — Premier industrial trading, heavy CNC machinery, ASTM structural steel rebar, earthmoving fleets, API pipeline valves, 11kV/132kV switchgear, and turnkey EPC procurement across Pakistan.",
  keywords: [
    "Max Pak Corporation",
    "industrial trading Pakistan",
    "heavy machinery supplier",
    "ASTM Grade 60 rebar",
    "500 ton mobile crane",
    "API 6D pipeline valves",
    "11kV 132kV electrical switchgear",
    "EPC procurement Roy Sons",
  ],
  openGraph: {
    title: "Max Pak Corporation | Industrial Trading & Commercial Supplies",
    description:
      "Direct OEM sourcing, Mill Test Certificate (MTC) backed structural steel, heavy machinery fleets, and turnkey EPC procurement nationwide.",
    type: "website",
  },
};

export default function MaxPakLayout({ children }) {
  return <MaxPakThemeWrapper>{children}</MaxPakThemeWrapper>;
}
