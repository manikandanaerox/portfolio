import { about } from "../content";
import { OrgLogos } from "./OrgLogo";
import { Reveal } from "./Reveal";

/* Drones page: the pilot certificate and flight hours, as one short block. */
export function Pilot() {
  const cert = about.awards.find((a) => a.logo === "dgac")!;
  const hours = about.stats.find((s) => s.value === "100+")!;
  return (
    <section id="pilot" aria-label="Pilot" className="relative py-16 md:py-24">
      <Reveal className="mx-auto grid w-full max-w-[1400px] gap-10 px-5 md:grid-cols-2 md:px-10">
        <div className="border-l border-accent pl-5">
          <OrgLogos org={cert.logo} className="min-h-[calc(var(--logo-h)*1.45)]" />
          <p className="mt-4 font-mono text-xs text-accent">{cert.year}</p>
          <p className="mt-1 text-lg font-medium leading-snug">{cert.title}</p>
          <p className="mt-1 text-sm text-muted">{cert.detail}</p>
        </div>
        <div className="border-l border-accent pl-5">
          <p className="display text-5xl font-semibold leading-none text-accent md:text-6xl">{hours.value}</p>
          <p className="mt-3 max-w-[40ch] text-sm leading-snug text-muted">{hours.label}</p>
        </div>
      </Reveal>
    </section>
  );
}
