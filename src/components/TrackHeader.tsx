import Link from "next/link";
import { ArrowLeftIcon, ArrowRightIcon, FileTextIcon } from "@phosphor-icons/react/dist/ssr";
import { profile, tracks, type TrackId } from "../content";

/* Top of a track page: headline, two-line summary, availability and the track's CV. */
export function TrackHeader({ track }: { track: TrackId }) {
  const t = tracks[track];
  const other = tracks[t.other];
  return (
    <header id="top" className="relative px-5 pb-10 pt-28 md:px-10 md:pb-16 md:pt-40">
      <div className="mx-auto w-full max-w-[1400px]">
        <p className="font-mono text-xs text-accent md:text-sm">
          {profile.name} · {t.label}
        </p>
        <h1 className="display mt-4 max-w-[18ch] text-[2.6rem] font-semibold leading-[1] md:text-7xl lg:text-8xl">{t.headline}</h1>
        <p className="mt-6 max-w-[60ch] text-lg leading-snug tracking-tight md:text-2xl">{t.summary}</p>
        <p className="mt-5 max-w-[60ch] font-mono text-xs leading-relaxed text-muted md:text-sm">
          <span className="text-accent">&#9679;</span> {profile.availability}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={profile.cv[track]}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-[12px] bg-accent px-5 py-3.5 text-sm font-semibold text-accent-ink transition duration-300 ease-out-expo hover:-translate-y-0.5 active:translate-y-px"
          >
            <FileTextIcon size={18} weight="bold" />
            {t.cvLabel}
          </a>
          <Link
            href={other.href}
            className="group inline-flex items-center gap-2 rounded-[12px] border border-line-strong px-5 py-3.5 text-sm font-medium transition duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-accent hover:text-accent"
          >
            {other.button}
            <ArrowRightIcon size={16} weight="bold" className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <Link href="/" className="inline-flex items-center gap-2 px-2 py-3.5 text-sm text-muted transition-colors hover:text-ink">
            <ArrowLeftIcon size={16} weight="bold" />
            Home
          </Link>
        </div>
      </div>
    </header>
  );
}
