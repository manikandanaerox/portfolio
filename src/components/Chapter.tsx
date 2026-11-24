"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { chapters, type ChapterId, type Step } from "../content";
import { STEP_VH } from "../lib/stage";
import { scrollToY } from "../lib/scroll";
import { OrgLogos } from "./OrgLogo";

/*
  A chapter: a 3D scene plus every step of the story as a visible card.

  Desktop: the section is pinned for n steps of scroll. The WebGL act (three/acts,
  drawn into #<id>-stage) follows that scroll and the active card is highlighted
  and opened, but all cards are on screen the whole time, so nothing is hidden
  behind the animation. Phones: no pinning. The scene is a short block on top and
  the cards run below it as ordinary content, fully open.
*/

const num = (i: number) => String(i + 1).padStart(2, "0");

type Props = {
  id: ChapterId;
  /** Content placed on the stage beside the text (e.g. a photo roulette). */
  aside?: ReactNode;
};

function StepCard({ step, index, active, open, onSelect }: { step: Step; index: number; active: boolean; open: boolean; onSelect?: () => void }) {
  const body = (
    <>
      <p className="flex items-baseline gap-3 font-mono text-[11px] leading-none text-accent md:text-xs">
        <span>{num(index)}</span>
        <span className="text-muted">{step.meta}</span>
      </p>
      <h3 className="mt-2 text-base font-semibold leading-snug tracking-tight md:text-lg">{step.title}</h3>
      <p className={`mt-1 text-sm leading-snug text-ink/75 ${open ? "" : "line-clamp-2"}`}>{step.body}</p>
      {step.role && <p className="mt-2 border-l-2 border-accent pl-2.5 text-xs leading-snug text-muted">{step.role}</p>}
      {open && step.command && (
        <p className="mt-3 w-fit rounded-[10px] border border-line bg-surface px-3 py-2 font-mono text-xs text-ink">
          <span className="text-accent">&gt;</span> {step.command}
        </p>
      )}
      {open && <OrgLogos org={step.logo} className="mt-3" />}
    </>
  );
  const cls = `block w-full rounded-[14px] border px-4 py-3 text-left transition-colors duration-300 ${
    active ? "border-accent bg-surface/95" : "border-line bg-surface/60 hover:border-line-strong"
  }`;
  return (
    <li>
      {onSelect ? (
        <button type="button" onClick={onSelect} aria-current={active ? "step" : undefined} className={cls}>
          {body}
        </button>
      ) : (
        <div className={cls}>{body}</div>
      )}
    </li>
  );
}

export function Chapter({ id, aside }: Props) {
  const ch = chapters[id];
  const n = ch.steps.length;
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const i = Math.min(n - 1, Math.max(0, Math.floor(p * n)));
    if (i !== active) setActive(i);
  });

  // Phones are not pinned: keep the first step "active" so nothing flickers on resize.
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const onChange = () => mq.matches && setActive(0);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const goTo = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    scrollToY(top + ((i + 0.5) / n) * (el.offsetHeight - window.innerHeight));
  };

  const heading = (
    <>
      <h2 className="display text-[1.7rem] font-semibold leading-[1.05] md:text-4xl">{ch.title}</h2>
      <p className="mt-2 max-w-[52ch] text-sm leading-snug text-muted md:text-base">{ch.lead}</p>
    </>
  );

  return (
    <section
      id={id}
      ref={ref}
      aria-label={ch.nav}
      className="relative md:[height:calc(100dvh+var(--run))]"
      style={{ "--run": `${n * STEP_VH}vh` } as CSSProperties}
    >
      <div id={`${id}-stage`} className="relative h-[62dvh] overflow-hidden md:sticky md:top-0 md:h-[100dvh]">
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 hidden w-[56%] bg-gradient-to-r from-bg from-35% via-bg/80 to-transparent md:block" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-bg to-transparent md:hidden" />
        {aside}

        {/* Desktop: heading and every step card, beside the scene */}
        <div className="relative mx-auto hidden h-full w-full max-w-[1400px] items-center px-10 md:flex">
          <div className="w-full pt-14 md:max-w-[34rem] lg:max-w-[38rem]">
            {heading}
            <ol className="mt-5 grid gap-2">
              {ch.steps.map((st, i) => (
                <StepCard key={st.title} step={st} index={i} active={i === active} open={i === active} onSelect={() => goTo(i)} />
              ))}
            </ol>
          </div>
        </div>
      </div>

      {/* Phones: the same cards as plain content under the scene */}
      <div className="relative px-5 pb-16 md:hidden">
        {heading}
        <ol className="mt-5 grid gap-3">
          {ch.steps.map((st, i) => (
            <StepCard key={st.title} step={st} index={i} active={false} open />
          ))}
        </ol>
      </div>
    </section>
  );
}
