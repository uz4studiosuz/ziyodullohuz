"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Mail, Send, ChevronRight } from "lucide-react";

export default function Home() {
  const [activeSection, setActiveSection] = useState<"home" | "contact">("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Scroll spy to detect active section and change navbar styles
  useEffect(() => {
    const handleScroll = () => {
      const contactSection = document.getElementById("contact");
      if (!contactSection) return;

      const scrollPosition = window.scrollY + 120; // offset for nav bar
      if (scrollPosition >= contactSection.offsetTop) {
        setActiveSection("contact");
      } else {
        setActiveSection("home");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll helper
  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navItems = [
    { label: "BOSH SAHIFA", target: "home" },
    { label: "MEN HAQIMDA", target: "about-detail" },
    { label: "ALOQAGA CHIQISH", target: "contact" },
  ];

  return (
    <div className="relative min-h-screen bg-white text-black selection:bg-neutral-200 overflow-x-hidden">
      {/* Floating Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          activeSection === "contact"
            ? "bg-black/60 border-b border-neutral-900 text-white backdrop-blur-md"
            : "bg-white/80 border-b border-neutral-100 text-black backdrop-blur-md"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo Badge & Name */}
          <div className="flex items-center gap-3">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex flex-col items-center justify-center bg-gradient-to-br from-neutral-950 to-neutral-900 border border-neutral-800 rounded-full px-5 py-2 shadow-xl select-none cursor-pointer"
              onClick={() => scrollToSection("home")}
            >
              <span className="font-cursive text-amber-400 text-xl font-bold tracking-wider leading-none">SZ</span>
              <span className="text-[5px] text-amber-400/80 font-bold tracking-widest -mt-0.5 uppercase">Salimov</span>
              <span className="text-[4px] text-amber-400/60 font-semibold tracking-widest -mt-1 uppercase">Ziyodulloh</span>
            </motion.div>
            
            <span
              className={`font-cursive text-2xl md:text-3xl font-bold select-none tracking-wide transition-all duration-300 ${
                activeSection === "contact"
                  ? "text-transparent text-stroke-white"
                  : "text-transparent text-stroke-black-thick"
              }`}
            >
              Ziyodulloh Designe
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.target}
                onClick={() => scrollToSection(item.target)}
                className={`font-display text-lg tracking-wider cursor-pointer relative py-1 group transition-colors duration-300 ${
                  activeSection === "contact"
                    ? "text-neutral-300 hover:text-white"
                    : "text-neutral-700 hover:text-black"
                }`}
              >
                {item.label}
                <span
                  className={`absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${
                    activeSection === "contact" ? "bg-white" : "bg-black"
                  }`}
                />
              </button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg transition-colors ${
                activeSection === "contact"
                  ? "hover:bg-neutral-950 text-white"
                  : "hover:bg-neutral-100 text-black"
              }`}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
            onClick={() => setMobileMenuOpen(false)}
          >
            {/* Drawer Content */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-72 bg-neutral-950 text-white p-6 shadow-2xl flex flex-col gap-8 justify-between"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col gap-8 mt-16">
                <div className="flex items-center gap-3 border-b border-neutral-900 pb-6">
                  <div className="flex flex-col items-center justify-center bg-neutral-900 rounded-full px-4 py-1.5 border border-neutral-800">
                    <span className="font-cursive text-amber-400 text-lg font-bold tracking-wider leading-none">SZ</span>
                  </div>
                  <span className="font-cursive text-xl text-transparent text-stroke-white font-semibold">
                    Ziyodulloh Designe
                  </span>
                </div>

                <div className="flex flex-col gap-6">
                  {navItems.map((item) => (
                    <button
                      key={item.target}
                      onClick={() => scrollToSection(item.target)}
                      className="font-display text-2xl tracking-wider text-left text-neutral-300 hover:text-white transition-colors py-2 flex items-center justify-between group"
                    >
                      {item.label}
                      <ChevronRight size={20} className="text-neutral-600 group-hover:text-white transition-colors" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-neutral-900 pt-6 text-center text-xs text-neutral-500">
                © {new Date().getFullYear()} Ziyodulloh. Barcha huquqlar himoyalangan.
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Sections */}
      <main>
        {/* Section 1: Hero & About (Screenshot 1 Style) */}
        <section
          id="home"
          className="relative min-h-screen pt-28 pb-16 flex items-center justify-center bg-white px-6 overflow-hidden"
        >
          {/* Decorative subtle top-right background gradient */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-b from-neutral-50/50 to-transparent rounded-full blur-3xl pointer-events-none" />
          
          <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Column: Personal info & description */}
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col items-center lg:items-start text-center lg:text-left"
            >
              {/* Profile Avatar Card */}
              <div className="relative group">
                {/* Visual Fix: soft shadow-border layer for high-end look */}
                <div className="absolute -inset-1 bg-gradient-to-r from-amber-400/20 to-neutral-400/20 rounded-[44px] blur-md opacity-75 group-hover:opacity-100 transition duration-500" />
                <div className="relative w-64 h-72 sm:w-80 sm:h-96 rounded-[40px] overflow-hidden bg-neutral-100 shadow-2xl border-4 border-white transition-transform duration-500 group-hover:scale-[1.02]">
                  <Image
                    src="/assets/Shahsiy rasm.png"
                    alt="Salimov Ziyodulloh"
                    fill
                    sizes="(max-width: 768px) 256px, 320px"
                    priority
                    className="object-cover grayscale hover:grayscale-0 transition-all duration-700 ease-out"
                  />
                </div>
              </div>

              {/* Title: Salimov Ziyodulloh */}
              <h1 className="font-cursive text-5xl sm:text-6xl md:text-7xl font-bold text-transparent text-stroke-black-thick mt-8 mb-6 tracking-wide select-none drop-shadow-sm leading-tight">
                Salimov Ziyodulloh
              </h1>

              {/* Description box */}
              <div id="about-detail" className="max-w-lg space-y-3 font-sans text-neutral-800 text-base sm:text-lg text-left leading-relaxed">
                <p className="border-l-4 border-amber-400 pl-4 py-0.5 bg-neutral-50/50 rounded-r-md">
                  Men Salimov Ziyodulloh bu mening 1 rinchi saytim emas
                </p>
                <p className="pl-5">
                  Men yosh Dasturchiman hozirda tahminan
                </p>
                <p className="pl-5 font-semibold text-neutral-950 bg-amber-50/50 px-2 py-0.5 rounded inline-block">
                  90% it ni bilaman deb o'ylayman
                </p>
                <p className="pl-5">
                  Men 13 yoshdaman 5 sinfdan 6 sinfga kochdim
                </p>
              </div>
            </motion.div>

            {/* Right Column: Staggered Brand/Skill Cards */}
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col gap-6 sm:gap-8 justify-center items-center w-full max-w-lg mx-auto"
            >
              {/* Card 1: IT Center */}
              <motion.div
                whileHover={{ scale: 1.04, y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                className="w-full aspect-[21/9] sm:aspect-[2.3/1] bg-black rounded-[28px] overflow-hidden shadow-lg border border-neutral-900 flex items-center justify-center p-6 md:p-8 cursor-pointer relative group md:-translate-x-10"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative w-full h-full">
                  <Image
                    src="/assets/IT logo.png"
                    alt="IT Center Yaypan"
                    fill
                    sizes="(max-width: 768px) 100vw, 450px"
                    className="object-contain transition-transform duration-500 group-hover:scale-102"
                  />
                </div>
              </motion.div>

              {/* Card 2: Figma */}
              <motion.div
                whileHover={{ scale: 1.04, y: -5 }}
                className="w-full aspect-[21/9] sm:aspect-[2.3/1] bg-white rounded-[28px] overflow-hidden shadow-md border-2 border-black flex items-center justify-center p-6 md:p-8 cursor-pointer relative group md:translate-x-10"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative w-full h-full">
                  <Image
                    src="/assets/figma (3).png"
                    alt="Figma logo"
                    fill
                    sizes="(max-width: 768px) 100vw, 450px"
                    className="object-contain transition-transform duration-500 group-hover:scale-102"
                  />
                </div>
              </motion.div>

              {/* Card 3: Google */}
              <motion.div
                whileHover={{ scale: 1.04, y: -5 }}
                className="w-full aspect-[21/9] sm:aspect-[2.3/1] bg-white rounded-[28px] overflow-hidden shadow-md border-2 border-black flex items-center justify-center p-6 md:p-8 cursor-pointer relative group md:-translate-x-6"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative w-full h-full">
                  <Image
                    src="/assets/google.png"
                    alt="Google logo"
                    fill
                    sizes="(max-width: 768px) 100vw, 450px"
                    className="object-contain transition-transform duration-500 group-hover:scale-102"
                  />
                </div>
              </motion.div>

              {/* Card 4: Gemini */}
              <motion.div
                whileHover={{ scale: 1.04, y: -5 }}
                className="w-full aspect-[21/9] sm:aspect-[2.3/1] bg-black rounded-[28px] overflow-hidden shadow-lg border border-neutral-950 flex items-center justify-center p-6 md:p-8 cursor-pointer relative group md:translate-x-6"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative w-full h-full">
                  <Image
                    src="/assets/gemeni.png"
                    alt="Gemini logo"
                    fill
                    sizes="(max-width: 768px) 100vw, 450px"
                    className="object-contain transition-transform duration-500 group-hover:scale-102"
                  />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Section 2: Contact Page (Screenshot 2 Style) */}
        <section
          id="contact"
          className="relative min-h-screen flex items-center bg-black overflow-hidden"
        >
          {/* Neon stone background image */}
          <div className="absolute inset-0 select-none pointer-events-none">
            <Image
              src="/assets/orqa fon (2).png"
              alt="Background"
              fill
              className="object-cover object-center"
              priority
              quality={95}
            />
            {/* Soft dark overlay to make text highly legible */}
            <div className="absolute inset-0 bg-black/35" />
          </div>

          <div className="relative z-10 max-w-5xl w-full mx-auto px-6 sm:px-12 md:px-20 py-24 flex flex-col justify-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.15,
                  },
                },
              }}
              className="space-y-12 md:space-y-16"
            >
              {/* Telephone Item */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, x: -50 },
                  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
                }}
                className="group flex flex-col"
              >
                <span className="text-neutral-300 text-sm font-semibold tracking-wider uppercase mb-1.5 flex items-center gap-2">
                  <Phone size={14} className="text-emerald-400" /> TELL
                </span>
                <a
                  href="tel:+998911440064"
                  className="text-white text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight inline-block hover:text-emerald-400 transition-colors duration-300 origin-left hover:scale-[1.01] hover:drop-shadow-[0_0_12px_rgba(52,211,153,0.5)]"
                >
                  91 144 0064
                </a>
              </motion.div>

              {/* Email Item */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, x: -50 },
                  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
                }}
                className="group flex flex-col"
              >
                <span className="text-neutral-300 text-sm font-semibold tracking-wider lowercase mb-1.5 flex items-center gap-2">
                  <Mail size={14} className="text-rose-400" /> e-mail
                </span>
                <a
                  href="mailto:salimjonxaydarov28@gmail.com"
                  className="text-white text-xl sm:text-3xl md:text-4xl font-semibold break-all inline-block hover:text-rose-400 transition-colors duration-300 origin-left hover:scale-[1.01] hover:drop-shadow-[0_0_12px_rgba(251,113,133,0.5)]"
                >
                  salimjonxaydarov28@gmail.com
                </a>
              </motion.div>

              {/* Telegram Item */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, x: -50 },
                  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
                }}
                className="group flex flex-col"
              >
                <span className="text-neutral-300 text-sm font-semibold tracking-wider uppercase mb-1.5 flex items-center gap-2">
                  <Send size={14} className="text-cyan-400" /> Telegram
                </span>
                <a
                  href="https://t.me/Salimjon_1960"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight inline-block hover:text-cyan-400 transition-colors duration-300 origin-left hover:scale-[1.01] hover:drop-shadow-[0_0_12px_rgba(34,211,238,0.5)]"
                >
                  @Salimjon_1960
                </a>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-neutral-950 text-neutral-500 py-10 border-t border-neutral-900 text-center font-sans text-sm">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="font-cursive text-lg text-transparent text-stroke-white font-semibold mr-2">
              Salimov Ziyodulloh
            </span>
            - Shaxsiy Portfolio
          </div>
          <div className="flex gap-4">
            <a href="tel:+998911440064" className="hover:text-white transition-colors">Tel</a>
            <span>•</span>
            <a href="mailto:salimjonxaydarov28@gmail.com" className="hover:text-white transition-colors">Email</a>
            <span>•</span>
            <a href="https://t.me/Salimjon_1960" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Telegram</a>
          </div>
          <div>
            © {new Date().getFullYear()} Ziyodulloh. Barcha huquqlar himoyalangan.
          </div>
        </div>
      </footer>
    </div>
  );
}
