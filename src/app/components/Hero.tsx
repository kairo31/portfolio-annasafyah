import { Minus, Square, X, ArrowDownToLine, ArrowRight } from "lucide-react";
import { MagneticLink } from "./InteractionPrimitives";

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
      {/* Grid Background Pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(to right, black 1px, transparent 1px),
            linear-gradient(to bottom, black 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Main Window Container */}
      <div className="relative w-full max-w-4xl">
        {/* Windows 95 Style Window */}
        <div className="bg-[#F0F0F0] border-[3px] border-black shadow-[8px_8px_0_0_rgba(0,0,0,1)]">
          {/* Title Bar */}
          <div className="bg-gradient-to-r from-[#000080] to-[#1084d0] px-2 py-1 flex items-center justify-between border-b-[2px] border-black">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-white border border-black" />
              <span className="font-sans text-sm font-bold text-white">
                portfolio.exe — Annasafyah Hayati
              </span>
            </div>
            <div className="flex gap-1" aria-hidden="true">
              <span className="w-5 h-5 bg-[#C0C0C0] border-[2px] border-white border-b-black border-r-black flex items-center justify-center">
                <Minus className="w-3 h-3" />
              </span>
              <span className="w-5 h-5 bg-[#C0C0C0] border-[2px] border-white border-b-black border-r-black flex items-center justify-center">
                <Square className="w-2 h-2" />
              </span>
              <span className="w-5 h-5 bg-[#C0C0C0] border-[2px] border-white border-b-black border-r-black flex items-center justify-center">
                <X className="w-3 h-3" />
              </span>
            </div>
          </div>

          {/* Window Content */}
          <div className="p-6 sm:p-8 md:p-12">
            {/* Terminal Output Style */}
            <div className="mb-8 space-y-4">
              <h1 className="mb-4 font-sans text-4xl font-bold leading-tight sm:text-5xl">
                IoT ENGINEER<br />& DATA ENGINEER
              </h1>
              <p className="max-w-2xl font-sans text-base leading-relaxed text-zinc-800">
                Physics graduate in Electronics &amp; Instrumentation connecting
                calibrated sensor hardware to IoT data systems, analytics, and
                calibration and hardware testing.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="flex min-h-20 flex-col justify-center border-[2px] border-black bg-[#FFD700] px-4 py-3 shadow-[3px_3px_0_0_rgba(0,0,0,1)]">
                <div className="font-mono text-2xl font-black leading-none sm:text-3xl">14.7%</div>
                <div className="mt-2 font-mono text-[10px] font-bold uppercase leading-tight tracking-wide sm:text-xs">Energy Saved</div>
              </div>
              <div className="flex min-h-20 flex-col justify-center border-[2px] border-black bg-[#00FF00] px-4 py-3 shadow-[3px_3px_0_0_rgba(0,0,0,1)]">
                <div className="font-mono text-2xl font-black leading-none sm:text-3xl">4.1M</div>
                <div className="mt-2 font-mono text-[10px] font-bold uppercase leading-tight tracking-wide sm:text-xs">Satellite Records</div>
              </div>
              <div className="flex min-h-20 flex-col justify-center border-[2px] border-black bg-white px-4 py-3 shadow-[3px_3px_0_0_rgba(0,0,0,1)]">
                <div className="font-mono text-2xl font-black leading-none sm:text-3xl">60+</div>
                <div className="mt-2 font-mono text-[10px] font-bold uppercase leading-tight tracking-wide sm:text-xs">Sensors Calibrated</div>
              </div>
              <div className="flex min-h-20 flex-col justify-center border-[2px] border-black bg-black px-4 py-3 text-white shadow-[3px_3px_0_0_#FFD700]">
                <div className="font-mono text-2xl font-black leading-none text-[#FFD700] sm:text-3xl">100%</div>
                <div className="mt-2 font-mono text-[10px] font-bold uppercase leading-tight tracking-wide text-gray-300 sm:text-xs">HIL Reliability</div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <MagneticLink
                href="#projects"
                className="inline-flex items-center gap-2 border-[2px] border-black bg-[#FFD700] px-5 py-3 font-sans font-bold shadow-[4px_4px_0_0_rgba(0,0,0,1)]"
              >
                Lihat Proyek <ArrowRight className="w-4 h-4" />
              </MagneticLink>
              <MagneticLink
                href="/CV_Annasafyah_Hayati.pdf"
                download
                className="inline-flex items-center gap-2 border-[2px] border-black bg-white px-5 py-3 font-sans font-bold shadow-[4px_4px_0_0_rgba(0,0,0,1)]"
              >
                Download CV (PDF) <ArrowDownToLine className="w-4 h-4" />
              </MagneticLink>
            </div>
          </div>
        </div>

        {/* Blinking Cursor Effect */}
        <div className="mt-8 font-mono text-sm flex items-center gap-2">
          <span className="text-[#00FF00]">annasafyah@kairo31</span>
          <span className="text-black">:</span>
          <span className="text-blue-600">~</span>
          <span className="text-black">$</span>
          <span className="inline-block w-2 h-4 bg-black animate-pulse ml-1" />
        </div>
      </div>
    </section>
  );
}
