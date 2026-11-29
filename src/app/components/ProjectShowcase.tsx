import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { DeviceMockup } from "./DeviceMockup";
import { DashboardPreview } from "./DashboardPreview";
import { PzemPreview } from "./PzemPreview";
import { ExternalLink } from "lucide-react";
import { PurifierPreview } from "./SmartPurifierShowcase";

const projects = {
  karhutla: {
    tag: "Pantau Karhutla",
    l1: "Setiap titik api,",
    l2: "terpantau seketika.",
    desc: "Dashboard pemantauan kebakaran hutan dan lahan berbasis data satelit NASA FIRMS, CHIRPS, dan NOAA. Pipeline ETL otomatis via GitHub Actions.",
    link: "https://karhutla.annasafyah.dev/",
    tags: ["Automated ETL Pipeline", "Python", "JavaScript", "GitHub Actions", "NASA FIRMS / CHIRPS / NOAA data", "Machine Learning", "Forecasting"],
    glow: "rgba(14,165,233,.25)",
    status: undefined,
  },
  pzem: {
    tag: "Hemat Daya",
    l1: "Pakai listrik secukupnya,",
    l2: "hemat setiap watt.",
    desc: "Pantau pemakaian listrik secara realtime dengan sensor PZEM-004T, temukan pemborosan, dan tekan tagihan bulanan Anda.",
    link: "https://test-reading-the-pzem.firebaseapp.com/monitoring.html",
    tags: ["ESP32", "Firebase", "Python", "GitHub Actions", "AIoT", "Forecasting", "Machine Learning"],
    glow: "rgba(16,185,129,.2)",
    status: undefined,
  },
  purifier: {
    tag: "Purifier HEPA Adaptif",
    l1: "Uji strategi purifier,",
    l2: "sebelum dirakit.",
    desc: "Digital twin Python membandingkan strategi kendali PM2.5 dan biometrik opsional. Logika kontrol C++ juga diuji terhadap simulator untuk firmware ESP32-S3.",
    link: "https://github.com/kairo31/Adaptive-HEPA-Air-Purifier-for-Wildfire-Smoke-Mitigation--Digital-Twin-Simulation---ESP32-S3-Firmwar",
    tags: ["Digital Twin", "Python", "NumPy", "Matplotlib", "Monte Carlo Simulation", "C++", "ESP32-S3", "PlatformIO", "pytest", "GitHub Actions"],
    glow: "rgba(14,165,233,.18)",
    status: "Simulator",
  },
} as const;

type Key = keyof typeof projects;

export function ProjectShowcase() {
  const [key, setKey] = useState<Key>("karhutla");
  const p = projects[key];

  return (
    <div className="relative overflow-hidden rounded-none bg-[#060a12] border-[2px] border-black md:col-span-2 shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
      {/* Background glow */}
      <motion.div
        animate={{ opacity: [0.82, 1, 0.82] }}
        transition={{ type: "spring", stiffness: 45, damping: 12, repeat: Infinity }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{ background: `radial-gradient(ellipse, ${p.glow}, transparent 70%)` }}
      />
      <div className="pointer-events-none absolute inset-0 opacity-[.04] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]" />

      <div className="relative px-6 py-8">
        {/* Toggle buttons */}
        <div className="mb-8 flex justify-center">
          <div className="flex max-w-full gap-2 overflow-x-auto border-[2px] border-black bg-black p-1 shadow-[4px_4px_0_0_#FFD700]">
            {(Object.keys(projects) as Key[]).map((k) => (
              <motion.button
                key={k}
                type="button"
                layout
                aria-pressed={key === k}
                onClick={() => setKey(k)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96, y: 1 }}
                transition={{ type: "spring", stiffness: 440, damping: 28 }}
                className={[
                  "relative shrink-0 border-[2px] px-4 py-1.5 text-sm font-sans font-semibold",
                  key === k
                    ? "border-[#FFD700] text-black shadow-none"
                    : "border-transparent bg-transparent text-slate-400 hover:text-white",
                ].join(" ")}
              >
                {key === k && (
                  <motion.span
                    layoutId="showcase-active-project"
                    className="absolute inset-0 bg-[#FFD700]"
                    transition={{ type: "spring", stiffness: 440, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{projects[k].tag}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Content: text left, mockup right */}
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {/* Text */}
          <AnimatePresence mode="wait">
            <motion.div
              key={key + "-text"}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
              className="text-slate-100"
            >
              <h3 className="text-3xl font-bold leading-tight tracking-tight font-sans lg:text-4xl">
                {p.l1}<br />
                <span className="bg-gradient-to-r from-yellow-300 via-[#FFD700] to-yellow-500 bg-clip-text text-transparent">
                  {p.l2}
                </span>
              </h3>
              <p className="mt-4 max-w-sm font-sans text-base leading-relaxed text-slate-200">
                {p.desc}
              </p>

              {/* Tech stack */}
              <div className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border-[2px] border-white bg-white px-3 py-1.5 font-sans text-sm font-bold text-black shadow-[3px_3px_0_0_#FFD700]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Link */}
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <motion.a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  whileHover={{ x: 3, color: "#fde047" }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 440, damping: 28 }}
                  className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-[#FFD700]"
                >
                  <ExternalLink className="size-3.5" />
                  {key === "purifier" ? "Lihat repo GitHub" : "Lihat live demo"}
                </motion.a>
                {p.status && (
                  <span className="inline-flex items-center gap-2 border border-yellow-400/60 bg-yellow-400/10 px-3 py-1 font-sans text-sm font-bold uppercase tracking-wider text-yellow-400">
                    <span className="size-2 animate-pulse rounded-full bg-yellow-400" />
                    {p.status}
                  </span>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Device mockup */}
          <AnimatePresence mode="wait">
            <motion.div
              key={key + "-mockup"}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ type: "spring", stiffness: 240, damping: 26, delay: 0.04 }}
              className="relative pb-10 pr-10"
            >
              <DeviceMockup type="laptop">
                {key === "karhutla"
                  ? <DashboardPreview variant="desktop" />
                  : key === "pzem"
                    ? <PzemPreview variant="desktop" />
                    : <PurifierPreview variant="desktop" />}
              </DeviceMockup>
              <div className="absolute bottom-0 right-0 w-36">
                <DeviceMockup type="mobile">
                  {key === "karhutla"
                    ? <DashboardPreview variant="mobile" />
                    : key === "pzem"
                      ? <PzemPreview variant="mobile" />
                      : <PurifierPreview variant="mobile" />}
                </DeviceMockup>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
