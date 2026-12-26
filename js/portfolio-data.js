/**
 * Editable portfolio content for Jakub Tuchscher.
 *
 * This file uses a classic window global (instead of ES modules or fetch)
 * so you can double-click index.html directly in your browser over file://.
 *
 * Replace the placeholder email, links, sample projects, and timeline items
 * with your own details whenever you are ready.
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: "Jakub Tuchscher",
    initials: "JT",
    role: "B.Sc. Mechanical Engineering",
    status: "Open to Internships & Engineering Roles",
    headline: "Designing, analyzing, and building practical mechanical systems.",
    // Replace with a concise 2-sentence bio covering your university, focus, and goals.
    summary:
      "Mechanical engineering undergraduate focused on CAD assemblies, structural and thermal analysis, and hands-on prototyping. Documenting coursework, lab builds, and personal engineering projects from concept sketch to tested hardware.",
    // Placeholder contact details — update before publishing.
    email: "your.email@example.com",
    linkedin: "https://linkedin.com/in/your-profile",
    github: "https://github.com/your-username",
    // Drop your PDF into assets/cv/ and set the path, e.g. "assets/cv/Jakub-Tuchscher-CV.pdf".
    // While empty, the CV button links to the Background & CV section.
    cvUrl: "",
  },

  // CAD-drawing-inspired metadata shown in the hero title block.
  titleBlock: [
    { label: "DEGREE", value: "B.Sc. Mechanical Engineering" },
    { label: "FOCUS", value: "CAD, Analysis & Prototyping" },
    { label: "CAD TOOLS", value: "SolidWorks · Fusion 360" },
    { label: "ANALYSIS", value: "FEA · Thermal · MATLAB" },
    { label: "STATUS", value: "Available for Internships" },
  ],

  /**
   * Projects list.
   * - Set image: "assets/projects/your-render.png" to display your own render or photo.
   *   Leave image: "" to use the built-in vector technical schematic (diagramType).
   * - Valid diagramType values: "gearbox", "rover", "heatsink", "gripper".
   * - Set isSample: false (or remove it) once you replace a starter project with real work.
   */
  projects: [
    {
      id: "PRJ-01",
      isSample: true,
      title: "Compact 5:1 Planetary Gearbox",
      category: "CAD & Design",
      year: "2026",
      role: "Mechanical Design (Sample)",
      summary:
        "Parametric single-stage planetary reducer sized for a high-torque actuator, balancing compact envelope, tooth contact stress, and serviceable bearing seats.",
      metrics: [
        { label: "RATIO", value: "5.0 : 1" },
        { label: "OUTER Ø", value: "68 mm" },
        { label: "PEAK TORQUE", value: "18 N·m" },
      ],
      tools: ["SolidWorks", "GD&T", "AGMA Gear Sizing", "3D Printing"],
      challenge:
        "Packaging a low-backlash 5:1 speed reduction inside a 70 mm outer diameter housing while maintaining a safety factor above 1.8 under stall torque.",
      approach:
        "Derived tooth counts to satisfy planetary coaxial assembly rules (sun, 3 planets, ring). Modeled the housing, carrier, and retaining features parametrically, applied bearing fits and shaft tolerances, and checked critical contact stresses with hand calculations and linear static FEA.",
      outcome:
        "Verified zero interference across full rotation in CAD motion study and prototyped a 1:1 PLA fit-check assembly to confirm bearing seating, fastener access, and smooth meshing. Replace this starter entry with your own CAD project details and renders.",
      image: "",
      diagramType: "gearbox",
      links: [],
    },
    {
      id: "PRJ-02",
      isSample: true,
      title: "Autonomous Rover Chassis & Drivetrain",
      category: "Mechatronics",
      year: "2026",
      role: "Chassis & Packaging Lead (Sample)",
      summary:
        "Modular aluminum-extrusion and laser-cut plate rover frame designed to house dual geared DC drives, LiPo power, and an elevated LiDAR sensor mast.",
      metrics: [
        { label: "MASS", value: "4.6 kg" },
        { label: "PAYLOAD", value: "3.0 kg" },
        { label: "CLEARANCE", value: "55 mm" },
      ],
      tools: ["Fusion 360", "Laser Cutting", "DFM / DFA", "Arduino"],
      challenge:
        "Supporting sensitive electronics and a 3 kg payload over uneven lab floors while keeping battery swaps, wiring routing, and wheel alignment simple during rapid testing.",
      approach:
        "Laid out motor mounts, electronics bay standoffs, and cable pass-throughs around off-the-shelf 2020 extrusions and 3 mm sheet plates. Isolated the sensor mast above the main deck to minimize vibration and maintain clear optical sightlines.",
      outcome:
        "Reduced part count with symmetric left/right motor brackets and produced flat-pattern DXFs ready for fabrication. Swap in your own robotics, team, or drivetrain build summary here.",
      image: "",
      diagramType: "rover",
      links: [],
    },
    {
      id: "PRJ-03",
      isSample: true,
      title: "Pin-Fin Heat Sink Thermal Study",
      category: "Simulation & FEA",
      year: "2025",
      role: "Thermal Analysis (Sample)",
      summary:
        "Steady-state conjugate heat transfer and parametric sweep comparing staggered circular pin fins against straight plate fins under forced air cooling.",
      metrics: [
        { label: "HEAT LOAD", value: "45 W" },
        { label: "ΔT DROP", value: "−14.2 °C" },
        { label: "AIRFLOW", value: "3.2 m/s" },
      ],
      tools: ["ANSYS Thermal", "MATLAB", "Heat Transfer", "Mesh Study"],
      challenge:
        "Lowering steady-state junction temperature on a compact power module without exceeding fan pressure-drop limits or doubling extruded aluminum mass.",
      approach:
        "Built baseline plate-fin and staggered pin-fin geometries, applied convective boundary conditions at 25 °C ambient, and ran a mesh-independence check before sweeping fin pitch and height against thermal resistance and pumping power.",
      outcome:
        "Identified a staggered pin-fin arrangement achieving lower thermal resistance within the same base footprint and pressure budget. Replace with your own FEA, CFD, or MATLAB analysis results.",
      image: "",
      diagramType: "heatsink",
      links: [],
    },
    {
      id: "PRJ-04",
      isSample: true,
      title: "3-DOF Compliant Robotic Gripper",
      category: "Manufacturing",
      year: "2025",
      role: "Prototyping & Testing (Sample)",
      summary:
        "Single-piece flexure-based jaw mechanism paired with a servo linkage, engineered for FDM printing without pivot pins or post-assembly lubrication.",
      metrics: [
        { label: "GRIP SPAN", value: "0–52 mm" },
        { label: "PRINT TIME", value: "2.4 hrs" },
        { label: "PART COUNT", value: "4 parts" },
      ],
      tools: ["SolidWorks", "PETG / FDM", "Compliant Design", "Testing"],
      challenge:
        "Eliminating loose multi-pin fasteners and assembly drift in a lightweight educational gripper while keeping bending strain below material fatigue limits.",
      approach:
        "Sized thin living-hinge flexures using beam-bending estimates and oriented print layers perpendicular to bending axes. Iterated jaw pad geometry across three print revisions to improve pinch repeatability on cylindrical parts.",
      outcome:
        "Consolidated a multi-link assembly into four printable parts that assemble in under five minutes. Replace with your own machining, 3D printing, or workshop fabrication project.",
      image: "",
      diagramType: "gripper",
      links: [],
    },
  ],

  skillGroups: [
    {
      code: "01",
      title: "CAD & 3D Modeling",
      items: [
        "SolidWorks",
        "Fusion 360",
        "Technical Drawings",
        "GD&T",
        "Assembly Design",
      ],
    },
    {
      code: "02",
      title: "Simulation & Analysis",
      items: [
        "FEA / ANSYS",
        "Thermal & Fluid Basics",
        "MATLAB / Simulink",
        "Mechanics of Materials",
      ],
    },
    {
      code: "03",
      title: "Manufacturing & Prototyping",
      items: [
        "3D Printing / FDM & SLA",
        "CNC & Machining Basics",
        "Laser Cutting",
        "DFM / DFA",
      ],
    },
    {
      code: "04",
      title: "Programming & Tools",
      items: [
        "Python",
        "C / C++",
        "Arduino & Sensors",
        "Git & GitHub",
      ],
    },
  ],

  timeline: [
    {
      period: "2023 — Present",
      type: "Education",
      title: "B.Sc. in Mechanical Engineering",
      organization: "Your University Name (Placeholder)",
      highlights: [
        "Relevant coursework: Mechanics of Materials, Thermodynamics, Machine Design, Fluid Mechanics, and Control Systems.",
        "Update with your expected graduation year, specialization track, or notable GPA/honors.",
      ],
    },
    {
      period: "2025 — 2026",
      type: "Experience",
      title: "Student Engineering Team / Lab Project",
      organization: "Team or Department Name (Placeholder)",
      highlights: [
        "Collaborated on CAD packaging, subsystem tolerance checks, and rapid prototype iteration.",
        "Prepared drawings, BOMs, and test notes for weekly design reviews.",
      ],
    },
    {
      period: "2024",
      type: "Experience",
      title: "Workshop / Teaching Assistant or Internship",
      organization: "Organization Name (Placeholder)",
      highlights: [
        "Supported fabrication setup, 3D printing workflows, and hands-on lab troubleshooting.",
        "Replace this entry with any part-time job, lab role, internship, or certification.",
      ],
    },
  ],
};
