import { ExternalLink } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";
import { MagneticLink, SpotlightCard } from "./InteractionPrimitives";

type ProjectCategory = "IoT & Hardware" | "Data & ML" | "Teknik Kalibrasi";

interface Project {
  id: string;
  name: string;
  description: string;
  detail: string;
  image?: string;
  imageAlt: string;
  imageFit?: "cover" | "contain" | "cover-square";
  metric: string;
  period?: string;
  categories: ProjectCategory[];
  tags: string[];
  components?: string[];
  videos?: Array<{ title: string; url: string }>;
  demo?: string;
  source?: string;
}

const projects: Project[] = [
  {
    id: "microgrid",
    name: "Hybrid Microgrid Energy Management: Data Platform & Deep RL",
    description:
      "Rural microgrid simulation combining an MQTT telemetry pipeline, dispatch optimization, and an interactive 3D digital twin.",
    detail:
      "Models solar PV, micro-hydro, battery storage, diesel generation, and flexible community loads. Compares SAC and PPO with MILP and rule-based controllers across normal, heavy-rain, drought, load-shift, and hydro-outage scenarios. The dispatch model uses synthetic data and illustrative assumptions, not field-validated measurements.",
    image: "/microgrid-system.png",
    imageAlt: "Numbered hybrid microgrid diagram showing generation, storage, dispatch, and community loads",
    imageFit: "contain",
    metric: "3D Digital Twin",
    categories: ["IoT & Hardware", "Data & ML"],
    tags: ["Python", "MQTT", "TimescaleDB", "SAC", "PPO", "MILP", "React", "Three.js"],
    components: [
      "Solar PV panels",
      "Solar PV inverter",
      "Micro-hydro turbine",
      "Micro-hydro generator",
      "Micro-hydro step-up transformer",
      "Micro-hydro protection relay",
      "Diesel engine",
      "Diesel generator",
      "Automatic transfer switch (ATS)",
      "Main busbar",
      "Bidirectional BESS converter",
      "Battery energy storage system (BESS) bank",
      "Battery management system (BMS)",
      "Substation boundary",
      "SCADA (represented in this repository by the dispatch controller: MILP, a simple rule-based controller, or SAC/PPO agent)",
      "Substation transformer",
      "Low-voltage busbar",
      "Fuses and meters",
      "Fixed loads (homes)",
      "Communication and telemetry lines",
      "Grounding",
      "Inter-house distance measurement line",
      "Flexible loads, including contactors and control lines",
    ],
    demo: "https://mikrogrid.annasafyah.dev/",
    source: "https://github.com/kairo31/microgrid",
  },
  {
    id: "adaptive-hepa",
    name: "Adaptive HEPA Air Purifier — Digital Twin",
    description:
      "Python digital twin for evaluating PM2.5 control strategies, paired with an ESP32-S3 firmware controller.",
    detail:
      "The simulator compares air-quality control strategies and optional biometric inputs. The C++ control logic is tested against the Python simulator, with Monte Carlo scenarios and automated tests.",
    image: "/hepa-purifier-exploded.png",
    imageAlt: "Exploded technical illustration of an adaptive air purifier assembly with a portable sensor",
    imageFit: "cover-square",
    metric: "Simulator",
    categories: ["IoT & Hardware", "Data & ML"],
    tags: ["Digital Twin", "Python", "PM2.5", "Monte Carlo", "C++", "ESP32-S3", "PlatformIO", "pytest"],
    source:
      "https://github.com/kairo31/Adaptive-HEPA-Air-Purifier-for-Wildfire-Smoke-Mitigation--Digital-Twin-Simulation---ESP32-S3-Firmwar",
  },
  {
    id: "aiot-energy",
    name: "Sistem Monitoring & Prediksi Energi — IoT + ML",
    description:
      "ESP32 and PZEM-004T energy monitoring with 24-hour SARIMAX forecasts and reinforcement-learning optimization recommendations.",
    detail:
      "ESP32 sends PZEM-004T readings to Firebase for energy monitoring. Python processes about 60,000 validated records, produces 24-hour SARIMAX forecasts (3.34% MAPE), and runs PPO-based energy-saving recommendations. A 29-day test recorded 14.7% energy savings. GitHub Actions automates the workflow. Presented at ICMA-SURE 2026.",
    image: "/aiot-energy-optimizer.webp",
    imageAlt: "Energy monitoring system dashboard shown on laptop and mobile",
    metric: "14.7% energy saved",
    period: "Jan – Apr 2026",
    categories: ["IoT & Hardware", "Data & ML"],
    tags: ["ESP32", "PZEM-004T", "SARIMAX", "PPO", "Firebase", "Python", "GitHub Actions"],
    demo: "https://test-reading-the-pzem.firebaseapp.com/monitoring.html",
  },
  {
    id: "iot-prototypes",
    name: "IoT Prototypes — KMTek Engineering Internship",
    description:
      "IoT prototypes built from assembly and firmware through testing: Smart Power Tracker, Smart Stick, Fruit Ripeness Detector, and DIY Spy Camera.",
    detail:
      "Developed five smart-automation prototypes using Mappi32 and ESP32-CAM. Work included assembly, soldering, firmware deployment, and troubleshooting. All prototypes achieved 100% data-transmission reliability in pre-deployment serial tests. The projects were also featured in educational videos.",
    image: "/iot-prototypes.png",
    imageAlt: "IoT prototype project featuring embedded devices and microcontrollers",
    metric: "100% transmission reliability",
    period: "KMTek internship · 2025",
    categories: ["IoT & Hardware"],
    tags: ["Mappi32", "ESP32-CAM", "Embedded C++", "Soldering", "RealTerm"],
    videos: [
      {
        title: "Track Your Power Usage Know Which Appliance uses the Most!",
        url: "https://youtu.be/OyxOsQXMlag",
      },
      {
        title: "Crafting Smart Stick using Mappi32",
        url: "https://youtu.be/IH9sUp3MN5U",
      },
      {
        title: "Smart Fruit Ripeness Detector: Know When It's Ready to Eat!",
        url: "https://youtu.be/V8ZWkqjqSUA",
      },
      {
        title: "DIY Spy Camera Using ESP32-CAM",
        url: "https://youtu.be/WtjnN6776TE",
      },
      {
        title: "After Movie Webinar: Smart Security using Face Recognition",
        url: "https://youtu.be/XJOMwg7kAJU",
      },
    ],
  },
  {
    id: "pantau-karhutla",
    name: "Pantau Karhutla",
    description:
      "Automated wildfire monitoring and forecasting dashboard built from NASA FIRMS, CHIRPS rainfall, and NOAA climate data.",
    detail:
      "Built an idempotent Python ETL pipeline processing 4.1 million NASA FIRMS detections into about 43,000 daily records. Forecasts were validated using leave-one-year-out cross-validation and a 549-forecast rolling-origin backtest.",
    image: "/pantau-karhutla-showcase.jpg",
    imageAlt: "Pantau Karhutla satellite and machine-learning dashboard project showcase",
    metric: "4.1M satellite detections",
    period: "Oct 2026",
    categories: ["Data & ML"],
    tags: ["Python", "ETL", "NASA FIRMS", "CHIRPS", "Forecasting"],
    demo: "https://karhutla.annasafyah.dev/",
  },
  {
    id: "hardware-validation",
    name: "Sensor Calibration & HIL Testing",
    description:
      "Field sensor verification and prototype testing during hardware internships at Mertani and Karya Merapi Teknologi.",
    detail:
      "Calibrated 50+ Automatic Rainfall Recorder sensors and 10+ soil moisture sensors, configured 20+ field sensors over TTL/Modbus, and tested five smart automation prototypes. All prototypes reached 100% serial transmission reliability in pre-deployment HIL tests.",
    image: "/hardware-calibration.webp",
    imageAlt: "Technician calibrating a field environmental sensor",
    metric: "100% serial reliability",
    period: "Jan – Jun 2025",
    categories: ["IoT & Hardware", "Teknik Kalibrasi"],
    tags: ["Calibration", "HIL", "RealTerm", "Modbus", "ESP32"],
  },
  {
    id: "sales-analysis",
    name: "Sales Data Analysis",
    description:
      "Cleaned transaction data, derived monthly and margin fields, and built an Excel dashboard with Pivot Tables and charts.",
    detail:
      "The analysis uses XLOOKUP/VLOOKUP, SUMIFS, INDEX-MATCH, and IFS to prepare and summarize sales performance.",
    image: "/sales-analysis.svg",
    imageAlt: "Illustrative Excel analysis graphic listing formulas and Pivot Tables",
    metric: "Excel dashboard",
    period: "Excel project",
    categories: ["Data & ML"],
    tags: ["Excel", "XLOOKUP", "SUMIFS", "Pivot Tables"],
  },
];

export function ProjectGallery() {
  const [category, setCategory] = useState<ProjectCategory | "All">("All");
  const categories: Array<ProjectCategory | "All"> = [
    "All",
    "IoT & Hardware",
    "Data & ML",
    "Teknik Kalibrasi",
  ];
  const filteredProjects =
    category === "All"
      ? projects
      : projects.filter((project) => project.categories.includes(category));

  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-12">
          <div className="inline-block bg-black text-white px-4 py-2 border-[2px] border-black mb-4">
            <h2 className="font-mono text-sm">
              <span className="text-[#00FF00]">ls</span> ./projects
            </h2>
          </div>
          <h3 className="mb-2 font-sans text-4xl font-bold">
            Projects &amp; Research
          </h3>
          <p className="font-sans text-base leading-relaxed text-zinc-800">
            // IoT systems, data projects, and hardware validation
          </p>
        </div>

        <div className="mb-8 flex flex-wrap gap-3" role="group" aria-label="Filter projects">
          {categories.map((item) => (
            <motion.button
              key={item}
              type="button"
              layout
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96, y: 1 }}
              transition={{ type: "spring", stiffness: 440, damping: 28 }}
              className={[
                "relative border-[2px] border-black px-4 py-2 font-sans text-sm font-bold",
                category === item
                  ? "text-black shadow-[3px_3px_0_0_rgba(0,0,0,1)]"
                  : "bg-white text-black",
              ].join(" ")}
            >
              {category === item && (
                <motion.span
                  layoutId="active-project-filter"
                  className="absolute inset-0 bg-[#FFD700]"
                  transition={{ type: "spring", stiffness: 440, damping: 32 }}
                />
              )}
              <span className="relative z-10">{item}</span>
            </motion.button>
          ))}
        </div>

        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <SpotlightCard
              key={project.id}
              delay={index * 0.045}
              className="flex flex-col p-[2px] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-shadow duration-150 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
            >
              {project.image ? (
                project.imageFit === "cover-square" ? (
                  <div className="aspect-square w-full overflow-hidden border-[2px] border-black bg-white">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className={[
                      project.imageFit === "contain" ? "aspect-square w-full" : "aspect-video w-full",
                      project.imageFit === "contain"
                        ? "border-[2px] border-black bg-[#0B2835] object-contain"
                        : "border-b-[2px] border-black object-cover",
                    ].join(" ")}
                    loading="lazy"
                  />
                )
              ) : null}
              <div className="flex flex-1 flex-col bg-white p-6">
                <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                  <h4 className="font-sans text-lg font-bold leading-tight">
                    {project.name}
                  </h4>
                  <span className="border border-black bg-[#FFD700] px-2 py-1 font-mono text-xs font-bold">
                    {project.metric}
                  </span>
                </div>

                <p className="mb-4 flex-1 font-sans text-base leading-relaxed text-zinc-800">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border-[1px] border-black bg-[#F0F0F0] px-2 py-1 font-sans text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mb-4 flex items-center justify-between gap-2 border-t border-gray-200 pt-4 font-sans text-sm text-zinc-700">
                  <span>{project.categories.join(" · ")}</span>
                  {project.period && <span>{project.period}</span>}
                </div>

                <div className="flex flex-wrap items-center gap-4 border-t border-gray-200 pt-4 font-sans text-sm font-bold">
                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-black hover:text-blue-700"
                    >
                      <ExternalLink className="h-3.5 w-3.5" /> Live Demo
                    </a>
                  ) : (
                    <span className="text-zinc-600" aria-disabled="true">
                      Live Demo unavailable
                    </span>
                  )}
                  <a
                    href={project.source ?? "https://github.com/kairo31"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-black hover:text-blue-700"
                  >
                    {project.source ? "Source Code" : "GitHub profile"}
                  </a>
                  <details className="basis-full">
                    <summary className="w-fit cursor-pointer text-blue-800 hover:underline">
                      Case Study
                    </summary>
                    <p className="mt-3 border-l-2 border-[#FFD700] pl-3 font-sans text-[15px] font-normal leading-relaxed text-zinc-800">
                      {project.detail}
                    </p>
                    {project.components && (
                      <div className="mt-4">
                        <h5 className="mb-2 font-sans text-sm font-bold text-zinc-900">
                          Diagram Component Legend
                        </h5>
                        <ol className="grid list-decimal grid-cols-1 gap-x-6 gap-y-1 pl-5 font-sans text-sm leading-relaxed text-zinc-800 sm:grid-cols-2">
                          {project.components.map((component) => (
                            <li key={component}>{component}</li>
                          ))}
                        </ol>
                      </div>
                    )}
                    {project.videos && (
                      <ul className="mt-3 space-y-2 font-sans text-sm font-normal">
                        {project.videos.map((video) => (
                          <li key={video.url}>
                            <a
                              href={video.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-start gap-1 text-blue-800 hover:underline"
                            >
                              <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                              {video.title}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </details>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>

        <div className="mt-8 text-center">
          <MagneticLink
            href="https://github.com/kairo31"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border-[3px] border-black bg-black px-8 py-4 font-sans font-bold text-white shadow-[6px_6px_0_0_#FFD700]"
          >
            View All on GitHub → github.com/kairo31
          </MagneticLink>
        </div>
      </div>
    </section>
  );
}
