"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "motion/react";
import { useRouter } from "next/navigation";
import {
  RocketLaunchIcon, UserIcon, FlameIcon, FanIcon, DroneIcon, CameraIcon, PathIcon, PaperPlaneTiltIcon, SunIcon, MoonIcon,
  HouseIcon, SquaresFourIcon, WrenchIcon, AirplaneTiltIcon,
  type Icon,
} from "@phosphor-icons/react";
import { scrollToId } from "../lib/scroll";
import { setTheme, useTheme } from "../lib/theme";

/*
  The dock follows the page: the home page lists its sections and the two tracks
  (which are pages); each track page lists its own sections plus a way home.
  An item with `href` navigates to another page, otherwise it scrolls to #id.
*/
export type DockPage = "home" | "drones" | "propulsion";
type Item = { id: string; label: string; icon: Icon; href?: string };

const ITEMS: Record<DockPage, Item[]> = {
  home: [
    { id: "home", label: "Launch", icon: RocketLaunchIcon },
    { id: "about", label: "About", icon: UserIcon },
    { id: "tracks", label: "Two tracks", icon: SquaresFourIcon },
    { id: "contact", label: "Contact", icon: PaperPlaneTiltIcon },
  ],
  drones: [
    { id: "top", label: "Home", icon: HouseIcon, href: "/" },
    { id: "drones", label: "Drone projects", icon: DroneIcon },
    { id: "skills", label: "Tools", icon: WrenchIcon },
    { id: "gallery", label: "Photos", icon: CameraIcon },
    { id: "pilot", label: "Pilot", icon: AirplaneTiltIcon },
    { id: "journey", label: "Experience", icon: PathIcon },
    { id: "contact", label: "Contact", icon: PaperPlaneTiltIcon },
  ],
  propulsion: [
    { id: "top", label: "Home", icon: HouseIcon, href: "/" },
    { id: "propulsion", label: "Projects", icon: FlameIcon },
    { id: "atrex", label: "ATREX study", icon: FanIcon },
    { id: "skills", label: "Tools", icon: WrenchIcon },
    { id: "journey", label: "Experience", icon: PathIcon },
    { id: "contact", label: "Contact", icon: PaperPlaneTiltIcon },
  ],
};

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string>(ids[0]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ids.join("|")]);
  return active;
}

/** macOS-style magnification: size follows pointer distance along the dock. */
function DockButton({
  mouseX, label, active, onClick, children,
}: { mouseX: MotionValue<number>; label: string; active?: boolean; onClick: () => void; children: React.ReactNode }) {
  const ref = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  const distance = useTransform(mouseX, (x) => {
    const r = ref.current?.getBoundingClientRect();
    return r ? x - (r.left + r.width / 2) : Infinity;
  });
  const sizeRaw = useTransform(distance, [-120, 0, 120], [40, reduce ? 40 : 54, 40]);
  const size = useSpring(sizeRaw, { stiffness: 260, damping: 22, mass: 0.4 });

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-current={active ? "true" : undefined}
      style={{ width: size, height: size }}
      className={`group relative grid shrink-0 place-items-center rounded-[10px] transition-colors duration-300 active:scale-95 max-md:!h-9 max-md:!w-9 ${
        active ? "text-accent-ink" : "text-muted hover:text-ink"
      }`}
    >
      {active && (
        <motion.span
          layoutId="dock-active"
          className="absolute inset-0 rounded-[10px] bg-accent"
          transition={{ type: "spring", stiffness: 380, damping: 32 }}
        />
      )}
      <span className="relative">{children}</span>
      <span className="pointer-events-none absolute top-full mt-3 hidden whitespace-nowrap rounded-[8px] border border-line bg-surface px-2.5 py-1 font-mono text-[11px] text-ink opacity-0 shadow-sm transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 md:block md:-translate-y-1">
        {label}
      </span>
    </motion.button>
  );
}

export function Dock({ page }: { page: DockPage }) {
  const items = ITEMS[page];
  const router = useRouter();
  const active = useActiveSection(items.filter((i) => !i.href).map((i) => i.id));
  const theme = useTheme();
  const mouseX = useMotionValue(Infinity);
  const reduce = useReducedMotion();

  return (
    <motion.nav
      aria-label="Sections"
      initial={reduce ? false : { opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 flex justify-center px-3 md:bottom-auto md:top-5"
    >
      <div
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="glass glass-solid flex items-center gap-0.5 rounded-[14px] p-1.5 md:gap-1"
      >
        {items.map(({ id, label, icon: I, href }) => (
          <DockButton key={id} mouseX={mouseX} label={label} active={!href && active === id} onClick={() => (href ? router.push(href) : scrollToId(id))}>
            <I size={19} weight={active === id ? "fill" : "regular"} />
          </DockButton>
        ))}
        <span className="mx-1 h-6 w-px bg-line-strong" aria-hidden />
        <DockButton
          mouseX={mouseX}
          label={theme === "dark" ? "Light mode" : "Dark mode"}
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          <motion.span key={theme} initial={reduce ? false : { rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} className="block">
            {theme === "dark" ? <SunIcon size={19} /> : <MoonIcon size={19} />}
          </motion.span>
        </DockButton>
      </div>
    </motion.nav>
  );
}
