"use client";

import { motion } from "framer-motion";
import Link from "next/link";

// session 5
export default function Hero() {
  return (
    <div>
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center w-full px-6 overflow-hidden">
        <div className="absolute bottom-1/2 -left-40 w-125 h-125 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/3 -right-40 w-125 h-125 bg-cyan-500/20 rounded-full blur-3xl" />

        <motion.span
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1 text-sm text-cyan-300 backdrop-blur"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          Web & UI Maker
        </motion.span>

        <motion.h1
          className="relative text-5xl md:text-7xl font-extrabold bg-clip-text text-transparent bg-linear-to-r from-primary to-blue-500"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Front-end Developer
          <span className="absolute inset-0 blur-2xl bg-linear-to-r from-primary to-blue-500 opacity-20" />
        </motion.h1>

        <motion.p
          className="mt-8 max-w-2xl text-xl leading-relaxed text-secondary"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
        >
          I design and build modern, performant and animated web interfaces
          focused on <span className="text-primary">user experience</span> and{" "}
          <span className="text-primary">clean architecture</span>.
        </motion.p>

        <motion.div
          className="mt-8 md:mt-12 flex gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Link href="/">
            <motion.button
              className="px-5 py-2 md:px-8 md:py-3 rounded-full bg-primary text-black text-sm md:text-base font-semibold shadow-lg shadow-cyan-500/30 cursor-pointer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
            >
              View projects
            </motion.button>
          </Link>

          <Link href="#footer">
            <motion.button
              className="px-5 py-2 md:px-8 md:py-3 rounded-full border border-primary text-primary hover:bg-primary hover:text-black transition cursor-pointer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact me
            </motion.button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
// end of session 5
