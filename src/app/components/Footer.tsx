import { Terminal, Wifi } from "lucide-react";
import { useEffect, useState } from "react";
import { motion } from "motion/react";

export function Footer() {
  const [showCursor, setShowCursor] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 500);

    const timeInterval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => {
      clearInterval(cursorInterval);
      clearInterval(timeInterval);
    };
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
  };

  return (
    <footer className="bg-black text-white border-t-[3px] border-[#FFD700]">
      {/* CLI Status Bar */}
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between font-mono text-xs">
          {/* Left: System Status */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-[#00FF00]" />
              <span className="text-[#00FF00]">System Status: ONLINE</span>
            </div>
            <div className="flex items-center gap-2">
              <Wifi className="w-4 h-4 text-[#00FF00]" />
              <span>Connected</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gray-400">Branch:</span>
              <span className="text-[#FFD700]">main</span>
            </div>
          </div>

          {/* Right: Time and User */}
          <div className="flex items-center gap-6">
            <span className="text-gray-400">{formatTime(currentTime)}</span>
            <span>annasafyah@kairo31</span>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Column 1: About */}
            <div>
              <h4 className="font-mono font-bold mb-3 text-[#FFD700]">
                ~/about
              </h4>
              <p className="font-sans text-base leading-relaxed text-gray-200">
                Physics graduate (Electronics &amp; Instrumentation) focused on
                IoT, data systems, and sensor calibration. Saved 14.7% energy and
                built a pipeline processing 4.1M satellite records.
              </p>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h4 className="font-mono font-bold mb-3 text-[#FFD700]">
                ~/quick-links
              </h4>
              <ul className="space-y-2 font-sans text-[15px] text-gray-200">
                <li>
                  <motion.a href="#projects" whileHover={{ x: 2, color: "#ffffff" }} whileTap={{ scale: 0.98 }} transition={{ type: "spring", stiffness: 440, damping: 28 }}>
                    → Projects & Research
                  </motion.a>
                </li>
                <li>
                  <motion.a href="#about" whileHover={{ x: 2, color: "#ffffff" }} whileTap={{ scale: 0.98 }} transition={{ type: "spring", stiffness: 440, damping: 28 }}>
                    → About & Experience
                  </motion.a>
                </li>
                <li>
                  <motion.a href="#contact" whileHover={{ x: 2, color: "#ffffff" }} whileTap={{ scale: 0.98 }} transition={{ type: "spring", stiffness: 440, damping: 28 }}>
                    → Contact
                  </motion.a>
                </li>
                <li>
                  <motion.a
                    href="https://github.com/kairo31"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 2, color: "#ffffff" }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 440, damping: 28 }}
                  >
                    → github.com/kairo31
                  </motion.a>
                </li>
              </ul>
            </div>

            {/* Column 3: Contact */}
            <div>
              <h4 className="font-mono font-bold mb-3 text-[#FFD700]">
                ~/contact
              </h4>
              <div className="space-y-2 font-sans text-[15px] text-gray-200">
                <p>
                  <span className="text-white">Email:</span> annasafyahh@gmail.com
                </p>
                <p>
                  <span className="text-white">GitHub:</span> @kairo31
                </p>
                <p>
                  <span className="text-white">LinkedIn:</span> in/annasafyahh
                </p>
                <p>
                  <span className="text-white">Location:</span> Banyumas,
                  Central Java, Indonesia
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar with Terminal Prompt */}
      <div className="border-t border-gray-800 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6 py-3">
          <div className="font-mono text-xs flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-[#00FF00]">annasafyah@kairo31</span>
              <span className="text-gray-400">:</span>
              <span className="text-blue-600">~</span>
              <span className="text-gray-400">$</span>
              <span className="text-gray-400">
                echo "© 2026 Annasafyah Hayati · All rights reserved"
              </span>
              {showCursor && (
                <span className="inline-block w-2 h-3 bg-white ml-1" />
              )}
            </div>
            <div className="text-gray-400">Built with React + Tailwind CSS</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
