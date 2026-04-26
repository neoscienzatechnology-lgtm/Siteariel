import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import CTA from "./components/CTA";
import Courses from "./components/Courses";
import Features from "./components/Features";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import ParticlesBackground from "./components/ParticlesBackground";

function Loader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45 } }}
      className="fixed inset-0 z-50 grid place-items-center bg-slate-950"
    >
      <div className="space-y-3 text-center">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-purple-400 border-t-transparent" />
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Carregando experiência</p>
      </div>
    </motion.div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 750);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#05070f] font-sans text-white antialiased">
      <ParticlesBackground />

      <div className="pointer-events-none absolute inset-0 -z-0 bg-[radial-gradient(circle_at_top,rgba(168,85,247,0.2),transparent_40%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.2),transparent_35%)]" />

      <AnimatePresence>{loading && <Loader />}</AnimatePresence>

      <main className="relative z-10">
        <Hero />
        <Features />
        <Courses />
        <CTA />
      </main>

      <Footer />
    </div>
  );
}
