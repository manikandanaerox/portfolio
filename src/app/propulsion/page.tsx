import type { Metadata } from "next";
import { Shell } from "@/components/Shell";
import { TrackHeader } from "@/components/TrackHeader";
import { PropulsionChapter, AtrexChapter } from "@/components/Chapters";
import { Toolchain } from "@/components/Toolchain";
import { Journey } from "@/components/Journey";
import { Contact } from "@/components/Contact";
import { profile, propulsionTools, tracks } from "@/content";

const title = `${profile.name} — Propulsion & CFD`;
const description = "Propulsion, combustion and CFD: two-phase heat-transfer research at Institut Pprime, an ATREX engine study, Cantera combustion and supersonic CFD. 6-month internship from 1 March 2027.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary", title, description },
};

export default function PropulsionPage() {
  return (
    <Shell page="propulsion">
      <TrackHeader track="propulsion" />
      <PropulsionChapter />
      <AtrexChapter />
      <Toolchain tools={propulsionTools} title="Propulsion and CFD tools" />
      <Journey />
      <Contact
        cvs={[
          { label: tracks.propulsion.cvLabel, href: profile.cv.propulsion },
          { label: "Download CV (General)", href: profile.cv.general },
        ]}
      />
    </Shell>
  );
}
