import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { SpotlightCard } from "./InteractionPrimitives";

type HardwareItem = {
  name: string;
  description: string;
  popup?: boolean;
  popupTitle?: string;
  uses?: string[];
};

function HardwareTags({ items, idPrefix }: { items: HardwareItem[]; idPrefix: string }) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [popupItem, setPopupItem] = useState<HardwareItem | null>(null);
  const selectedItem = selectedIndex === null ? null : items[selectedIndex];
  const descriptionId = `${idPrefix}-sensor-description`;
  const popupId = `${idPrefix}-sensor-popup`;
  const popupRef = useRef<HTMLDialogElement>(null);

  const selectItem = (item: HardwareItem, index: number) => {
    if (item.popup) {
      setSelectedIndex(null);
      setPopupItem(item);
      if (!popupRef.current?.open) popupRef.current?.showModal();
      return;
    }

    setPopupItem(null);
    setSelectedIndex(selectedIndex === index ? null : index);
  };
  return (
    <>
      <div className="flex flex-wrap gap-2">
        {items.map((item, index) => {
          const selected = selectedIndex === index;

          return (
            <button
              key={item.name}
              type="button"
              aria-expanded={item.popup ? popupItem === item : selected}
              aria-haspopup={item.popup ? "dialog" : undefined}
              aria-controls={item.popup ? popupId : descriptionId}
              onClick={() => selectItem(item, index)}
              className={`cursor-pointer border border-black px-3 py-2 font-mono text-xs transition-transform duration-150 active:translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black ${
                (item.popup ? popupItem === item : selected)
                  ? "bg-amber-300 font-semibold"
                  : "bg-white hover:bg-amber-100"
              }`}
            >
              {item.name}
            </button>
          );
        })}
      </div>
      <AnimatePresence initial={false}>
        {selectedItem && (
          <motion.div
            id={descriptionId}
            key={selectedIndex}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 340, damping: 30 }}
            className="overflow-hidden"
          >
            <p className="mt-3 max-w-2xl border border-black bg-white p-3 font-sans text-[15px] leading-relaxed text-zinc-800 shadow-[3px_3px_0_0_rgba(0,0,0,1)]">
              {selectedItem.description}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
      <dialog
        id={popupId}
        ref={popupRef}
        onClose={() => setPopupItem(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) popupRef.current?.close();
        }}
        className="max-h-[90vh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto border-2 border-black p-0 shadow-[8px_8px_0_0_rgba(0,0,0,1)] backdrop:bg-black/60"
      >
        {popupItem && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className="bg-white p-6"
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <h3 className="font-sans text-xl font-bold text-zinc-900">
                {popupItem.popupTitle ?? popupItem.name}
              </h3>
              <button
                type="button"
                onClick={() => popupRef.current?.close()}
                aria-label="Close sensor details"
                className="border border-black p-1 transition-transform duration-150 hover:bg-amber-100 active:translate-y-0.5"
              >
                <X className="size-5" />
              </button>
            </div>
            <p className="font-sans text-base leading-relaxed text-zinc-800">
              {popupItem.description}
            </p>
            {popupItem.uses && (
              <div className="mt-5">
                <h4 className="mb-2 font-sans font-bold text-zinc-900">Key Uses</h4>
                <ul className="list-inside list-disc space-y-1 font-sans text-base leading-relaxed text-zinc-800">
                  {popupItem.uses.map((use) => <li key={use}>{use}</li>)}
                </ul>
              </div>
            )}
          </motion.div>
        )}
      </dialog>
    </>
  );
}

const skillGroups = [
  {
    title: "Teknik Kalibrasi",
    skills: ["Kalibrasi & Verifikasi Sensor", "Inspeksi Kualitas", "Hardware-in-the-Loop Testing", "Root Cause Analysis", "Data Quality Checks", "pytest", "RealTerm", "Modbus Poll"],
  },
  {
    title: "IoT & Hardware",
    skills: ["ESP32", "ESP32-CAM", "Mappi32", "PZEM-004T", "DHT22", "Modbus / TTL", "MQTT Telemetry", "Arduino IDE (C++)", "Soldering"],
  },
  {
    title: "Data & Analytics",
    skills: ["Python", "pandas", "scikit-learn", "xarray", "SciPy", "SQL", "PostgreSQL / TimescaleDB", "ETL Pipelines", "SARIMAX", "Machine Learning", "Gymnasium", "Stable-Baselines3", "PyTorch", "Optuna", "Reinforcement Learning (PPO / SAC)", "Energy Dispatch Optimization", "MILP", "Microsoft Excel"],
  },
  {
    title: "Cloud & Tools",
    skills: ["AWS (EC2)", "Docker", "SQLite", "Git", "GitHub Actions", "Firebase", "Grafana", "Google Colab", "Plotly", "Leaflet", "React", "Vite", "Three.js", "Microsoft Fabric", "VS Code"],
  },
];

const experience = [
  {
    role: "Engineer Intern, Hardware Division",
    company: "Mertani",
    location: "Yogyakarta",
    period: "Jan 2025",
    bullets: [
      "Calibrated and verified 50+ Automatic Rainfall Recorders and 10+ soil moisture sensors using manual checks and comparative modeling, meeting company accuracy standards.",
      "Configured and re-addressed 20+ field sensors (soil, soil pH, UV, PAR) over TTL/Modbus using RealTerm and Modbus Poll.",
    ],
    hardware: [
      {
        name: "Automatic Rainfall Recorder (ARR)",
        popupTitle: "Sensor ARR Mertani",
        description: "Sensor ARR Mertani is an IoT-based Automatic Rainfall Recorder developed by Mertani to measure rainfall automatically and in real time.",
        popup: true,
        uses: ["Agriculture & plantations", "Hydrology & disaster mitigation"],
      },
      {
        name: "Soil moisture sensor",
        popupTitle: "Soil Moisture Sensor Mertani",
        description: "Soil Moisture Sensor Mertani is an IoT-based soil sensor provided by Mertani to measure soil water content and moisture levels accurately in real time.",
        popup: true,
        uses: ["Precision irrigation scheduling & agriculture", "Peatland water management & fire mitigation"],
      },
      {
        name: "Soil pH sensor",
        popupTitle: "Soil pH Sensor Mertani",
        description: "Soil pH Sensor Mertani is an IoT-based soil sensor provided by Mertani to measure soil acidity and alkalinity levels directly in the field in real time.",
        popup: true,
        uses: ["Soil fertility & nutrient management", "Precision fertilization & liming optimization"],
      },
      {
        name: "UV sensor",
        popupTitle: "UV Sensor Mertani",
        description: "UV Sensor Mertani is an environmental radiation sensor integrated into Mertani’s monitoring systems to measure ultraviolet radiation intensity from sunlight in real time.",
        popup: true,
        uses: ["Microclimate & weather monitoring (AWS)", "Environmental radiation & outdoor safety assessment"],
      },
      {
        name: "PAR sensor",
        popupTitle: "PAR Sensor Mertani",
        description: "PAR Sensor Mertani is a solar radiation sensor provided by Mertani to measure Photosynthetically Active Radiation (400–700 nm light spectrum) essential for plant growth.",
        popup: true,
        uses: ["Greenhouse & smart farming light optimization", "Agronomy research & crop yield estimation"],
      },
      {
        name: "TTL / Modbus",
        popupTitle: "TTL / Modbus",
        description: "TTL / Modbus are standard serial communication interfaces and industrial protocols supported by Mertani data loggers (such as Malaka and Karimata) to transmit sensor data reliably.",
        popup: true,
        uses: ["Sensor-to-data logger integration", "Long-distance, noise-resistant industrial data transmission"],
      },
      {
        name: "RealTerm / Modbus Poll",
        popupTitle: "RealTerm / Modbus Poll",
        description: "RealTerm / Modbus Poll are PC-based serial terminal and Modbus master simulator utilities used alongside Mertani hardware to test, debug, and read raw data registers directly from sensors.",
        popup: true,
        uses: ["Sensor calibration & configuration (baud rate / slave ID)", "Field troubleshooting & data verification before deployment"],
      },
    ],
  },
  {
    role: "Engineer Intern, Hardware Division",
    company: "Karya Merapi Teknologi (KMTek)",
    location: "Yogyakarta",
    period: "Jan 2025 – Jun 2025",
    bullets: [
      "Diagnosed root causes of PZEM-004T measurement errors (code and wiring faults), applied fixes and re-tested; insulated high-voltage connections for safe operation.",
      "Developed, assembled, tested, and troubleshot electronic and IoT systems using ESP32, ESP8266, Mappi32, and ESP32-S3.",
      "Built 5 smart-automation prototypes (ESP32-CAM security demo with Telegram, GPS, ultrasonic and RGB sensor devices), from soldering to Mappi32 firmware deployment; all reached 100% data-transmission reliability in pre-deployment RealTerm tests.",
      "Supported Mappi32 microcontroller production through assembly, testing, and quality checks.",
      "Tested LoRa communication over distances of 13–15 km.",
      "Prepared and presented monthly reports.",
    ],
    hardware: [
      { name: "PZEM-004T", description: "An AC power-monitoring module that measures electrical parameters such as voltage, current, active power, and energy." },
      { name: "ESP32-CAM", description: "An ESP32-based camera board used to capture images and build connected camera prototypes." },
      { name: "GPS module", description: "Receives satellite signals to estimate a device's geographic position and provide location data." },
      { name: "Ultrasonic sensor", description: "Estimates distance by sending an ultrasonic pulse and measuring the returning echo." },
      { name: "RGB sensor", description: "Detects reflected red, green, and blue light to identify or compare object colors." },
      { name: "Mappi32", description: "A microcontroller development board used to deploy firmware for the smart-automation prototypes." },
      { name: "RealTerm HIL test", description: "Hardware-in-the-Loop serial testing used to verify prototype data transmission before deployment." },
    ],
  },
  {
    role: "Lab Assistant – Algorithms & Programming",
    company: "Universitas Jenderal Soedirman",
    location: "Banyumas, Indonesia",
    period: "Mar 2024 – Jun 2024",
    bullets: [
      "Mentored 100+ students in foundational Pascal programming and supervised 5+ IoT sensor projects.",
    ],
  },
  {
    role: "Lab Assistant – Electricity & Fluid Dynamics",
    company: "Universitas Jenderal Soedirman",
    location: "Banyumas, Indonesia",
    period: "Mar 2023 – Jun 2024",
    bullets: [
      "Taught 100+ students per course. Trained circuit assembly and multimeter measurement to validate theory.",
    ],
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Skills grouped by domain */}
        <div className="bg-black border-[3px] border-black p-8 shadow-[8px_8px_0_0_#FFD700] mb-12">
          <h4 className="font-mono font-bold text-[#FFD700] mb-6">
            // Skills by Domain
          </h4>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {skillGroups.map((group) => (
              <div key={group.title} className="border-[2px] border-[#333] bg-[#111] p-5">
                <h5 className="mb-4 font-sans text-base font-bold text-white">
                  {group.title}
                </h5>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="border border-[#555] bg-black px-2 py-1 font-sans text-sm text-gray-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Experience Timeline */}
        <div className="mb-12">
          <div className="inline-block bg-black text-white px-4 py-2 border-[2px] border-black mb-6">
            <h4 className="font-mono text-sm">
              <span className="text-[#00FF00]">git</span> log --experience
            </h4>
          </div>
          <div className="space-y-6">
            {experience.map((job, i) => (
              <SpotlightCard
                key={i}
                delay={i * 0.045}
                className="p-[2px] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-shadow duration-150 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              >
                <div className="bg-[#F0F0F0] p-6">
                  <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h5 className="font-mono text-lg font-bold">
                        {job.role}
                      </h5>
                      <p className="font-sans text-sm leading-relaxed text-zinc-600">
                        {job.company} · {job.location}
                      </p>
                    </div>
                    <span className="font-mono text-xs bg-black text-[#FFD700] px-3 py-1 border border-black whitespace-nowrap">
                      {job.period}
                    </span>
                  </div>
                  <ul className="max-w-3xl space-y-3">
                    {job.bullets.map((b, j) => (
                      <li
                        key={j}
                        className="flex gap-2 font-sans text-base leading-relaxed text-zinc-800"
                      >
                        <span className="text-[#00FF00] shrink-0">→</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                  {job.hardware && (
                    <div className="mt-5 border-t border-gray-300 pt-4">
                      <p className="mb-3 font-sans text-[15px] font-semibold leading-relaxed text-zinc-800">
                        Sensors, devices &amp; tools — select an item for details
                      </p>
                      <HardwareTags items={job.hardware} idPrefix={`experience-${i}`} />
                    </div>
                  )}
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>

        {/* Terminal-style philosophy */}
        <div className="bg-[#0a0a0a] border-[2px] border-black p-6 shadow-[6px_6px_0_0_rgba(0,0,0,1)]">
          <div className="font-mono text-sm space-y-2">
            <div className="text-gray-400">// Seeking roles in</div>
            <div className="text-[#00FF00]">
              const <span className="text-[#FFD700]">target</span> = {"{"}
            </div>
            <div className="text-white pl-6">
              primary:{" "}
              <span className="text-orange-400">"IoT Engineer / Data Engineer"</span>,
            </div>
            <div className="text-white pl-6">
              domain:{" "}
              <span className="text-orange-400">"Industrial IoT &amp; Smart Systems"</span>,
            </div>
            <div className="text-white pl-6">
              strengths:{" "}
              <span className="text-orange-400">
                ["sensor calibration", "ML pipelines", "firmware + data"]
              </span>,
            </div>
            <div className="text-white pl-6">
              availability: <span className="text-[#00FF00]">"Open to opportunities"</span>
            </div>
            <div className="text-[#00FF00]">{"}"}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
