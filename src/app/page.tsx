import { Shell } from "@/components/Shell";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { TrackCards } from "@/components/TrackCards";
import { Contact } from "@/components/Contact";
import { profile, tracks } from "@/content";

export default function Home() {
  return (
    <Shell page="home">
      <Hero />
      <About />
      <TrackCards />
      <Contact
        cvs={[
          { label: tracks.drones.cvLabel, href: profile.cv.drones },
          { label: tracks.propulsion.cvLabel, href: profile.cv.propulsion },
          { label: "Download CV (General)", href: profile.cv.general },
        ]}
      />
    </Shell>
  );
}
