/**
 * Editable portfolio content for Jakub Tuchscher.
 *
 * This file uses a classic window global (instead of ES modules or fetch)
 * so you can double-click index.html directly in your browser over file://.
 *
 * Valid diagramType values for projects without an image:
 *   "ttail", "uav", "launcher", "landinggear"
 *   (also available: "gearbox", "rover", "heatsink", "gripper")
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: "Jakub Tuchscher",
    initials: "JT",
    role: "B.Sc. Mechanical Engineering · TU Eindhoven",
    status: "Aerospace Subteam @ Team Daedalus · TU/e",
    headline: "Designing and manufacturing aerospace & mechanical systems.",
    summary:
      "B.Sc. Mechanical Engineering student at Eindhoven University of Technology (2024–2027). Mechanical Engineer on Team Daedalus's aerospace subteam and former landing-gear intern at AERO Vodochody AEROSPACE, focused on Siemens NX design and carbon fiber manufacturing.",
    email: "jakub.tuchscher@gmail.com",
    linkedin: "https://www.linkedin.com/in/jakubtuchscher",
    github: "https://github.com/jakubTuME",
    // Drop your PDF into assets/cv/ and set the path, e.g. "assets/cv/Jakub-Tuchscher-CV.pdf".
    // While empty, the CV button links to the Background & CV section.
    cvUrl: "",
  },

  // CAD-drawing-inspired metadata shown in the hero title block.
  titleBlock: [
    { label: "DEGREE", value: "B.Sc. Mechanical Engineering" },
    { label: "UNIVERSITY", value: "TU Eindhoven (2024–2027)" },
    { label: "LOCATION", value: "Eindhoven Area, Netherlands" },
    { label: "CURRENT ROLE", value: "Aerospace Subteam · Team Daedalus" },
    { label: "CORE SKILLS", value: "Siemens NX · Carbon Fiber" },
  ],

  /**
   * Projects list.
   * - Set image: "assets/projects/your-render.png" to display your own render or photo.
   *   Leave image: "" to use the built-in vector schematic (diagramType, see top of file).
   * - The schematics are illustrative, not drawings of the actual hardware.
   */
  projects: [
    {
      id: "PRJ-01",
      isSample: false,
      title: "Lapyx 4 Drone — T-Tail Design & Manufacturing",
      category: "Aerospace & Composites",
      year: "2026",
      role: "Mechanical Engineer · Team Daedalus",
      summary:
        "Designing and manufacturing the T-tail of the Lapyx 4 drone. The work is part of Team Daedalus's aerospace subteam in Eindhoven.",
      metrics: [
        { label: "TEAM", value: "Team Daedalus" },
        { label: "SUBSYSTEM", value: "T-Tail" },
        { label: "MATERIAL", value: "Carbon Fiber" },
      ],
      tools: ["Siemens NX", "Carbon Fiber", "Aerospace Design", "Manufacturing"],
      challenge:
        "A T-tail places the horizontal tailplane on top of the vertical stabilizer, so the fin has to carry the tailplane as well as its own loads. The design also has to be practical to manufacture and fit the rest of the Lapyx 4 airframe.",
      approach:
        "Working within the aerospace subteam on both sides of the task: designing the T-tail and manufacturing it. Siemens NX and carbon fiber are the core CAD and material skills behind the work.",
      outcome:
        "Hands-on responsibility across the design and manufacturing of a drone subsystem, with the team's work continuing on the successor aircraft, Lapyx 5.",
      image: "",
      diagramType: "ttail",
      links: [],
    },
    {
      id: "PRJ-02",
      isSample: false,
      title: "Lapyx 5 Next-Generation UAV",
      category: "Aerospace & Composites",
      year: "2026",
      role: "Mechanical Engineer · Team Daedalus",
      summary:
        "Contributing to Lapyx 5, the successor to the Lapyx 4 drone, as a mechanical engineer on Team Daedalus's aerospace subteam.",
      metrics: [
        { label: "PLATFORM", value: "Lapyx 5" },
        { label: "SUBTEAM", value: "Aerospace" },
        { label: "CAD", value: "Siemens NX" },
      ],
      tools: ["Siemens NX", "Carbon Fiber", "Airframe Design", "Team Collaboration"],
      challenge:
        "Developing a successor means deciding what to carry over from Lapyx 4 and what to rework, while keeping design and manufacturing aligned across the subteam.",
      approach:
        "Contributing to Lapyx 5 within the aerospace subteam, bringing experience from designing and manufacturing the Lapyx 4 T-tail into the next aircraft.",
      outcome:
        "Lapyx 5 follows Lapyx 4 as the next drone in the Lapyx line and is part of an ongoing role at Team Daedalus.",
      image: "",
      diagramType: "uav",
      links: [],
    },
    {
      id: "PRJ-03",
      isSample: false,
      title: "HERMES Drone Launching Mechanism",
      category: "Mechanisms & Launch",
      year: "2026",
      role: "Mechanical Engineer · Team Daedalus",
      summary:
        "Working on the design and manufacturing of HERMES, the launching mechanism for Team Daedalus's drones.",
      metrics: [
        { label: "SYSTEM", value: "HERMES" },
        { label: "SUBTEAM", value: "Aerospace" },
        { label: "FOCUS", value: "Launch Mech" },
      ],
      tools: ["Siemens NX", "Mechanical Design", "Prototyping", "Critical Thinking"],
      challenge:
        "A launching mechanism has to support the drone, guide it, and release it cleanly, so the mechanism and the aircraft need to be considered together.",
      approach:
        "Working on HERMES within the aerospace subteam, alongside the Lapyx drones, so that launcher and airframe are developed in the same team.",
      outcome:
        "HERMES extends the work at Team Daedalus from airframe structures to mechanism design and is part of an ongoing role.",
      image: "",
      diagramType: "launcher",
      links: [],
    },
    {
      id: "PRJ-04",
      isSample: false,
      title: "L-39NG Skyfox Landing Gear Internship",
      category: "Aerospace Industry",
      year: "2026",
      role: "Mechanical Engineering Intern · AERO Vodochody",
      summary:
        "Mechanical engineering internship in July–August 2026 at AERO Vodochody AEROSPACE a.s. in Odolena Voda, Czechia, working on the landing gear of the L-39NG Skyfox trainer aircraft.",
      metrics: [
        { label: "AIRCRAFT", value: "L-39NG Skyfox" },
        { label: "SUBSYSTEM", value: "Landing Gear" },
        { label: "LOCATION", value: "Czechia" },
      ],
      tools: ["Aerospace Engineering", "Landing Gear", "Siemens NX", "Critical Thinking"],
      challenge:
        "Landing gear carries the aircraft on the ground and through every landing, which makes it a demanding mechanical subsystem on a trainer aircraft.",
      approach:
        "Joined AERO Vodochody AEROSPACE a.s. as a mechanical engineering intern for July and August 2026, working on the landing gear of the L-39NG Skyfox.",
      outcome:
        "Two months of industry experience on a trainer aircraft at an aerospace manufacturer, complementing drone work at Team Daedalus. Technical details of the internship work are not published here.",
      image: "",
      diagramType: "landinggear",
      links: [],
    },
  ],

  skillGroups: [
    {
      code: "01",
      title: "CAD & Mechanical Design",
      items: [
        "Siemens NX",
        "Aerospace Structures",
        "Mechanism Design",
        "Technical Problem Solving",
      ],
    },
    {
      code: "02",
      title: "Materials & Manufacturing",
      items: [
        "Carbon Fiber",
        "Composite Manufacturing",
        "T-Tail Fabrication",
        "Hands-On Prototyping",
      ],
    },
    {
      code: "03",
      title: "Aerospace Systems",
      items: [
        "UAV Airframes (Lapyx 4 & 5)",
        "Launch Mechanisms (HERMES)",
        "Aircraft Landing Gear (L-39NG)",
      ],
    },
    {
      code: "04",
      title: "Leadership & Collaboration",
      items: [
        "Critical Thinking",
        "Multidisciplinary Teams",
        "International Event Organisation",
        "Co-Founding & Operations",
      ],
    },
  ],

  timeline: [
    {
      period: "April 2026 — Present",
      type: "Experience",
      title: "Mechanical Engineer — Aerospace Subteam",
      organization: "Team Daedalus · Eindhoven, North Brabant, Netherlands",
      highlights: [
        "Designing and manufacturing the T-tail of the Lapyx 4 drone.",
        "Working on its successor, Lapyx 5, and on the HERMES launching mechanism.",
      ],
    },
    {
      period: "July 2026 — August 2026",
      type: "Experience",
      title: "Mechanical Engineering Intern",
      organization: "AERO Vodochody AEROSPACE a.s. · Odolena Voda, Central Bohemia, Czechia",
      highlights: [
        "Worked on the landing gear of the L-39NG Skyfox trainer aircraft.",
      ],
    },
    {
      period: "September 2024 — June 2027",
      type: "Education",
      title: "Bachelor of Science, Mechanical Engineering",
      organization: "Eindhoven University of Technology (TU/e)",
      highlights: [
        "B.Sc. programme in Mechanical Engineering, based in the Eindhoven area.",
      ],
    },
    {
      period: "September 2023 — January 2025",
      type: "Leadership",
      title: "Co-Founder",
      organization: "International Secondary School Chess League (ISSCL) · Bratislava, Slovakia",
      highlights: [
        "Co-founded a league with over 12 participating international schools from 5 continents.",
        "Hundreds of competitors played thousands of games in online chess tournaments.",
        "Promoted cooperation and understanding across cultures and a passion for chess through casual and competitive play.",
      ],
    },
    {
      period: "September 2023 — January 2024",
      type: "Leadership",
      title: "Event Coordinator and Organiser",
      organization: "Model Economic Forum (mEF) · Bratislava, Slovakia",
      highlights: [
        "Helped plan and run a two-day conference combining the World Economic Forum and Model United Nations formats, with participants from three international schools.",
        "Oversaw logistics and coordinated with participants.",
        "Policy negotiations covered the role of AI in economic development and the challenges facing the Visegrád Group.",
        "The programme included talks from experienced professionals, including the Director of the European Labor Authority.",
      ],
    },
    {
      period: "September 2022 — June 2024",
      type: "Education",
      title: "International Baccalaureate (IB)",
      organization: "Nord Anglia Education",
      highlights: [
        "Upper-secondary studies in the International Baccalaureate programme.",
      ],
    },
    {
      period: "September 2020 — June 2022",
      type: "Education",
      title: "International General Certificate of Secondary Education (IGCSE)",
      organization: "St George's International School, Luxembourg ASBL",
      highlights: ["IGCSE studies in Luxembourg."],
    },
    {
      period: "September 2017 — June 2020",
      type: "Education",
      title: "Secondary Education",
      organization: "The British School of Milan – Sir James Henderson School",
      highlights: ["Attended secondary school in Milan."],
    },
  ],
};
