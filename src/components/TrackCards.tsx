import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { tracks, type TrackId } from "../content";
import { Reveal } from "./Reveal";

/* Home page: one preview card per track, each with its headline projects and a button to the track page. */
export function TrackCards() {
  const list: TrackId[] = ["drones", "propulsion"];
  return (
    <section id="tracks" aria-label="Two tracks" className="relative py-24 md:py-32">
      <div className="mx-auto w-full max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <h2 className="display text-[2.4rem] font-semibold leading-[1] md:text-6xl">Two tracks, one engineer.</h2>
          <p className="mt-4 max-w-[52ch] text-muted md:text-lg">Each track is its own page, with the projects, tools and CV that belong to it.</p>
        </Reveal>
        <ul className="mt-12 grid gap-6 md:grid-cols-2 md:gap-8">
          {list.map((id, i) => {
            const t = tracks[id];
            return (
              <li key={id}>
                <Reveal delay={0.08 * i} className="flex h-full flex-col rounded-[18px] border border-line bg-surface p-6 md:p-8">
                  <p className="font-mono text-xs text-accent">{t.label}</p>
                  <h3 className="display mt-3 text-2xl font-semibold leading-tight md:text-3xl">{t.headline}</h3>
                  <ul className="mt-6 grid gap-3">
                    {t.highlights.map((h) => (
                      <li key={h} className="flex gap-3 leading-snug text-ink/85">
                        <span aria-hidden className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-8">
                    <Link
                      href={t.href}
                      className="group inline-flex w-fit items-center gap-2 rounded-[12px] bg-accent px-5 py-3.5 text-sm font-semibold text-accent-ink transition duration-300 ease-out-expo hover:-translate-y-0.5 active:translate-y-px md:text-base"
                    >
                      {t.button}
                      <ArrowRightIcon size={18} weight="bold" className="transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
