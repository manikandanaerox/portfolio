import { siAnsys, siArduino, siCplusplus, siDassaultsystemes, siEspressif, siFortran, siGit, siLinux, siNvidia, siPython } from "simple-icons";
import type { OrgKey } from "./components/OrgLogo";

/*
  All site copy, taken from Manikandan_Shanmugam_Resume_Aerospace_General.pdf
  and the LinkedIn profile export (public/manikandan.pdf).
*/

export const profile = {
  name: "Manikandan Shanmugam",
  firstName: "Manikandan",
  role: "Aerospace Engineering Student, ISAE-ENSMA",
  photo: "/photo.jpg",
  // Top-aligned crop keeps the face centred in the 4:5 frame and trims the bottom edge.
  photoPosition: "50% 0%",
  email: "manikandan.mechx@gmail.com",
  location: "Poitiers, France",
  /*
    CV files in /public. Only the general CV exists so far: until the track CVs
    are added (CV3 = drones, CV2 = propulsion), both track buttons open the
    general one. Change the two paths below when the files are in place.
  */
  cv: {
    general: "/Manikandan_Shanmugam_Resume_Aerospace_General.pdf",
    drones: "/Manikandan_Shanmugam_Resume_Aerospace_General.pdf", // TODO CV3: "/Manikandan_Shanmugam_CV_Drones.pdf"
    propulsion: "/Manikandan_Shanmugam_Resume_Aerospace_General.pdf", // TODO CV2: "/Manikandan_Shanmugam_CV_Propulsion.pdf"
  },
  availability: "6-month end-of-studies internship from 1 March 2027 · Poitiers · open to relocate in France and Europe",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/manikandanaerox" },
    { label: "GitHub", href: "https://github.com/manikandanaerox" },
  ],
};

/** Hero launch sequence: captions keyed to scroll progress through the hero. */
export const launch = [
  { at: 0.0, label: "Artemis II on the pad" },
  { at: 0.12, label: "RS-25 ignition" },
  { at: 0.195, label: "Booster ignition, liftoff" },
  { at: 0.45, label: "Max Q" },
  { at: 0.77, label: "Booster separation" },
];

export const hero = {
  headlineStart: "Propulsion engineer.",
  headlineEmphasis: "Drone builder.",
  sub: "MSc Propulsion & Energetics, ISAE-ENSMA. Rocket and aircraft engines, heat transfer and CFD, plus autonomous drones: two tracks, pick the one that fits.",
};

export const about = {
  headline: "From heat transfer to flight test.",
  body: [
    "I'm a second-year MSc student in Aeronautics and Space (Propulsion & Energetics, M2) at ISAE-ENSMA, with a background in mechanical engineering.",
    "My work spans experimental two-phase heat-transfer research at Institut Pprime, propulsion and CFD projects, and four years of designing, building and flight-testing autonomous UAVs.",
  ],
  // Real figures from the CV.
  stats: [
    { value: "Top 6", label: "finalist team at the Dassault UAV Challenge 2026, where our VTOL won the Jury's Favourite Award" },
    { value: "100+", label: "flight hours logged as a drone pilot" },
    { value: "20", label: "members in the UAV team I founded and captained" },
  ],
  awards: [
    { year: "2026", logo: "dassault", title: "Dassault UAV Challenge", detail: "Top 6 finalist and Prix Coup de cœur du jury (Jury's Favourite Award), ENSMAERO team" },
    { year: "2024", logo: ["sae", "phoenix"], title: "SAE Autonomous Drone Development Challenge", detail: "Award winner, payload category, as founder and captain of Team Phoenix" },
    { year: "EU", logo: "dgac", title: "Certified Drone Pilot (DGAC)", detail: "EU Drone Pilot Certificate, A1/A3 Open Category" },
  ] satisfies { year: string; logo: OrgKey | OrgKey[]; title: string; detail: string }[],
};

/** Parts of the inspection quad (used by its 3D model). */
export type PartKey = "props" | "motors" | "frame" | "fc" | "battery" | "gps" | "gimbal";

/*
  Three pinned chapters, split across the two track pages (app/propulsion, app/drones).
  Every step is also a visible card next to its 3D scene (components/Chapter), so
  nothing depends on the scroll animation; the scene follows the active step.
*/
export type Step = {
  title: string;
  body: string;
  meta: string;
  /** Honest scope of the work, shown under the body: team project and what I did. */
  role?: string;
  logo?: OrgKey | OrgKey[];
  command?: string;
};
export type Chapter = { id: ChapterId; nav: string; title: string; lead: string; steps: Step[] };
export type ChapterId = "propulsion" | "atrex" | "drones";

const TEAM_SOFTWARE = "Team project. My role: co-developed the software with teammates, and led flight testing, tuning trials and piloting.";

export const chapters: Record<ChapterId, Chapter> = {
  propulsion: {
    id: "propulsion",
    nav: "Projects",
    title: "Propulsion, combustion and CFD projects.",
    lead: "Research, simulation and numerical work.",
    steps: [
      {
        title: "Research internship in heat transfer",
        body: "Five months at Institut Pprime on two-phase loop thermosyphons: improving the test rig, high-speed flow visualisation and MATLAB analysis of heat-transfer coefficients. Co-authoring the resulting manuscript, now under internal review.",
        meta: "Institut Pprime, 2026",
        logo: "pprime",
      },
      {
        title: "ATREX engine study: Mach 5 to 6 at 30 km",
        body: "A hydrogen air-turbo-ramjet analysed from intake to flight envelope: four engines can take a vehicle to 30 km and Mach 5 to 6. The full station-by-station study is just below.",
        meta: "ISAE-ENSMA team course project, Apr 2026",
        role: "Team project, done together with classmates.",
      },
      {
        title: "Hydrogen/oxygen combustion study",
        body: "A course project in Python and Cantera on stoichiometric H₂/O₂ combustion at rocket conditions: adiabatic flame temperature, equilibrium and dissociation from 0.1 to 10⁴ MPa, cross-checked against an analytical estimate of 3,498 K.",
        meta: "Python, Cantera, 2025 - 2026",
      },
      {
        title: "Supersonic CFD",
        body: "STAR-CCM+ simulations of a Mach 4 double-wedge airfoil (Euler and Spalart-Allmaras, to separate wave and viscous drag), a Busemann biplane at incidence, and nozzle flows at pressure ratios of 8 and 12.",
        meta: "STAR-CCM+, Apr 2026",
      },
      {
        title: "Transient conduction solver",
        body: "An explicit finite-volume solver for transient conduction in a sphere with angle-dependent convection, with its stability limit from von Neumann analysis and mesh-refinement checks.",
        meta: "Fortran, Dec 2025",
      },
      {
        title: "Automated thermal test interface",
        body: "A MATLAB and Fortran interface for multi-sensor thermal tests: acquisition from several sensors with live plots.",
        meta: "MATLAB, Fortran, 2025 - 2026",
      },
    ],
  },
  atrex: {
    id: "atrex",
    nav: "ATREX study",
    title: "ATREX engine study.",
    lead: "A complete engine analysis we did at ISAE-ENSMA as a team: a hydrogen air-turbo-ramjet, from the intake to the flight envelope.",
    steps: [
      {
        title: "The brief",
        body: "Take a precooled air-turbo-ramjet burning liquid hydrogen, fly it at 12,000 m and Mach 3, and find out what it can do. We worked the whole cycle, station by station.",
        meta: "ISAE-ENSMA team course project, Apr 2026",
      },
      {
        title: "Intake and precooler",
        body: "We worked out the ram compression and the hydrogen precooling that lets the fan take in cold, dense air.",
        meta: "Intake, precooler",
      },
      {
        title: "Fan and tip turbine",
        body: "We matched the fan to its compressor map and balanced it against the hydrogen-driven tip turbine that powers it.",
        meta: "Compressor map, turbine",
      },
      {
        title: "Combustor and heat exchanger",
        body: "We closed the energy balance through the combustion chamber and the heat exchanger that warms the hydrogen before it drives the turbine.",
        meta: "Combustion chamber, heat exchanger",
      },
      {
        title: "Nozzle and performance",
        body: "At the nozzle exit we computed the thrust, specific impulse and efficiencies of the full cycle.",
        meta: "Thrust, Isp, efficiencies",
      },
      {
        title: "Our answer: Mach 5 to 6 at 30 km",
        body: "With thrust, drag and temperature limits we built the flight domain: four of these engines can take a vehicle to 30 km and Mach 5 to 6.",
        meta: "Flight-domain analysis",
      },
    ],
  },
  drones: {
    id: "drones",
    nav: "Drone projects",
    title: "Four years in the air.",
    lead: "Autonomous aircraft I have designed, built, programmed and flown.",
    steps: [
      {
        title: "Top 6 at the Dassault UAV Challenge",
        body: "Our modular 4+1 VTOL with a 2 m span made the top 6 finalists and won the Jury's Favourite Award. I owned propulsion design, CFD optimisation and sensor integration on a SpeedyBee F405; together we wrote the control algorithms in Python and C++.",
        meta: "ENSMAERO, 2025 - 2026",
        role: "Team project. My role: propulsion design, CFD optimisation and sensor integration, co-developed the software with teammates, and led flight testing and piloting.",
        logo: "dassault",
      },
      {
        title: "A flight controller that tunes itself",
        body: "A custom quadcopter flight controller with automatic PID tuning of its control loops, for plug-and-fly setup.",
        meta: "Python, C++, PID auto-tuning",
        role: TEAM_SOFTWARE,
      },
      {
        title: "VTOL R&D and 100+ flight hours",
        body: "At Team Reconnaissance: autonomous VTOLs on Holybro with a Jetson Nano, flight-test campaigns and Python data pipelines. EU certified pilot, A1/A3.",
        meta: "Team Reconnaissance, 2024 - 2025",
        logo: "recon",
      },
      {
        title: "Team Phoenix, SAE 2024",
        body: "I founded and captained a 20-member team, award winner in the payload category of the SAE Autonomous Drone Development Challenge: CAD, FEA, 3D printing and flight test.",
        meta: "Loyola-ICAM, 2022 - 2025",
        logo: ["sae", "phoenix"],
      },
      {
        title: "Flying by plain language",
        body: "A Python server that turns LLM tool calls into MAVLink commands for an ArduPilot drone: telemetry, arming, take-off, waypoints, landing and return-to-launch, tested in SITL.",
        meta: "Python, pymavlink, ArduPilot SITL",
        command: "take off to 10 m, then fly the survey",
        role: TEAM_SOFTWARE,
      },
    ],
  },
};

export const journey: { when: string; title: string; where: string; body: string; logo?: OrgKey | OrgKey[] }[] = [
  {
    when: "Mar - Jul 2026",
    logo: "pprime",
    title: "Research Intern, Two-Phase Heat Transfer",
    where: "Institut Pprime (CNRS, Université de Poitiers, ISAE-ENSMA), Chasseneuil-du-Poitou",
    body: "Experimental research on two-phase loop thermosyphons for passive thermal management: improved the test rig for accuracy and repeatability, ran high-speed flow visualisation with temperature, pressure and mass-flow measurements, and analysed thermal resistance and heat-transfer/flow instabilities. Co-authoring a manuscript for an international peer-reviewed journal, under internal review.",
  },
  {
    when: "Oct 2025 - Now",
    logo: "dassault",
    title: "Propulsion & UAV Systems Engineer",
    where: "ENSMAERO student team, Dassault UAV Challenge",
    body: "A modular 4+1 VTOL with a 2 m wingspan over a one-year design-build-test cycle. I worked on propulsion design, CFD optimisation and sensor integration on a SpeedyBee F405; as a team we wrote the control algorithms in Python and C++, with Dassault Aviation mentors. Top 6 finalist and Jury's Favourite Award in 2026.",
  },
  {
    when: "Jul 2024 - Mar 2025",
    logo: "recon",
    title: "R&D Engineering Intern, VTOL Design",
    where: "Team Reconnaissance, Hindustan Technology Business Incubator",
    body: "Autonomous VTOL systems on Holybro with a Jetson Nano companion computer, flight-test campaigns and Python pipelines for flight data.",
  },
  {
    when: "Nov 2022 - Aug 2025",
    logo: ["sae", "phoenix"],
    title: "Founder & Team Captain, Team Phoenix",
    where: "Loyola-ICAM College of Engineering and Technology, SAE Autonomous Drone Design Challenge",
    body: "Built and led a 20-member UAV team through CAD, FEA, 3D printing and flight test of autonomous drones. Also captained Team Turbonites LICET at SAE ADDC 2024-2025, managing timeline, resources and competition prep, and flew as team drone pilot: pre-flight checks, mission planning, mapping and 100+ flight hours.",
  },  {
    when: "Feb - Apr 2024",
    title: "Automation & Systems Integration Intern",
    where: "Loyola-ICAM College of Engineering and Technology, Chennai",
    body: "Automated data-processing workflows in Python and developed interfaces connecting multiple data sources to centralised databases.",
  },
  {
    when: "Jul 2023",
    title: "Wind Turbine Technician Intern",
    where: "Litewind Ltd, Chennai",
    body: "Assisted with wind-turbine installation, testing and maintenance, and studied electric motor and power-generation systems.",
  },
  {
    when: "Jun - Jul 2023",
    title: "CMM Programmer Intern",
    where: "Unique Measurement Service, Chennai",
    body: "Programmed coordinate measuring machine sequences from SolidWorks models for precision inspection of mechanical components, and prepared inspection reports.",
  },
];

export const leadership = [
  { when: "2023 - 2025", title: "Joint Secretary, ISHRAE Chennai Chapter", where: "500+ member student body; HVAC, energy and aerospace workshops and industry talks" },
  { when: "2023 - 2025", title: "3D Printing Student Lead", where: "LICET Fablab; fabrication workshops and maker events" },
];

export const education = [
  { when: "2025 - 2027", title: "MSc Aeronautics and Space — Propulsion & Energetics (M2)", where: "ISAE-ENSMA, Poitiers" },
  { when: "2021 - 2025", title: "Bachelor of Engineering, Mechanical Engineering", where: "Loyola-ICAM, Chennai" },
];

export const languages = "English (fluent), French (A1), Tamil (native)";

// Logos from the simple-icons package where one exists; the rest render as names.
export type Tool = { name: string; icon?: { path: string } };

/** Tools shown on the Drones & GNC page. */
export const droneTools: Tool[] = [
  { name: "Pixhawk / ArduPilot" },
  { name: "MAVLink" },
  { name: "QGroundControl" },
  { name: "Mission Planner" },
  { name: "SITL / Gazebo" },
  { icon: siCplusplus, name: "C/C++" },
  { icon: siPython, name: "Python" },
  { icon: siNvidia, name: "Jetson Nano" },
  { icon: siEspressif, name: "ESP32" },
  { icon: siArduino, name: "ATmega328" },
  { icon: siLinux, name: "Linux" },
  { icon: siGit, name: "Git" },
];

/** Tools shown on the Propulsion & CFD page. */
export const propulsionTools: Tool[] = [
  { name: "STAR-CCM+" },
  { icon: siAnsys, name: "ANSYS Fluent" },
  { name: "Cantera" },
  { icon: siPython, name: "Python / NumPy / SciPy" },
  { name: "MATLAB" },
  { icon: siFortran, name: "Fortran" },
  { icon: siDassaultsystemes, name: "CATIA / SolidWorks" },
];

/** Organisations from the CV with a logo, for the contact section's logo wall. */
export const workedWith: OrgKey[] = [
  "dassault",
  "pprime",
  "cnrs",
  "poitiers",
  "isae",
  "sae",
  "recon",
  "phoenix",
];

export const contact = {
  headline: "Hiring for March 2027?",
  sub: "I'm looking for a six-month end-of-studies internship in propulsion, energetics, thermal engineering, CFD or autonomous aerial systems.",
};

/** The two tracks: home-page preview cards and the header of each track page. */
export type TrackId = "drones" | "propulsion";
export const tracks: Record<
  TrackId,
  { id: TrackId; href: string; button: string; label: string; headline: string; summary: string; cvLabel: string; highlights: string[]; other: TrackId }
> = {
  drones: {
    id: "drones",
    href: "/drones",
    button: "Drones & GNC",
    label: "Drones & GNC",
    headline: "Drones, flight control and flight test",
    summary:
      "Four years of designing, programming and flying autonomous UAVs, from a Top 6 Dassault UAV Challenge VTOL to a self-tuning flight controller. Autopilot, embedded systems and navigation, with 100+ hours of flight test.",
    cvLabel: "Download CV (Drones)",
    highlights: ["Top 6 at the Dassault UAV Challenge (ENSMAERO VTOL)", "Self-tuning flight controller", "VTOL R&D at Team Reconnaissance, 100+ flight hours"],
    other: "propulsion",
  },
  propulsion: {
    id: "propulsion",
    href: "/propulsion",
    button: "Propulsion & CFD",
    label: "Propulsion & CFD",
    headline: "Propulsion, combustion and CFD",
    summary:
      "MSc in propulsion and energetics at ISAE-ENSMA, with research at Institut Pprime on two-phase heat transfer, an ATREX engine study, Cantera combustion work and supersonic CFD in STAR-CCM+.",
    cvLabel: "Download CV (Propulsion)",
    highlights: ["Two-phase heat-transfer research at Institut Pprime", "ATREX engine study: Mach 5 to 6 at 30 km", "H₂/O₂ combustion (Cantera) and supersonic CFD"],
    other: "drones",
  },
};
