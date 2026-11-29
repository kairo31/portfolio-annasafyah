import { Mail, Github, Linkedin, Send, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import type { FormEvent } from "react";

export function ContactSection() {
  const [formState, setFormState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setFormState("sending");

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        console.error(`Contact form submission failed with status ${response.status}.`);
        setFormState("error");
        return;
      }

      form.reset();
      setFormState("sent");
    } catch (error) {
      console.error("Contact form submission failed.", error);
      setFormState("error");
    }
  };

  const socialLinks = [
    {
      icon: Github,
      label: "GitHub",
      handle: "@kairo31",
      url: "https://github.com/kairo31",
      color: "#FFD700",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      handle: "in/annasafyahh",
      url: "https://linkedin.com/in/annasafyahh",
      color: "#00FF00",
    },
    {
      icon: Mail,
      label: "Email",
      handle: "annasafyahh@gmail.com",
      url: "mailto:annasafyahh@gmail.com",
      color: "#FFD700",
    },
    {
      icon: MapPin,
      label: "Location",
      handle: "Banyumas, Indonesia",
      url: "#",
      color: "#00FF00",
    },
  ];

  return (
    <section id="contact" className="py-20 px-6 bg-[#F0F0F0]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-12">
          <div className="inline-block bg-black text-white px-4 py-2 border-[2px] border-black mb-4">
            <h2 className="font-mono text-sm">
              <span className="text-[#00FF00]">cat</span> contact.txt
            </h2>
          </div>
          <h3 className="mb-4 font-sans text-4xl font-bold">
            Get In Touch
          </h3>
          <p className="max-w-2xl font-sans text-base leading-relaxed text-zinc-800">
            // Seeking Quality Engineer / IoT Engineer roles. Open to
            research collaborations, internships, or just a good conversation
            about sensors and reinforcement learning.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <div className="bg-white border-[3px] border-black shadow-[8px_8px_0_0_rgba(0,0,0,1)]">
            <div className="bg-black text-white px-4 py-2 border-b-[2px] border-black">
              <span className="font-mono text-sm font-bold">
                send_message.sh
              </span>
            </div>
            <form
              action="https://formspree.io/f/xkjjbllj"
              method="POST"
              className="p-8 space-y-6"
              onSubmit={handleSubmit}
            >
              <div>
                <label htmlFor="contact-name" className="mb-2 block font-sans text-base font-semibold">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  className="w-full border-[2px] border-black px-4 py-3 font-sans text-base leading-relaxed focus:outline-none focus:shadow-[4px_4px_0_0_#FFD700]"
                  placeholder="Your name"
                  required
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-2 block font-sans text-base font-semibold">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  className="w-full border-[2px] border-black px-4 py-3 font-sans text-base leading-relaxed focus:outline-none focus:shadow-[4px_4px_0_0_#FFD700]"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-2 block font-sans text-base font-semibold">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  className="w-full resize-none border-[2px] border-black px-4 py-3 font-sans text-base leading-relaxed focus:outline-none focus:shadow-[4px_4px_0_0_#FFD700]"
                  rows={6}
                  placeholder="Tell me about the opportunity..."
                  required
                />
              </div>

              <motion.button
                type="submit"
                disabled={formState === "sending" || formState === "sent"}
                whileHover={formState === "sending" || formState === "sent" ? undefined : { y: -2 }}
                whileTap={formState === "sending" || formState === "sent" ? undefined : { scale: 0.98, y: 1 }}
                animate={{
                  backgroundColor: formState === "sent" ? "#15803d" : formState === "error" ? "#7f1d1d" : "#000000",
                  boxShadow: formState === "sent" ? "4px 4px 0 0 #86efac" : "4px 4px 0 0 #00FF00",
                  opacity: formState === "sending" ? 0.75 : 1,
                }}
                transition={{ type: "spring", stiffness: 420, damping: 30 }}
                className="flex w-full items-center justify-center gap-2 border-[3px] border-black px-6 py-4 font-sans font-bold text-white disabled:cursor-not-allowed"
              >
                {formState === "sending" ? (
                  <>
                    <Send className="h-4 w-4 animate-pulse" />
                    Sending...
                  </>
                ) : formState === "sent" ? (
                  <>✓ Message sent</>
                ) : formState === "error" ? (
                  <>Try sending again</>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </motion.button>
              <p
                hidden={formState === "idle"}
                aria-live="polite"
                role={formState === "error" ? "alert" : "status"}
                className="font-sans text-[15px] leading-relaxed text-zinc-800"
              >
                {formState === "sent"
                  ? "Thanks — your message was sent successfully."
                  : formState === "error"
                    ? "The message could not be sent. Please try again or email me directly."
                    : formState === "sending"
                      ? "Sending your message securely..."
                      : ""}
              </p>
            </form>
          </div>

          {/* Social Links & Info */}
          <div className="space-y-6">
            {/* Social Grid */}
            <div className="grid grid-cols-2 gap-4">
              {socialLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.url}
                  target={link.url.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.97, y: 1 }}
                  transition={{ type: "spring", stiffness: 420, damping: 28 }}
                  className="group flex flex-col border-[2px] border-black bg-white p-6"
                  style={{ boxShadow: `4px 4px 0 0 ${link.color}` }}
                >
                  <link.icon className="w-8 h-8 mb-3" />
                  <span className="block font-sans text-base font-bold">
                    {link.label}
                  </span>
                  <span className="mt-1 break-all font-sans text-[15px] text-zinc-800">
                    {link.handle}
                  </span>
                </motion.a>
              ))}
            </div>

            {/* Direct Contact Info */}
            <div className="bg-black text-white border-[3px] border-black p-8 shadow-[8px_8px_0_0_#FFD700]">
              <h4 className="font-mono font-bold text-[#FFD700] mb-6">
                // Direct Contact
              </h4>
              <div className="space-y-3 font-sans text-base">
                <div>
                  <span className="text-gray-300">Email:</span>
                  <br />
                  <motion.a
                    href="mailto:annasafyahh@gmail.com"
                    whileHover={{ color: "#00FF00", x: 2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 440, damping: 28 }}
                    className="text-white"
                  >
                    annasafyahh@gmail.com
                  </motion.a>
                </div>
                <div>
                  <span className="text-gray-300">Phone:</span>
                  <br />
                  <motion.a
                    href="tel:+6283861379830"
                    whileHover={{ color: "#00FF00", x: 2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 440, damping: 28 }}
                    className="text-white"
                  >
                    +62 838-6137-9830
                  </motion.a>
                </div>
                <div>
                  <span className="text-gray-300">Location:</span>
                  <br />
                  <span className="text-white">
                    Banyumas, Central Java, Indonesia
                  </span>
                </div>
                <div>
                  <span className="text-gray-300">Availability:</span>
                  <br />
                  <span className="text-[#00FF00]">
                    ● Open to opportunities
                  </span>
                </div>
              </div>
            </div>

            {/* Response Time Info */}
            <div className="bg-white border-[2px] border-black p-6 shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
              <div className="space-y-2">
                <div className="font-mono text-sm text-zinc-700">$ response_time --estimate</div>
                <div className="font-sans text-base leading-relaxed text-zinc-800">
                  → Email:{" "}
                  <span className="font-semibold">Within 24 hours</span>
                </div>
                <div className="font-sans text-base leading-relaxed text-zinc-800">
                  → LinkedIn:{" "}
                  <span className="font-semibold">Within 48 hours</span>
                </div>
                <div className="mt-3 font-mono text-sm text-zinc-700">
                  // All messages read personally — no bots
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
