import type { Metadata } from "next";
import { Shell } from "@/components/Shell";
import { TrackHeader } from "@/components/TrackHeader";
import { DronesChapter } from "@/components/Chapters";
import { Toolchain } from "@/components/Toolchain";
import { Gallery } from "@/components/Gallery";
import { Pilot } from "@/components/Pilot";
import { Journey } from "@/components/Journey";
import { Contact } from "@/components/Contact";
import { droneTools, profile, tracks } from "@/content";

const title = `${profile.name} — Drones & GNC`;
const description = "Drones, flight control and flight test: Top 6 at the Dassault UAV Challenge, a self-tuning flight controller, VTOL R&D and 100+ flight hours. 6-month internship from 1 March 2027.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary", title, description },
};

export default function DronesPage() {
  return (
    <Shell page="drones">
      <TrackHeader track="drones" />
      <DronesChapter />
      <Toolchain tools={droneTools} title="Drone tools" />
      <Gallery />
      <Pilot />
      <Journey />
      <Contact
        cvs={[
          { label: tracks.drones.cvLabel, href: profile.cv.drones },
          { label: "Download CV (General)", href: profile.cv.general },
        ]}
      />
    </Shell>
  );
}
