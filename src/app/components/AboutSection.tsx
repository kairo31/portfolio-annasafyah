import { Cpu, BrainCircuit, FlaskConical, GraduationCap, TrendingUp, BrainCog } from "lucide-react";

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

const certifications = [
  {
    title: "ICMA-SURE 2026",
    description: "International conference presenter — residential energy optimization with PPO.",
  },
  {
    title: "RC-QED 1446",
    description: "International conference presenter — computational study of Earth's core iron behavior.",
  },
  {
    title: "Microsoft Fabric — Dicoding",
    description: "Belajar Penerapan Data Science dengan Microsoft Fabric · Aug–Sep 2026.",
  },
  {
    title: "AWS Cloud Practitioner Essentials",
    description: "Amazon Web Services · Aug–Sep 2026.",
  },
  {
    title: "Deloitte Australia Data Analytics Job Simulation",
    description: "Forage · Jul–Aug 2026.",
  },
];

const highlights = [
  {
    icon: Cpu,
    title: "IoT Systems",
    description:
      "End-to-end sensor-to-cloud pipelines: ESP32 data acquisition, Firebase Realtime Database, and live dashboards.",
  },
  {
    icon: BrainCircuit,
    title: "AI / ML",
    description:
      "Time-series forecasting (SARIMAX) and reinforcement learning (PPO) agents for real-world energy optimization.",
  },
  {
    icon: FlaskConical,
    title: "Hardware Validation",
    description:
      "Calibrated 60+ environmental sensors. Hardware-in-the-Loop testing with 100% serial reliability.",
  },
  {
    icon: GraduationCap,
    title: "Research & Comms",
    description:
      "Two international conference presentations. Educational YouTube demos and IoT webinar moderation.",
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
      { name: "Automatic Rainfall Recorder (ARR)", description: "Measures and records rainfall over time, including accumulated rainfall and rainfall intensity." },
      { name: "Soil moisture sensor", description: "Measures the water content in soil to monitor soil moisture conditions." },
      { name: "Soil pH sensor", description: "Measures soil acidity or alkalinity, commonly expressed as pH." },
      { name: "UV sensor", description: "Measures ultraviolet radiation intensity in the sensor's environment." },
      { name: "PAR sensor", description: "Measures photosynthetically active radiation (PAR), the 400–700 nm light range used by plants." },
      { name: "TTL / Modbus", description: "Communication interfaces and protocol used to configure sensor addresses and exchange device data." },
      { name: "RealTerm / Modbus Poll", description: "Serial terminal and Modbus tools used to inspect communication and configure field devices." },
    ],
  },
  {
    role: "Engineer Intern, Hardware Division",
    company: "Karya Merapi Teknologi (KMTek)",
    location: "Yogyakarta",
    period: "Jan 2025 – Jun 2025",
    bullets: [
      "Diagnosed root causes of PZEM-004T measurement errors (code and wiring faults), applied fixes and re-tested; insulated high-voltage connections for safe operation.",
      "Built 5 smart-automation prototypes (ESP32-CAM security demo with Telegram, GPS, ultrasonic and RGB sensor devices), from soldering to Mappi32 firmware deployment; all reached 100% data-transmission reliability in pre-deployment RealTerm tests.",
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
        {/* Section Header */}
        <div className="mb-12">
          <div className="inline-block bg-black text-white px-4 py-2 border-[2px] border-black mb-4">
            <h2 className="font-['JetBrains_Mono'] text-sm">
              <span className="text-[#00FF00]">cat</span> ./about.txt
            </h2>
          </div>
          <h3 className="text-4xl font-['Space_Grotesk'] font-bold mb-4">
            About Me
          </h3>
          <p className="font-['JetBrains_Mono'] text-sm text-gray-600 max-w-3xl leading-relaxed">
            Physics graduate (Electronics &amp; Instrumentation) targeting IoT Engineer and Data Engineer roles, connecting calibrated
            sensor hardware to data pipelines and forecasting. Built an energy monitoring system that saved 14.7% energy in a 29-day
            test and an automated pipeline processing 4.1M satellite records. Calibrated 60+ sensors and tested prototypes with 100%
            serial transmission reliability.
          </p>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {highlights.map((highlight, index) => (
            <div
              key={index}
              className="bg-[#F0F0F0] border-[2px] border-black p-6 shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all"
            >
              <highlight.icon className="w-8 h-8 mb-3" />
              <h4 className="font-['JetBrains_Mono'] font-bold mb-2">
                {highlight.title}
              </h4>
              <p className="font-['JetBrains_Mono'] text-xs text-gray-600 leading-relaxed">
                {highlight.description}
              </p>
            </div>
          ))}
        </div>

        {/* Skills grouped by domain */}
        <div className="bg-black border-[3px] border-black p-8 shadow-[8px_8px_0_0_#FFD700] mb-12">
          <h4 className="font-['JetBrains_Mono'] font-bold text-[#FFD700] mb-6">
            // Skills by Domain
          </h4>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {skillGroups.map((group) => (
              <div key={group.title} className="border-[2px] border-[#333] bg-[#111] p-5">
                <h5 className="mb-4 font-['JetBrains_Mono'] text-sm font-bold text-white">
                  {group.title}
                </h5>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="border border-[#555] bg-black px-2 py-1 font-['JetBrains_Mono'] text-xs text-gray-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-12">
          <div className="mb-6 inline-block border-[2px] border-black bg-black px-4 py-2 text-white">
            <h4 className="font-['JetBrains_Mono'] text-sm">
              <span className="text-[#00FF00]">cat</span> ./certifications.txt
            </h4>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {certifications.map((certification) => (
              <div
                key={certification.title}
                className="border-[2px] border-black bg-[#F0F0F0] p-5 shadow-[3px_3px_0_0_rgba(0,0,0,1)]"
              >
                <h5 className="font-['JetBrains_Mono'] text-sm font-bold">
                  {certification.title}
                </h5>
                <p className="mt-2 font-['JetBrains_Mono'] text-xs leading-relaxed text-gray-600">
                  {certification.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Experience Timeline */}
        <div className="mb-12">
          <div className="inline-block bg-black text-white px-4 py-2 border-[2px] border-black mb-6">
            <h4 className="font-['JetBrains_Mono'] text-sm">
              <span className="text-[#00FF00]">git</span> log --experience
            </h4>
          </div>
          <div className="space-y-6">
            {experience.map((job, i) => (
              <div
                key={i}
                className="bg-[#F0F0F0] border-[2px] border-black p-6 shadow-[4px_4px_0_0_rgba(0,0,0,1)]"
              >
                <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                  <div>
                    <h5 className="font-['Space_Grotesk'] font-bold text-lg">
                      {job.role}
                    </h5>
                    <p className="font-['JetBrains_Mono'] text-sm text-gray-600">
                      {job.company} · {job.location}
                    </p>
                  </div>
                  <span className="font-['JetBrains_Mono'] text-xs bg-black text-[#FFD700] px-3 py-1 border border-black whitespace-nowrap">
                    {job.period}
                  </span>
                </div>
                <ul className="space-y-1">
                  {job.bullets.map((b, j) => (
                    <li
                      key={j}
                      className="font-['JetBrains_Mono'] text-xs text-gray-700 leading-relaxed flex gap-2"
                    >
                      <span className="text-[#00FF00] shrink-0">→</span>
                      {b}
                    </li>
                  ))}
                </ul>
                {job.hardware && (
                  <div className="mt-5 border-t border-gray-300 pt-4">
                    <p className="mb-3 font-['JetBrains_Mono'] text-xs font-bold text-gray-700">
                      Sensors, devices &amp; tools — select an item for details
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {job.hardware.map((item) => (
                        <details key={item.name} className="group relative">
                          <summary className="cursor-pointer list-none border-[1px] border-black bg-white px-3 py-2 font-['JetBrains_Mono'] text-xs font-bold hover:bg-[#FFD700] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black [&::-webkit-details-marker]:hidden">
                            {item.name}
                          </summary>
                          <p className="mt-2 max-w-md border-[1px] border-black bg-white p-3 font-['JetBrains_Mono'] text-xs leading-relaxed text-gray-700 shadow-[3px_3px_0_0_rgba(0,0,0,1)]">
                            {item.description}
                          </p>
                        </details>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Terminal-style philosophy */}
        <div className="bg-[#0a0a0a] border-[2px] border-black p-6 shadow-[6px_6px_0_0_rgba(0,0,0,1)]">
          <div className="font-['JetBrains_Mono'] text-sm space-y-2">
            <div className="text-gray-600">// Seeking roles in</div>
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
