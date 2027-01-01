"use client";

import Container from "./Container";
import { motion } from "framer-motion";

// session 7
const services = [
  {
    title: "Frontend Developer",
    description:
      "Building fast, scalable and maintainable interfaces using React and Nextjs.",
  },
  {
    title: "UI & Animation",
    description:
      "Crafting smooth animations and interactions with Framer Motion.",
  },
  {
    title: "Performance",
    description:
      "Optimizing web apps for speed, accessibility and search engines.",
  },
];

export default function Services() {
  return (
    <div>
      <Container>
        <section className="mt-30 md:mt-50">
          <h2 className="text-3xl font-bold text-center ">What I do?</h2>
          <div className="grid lg:grid-cols-3 gap-5 lg:gap-10 mx-auto mt-14">
            {services.map((item) => (
              <motion.div
                className="p-4 md:p-8 rounded-xl bg-linear-to-b from-white/10 to-white/5 border border-slate-800"
                whileHover={{ y: -10 }}
                key={item.title}
              >
                <h3 className="text-xl font-semibold mb-4">{item.title}</h3>
                <p className="text-secondary leading-relaxed text-sm">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </section>
      </Container>
    </div>
  );
}
// end of session 7
