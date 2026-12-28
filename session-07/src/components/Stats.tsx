"use client";

import AnimatedCounter from "./AnimatedCounter";
import Container from "./Container";
import { motion } from "framer-motion";

// session 6
const stats = [
  { value: 5, suffix: "+", label: "years experience" },
  { value: 30, suffix: "+", label: "Project completed" },
  { value: 23, suffix: "+", label: "Happy clients" },
  { value: 100, suffix: "%", label: "Creative minded" },
];

export default function Stats() {
  return (
    <div>
      <Container>
        <section>
          <div className="w-full mx-auto grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-8 text-center mt-20 md:mt-50">
            {stats.map((stat) => (
              <motion.div
                className="p-6 rounded-xl bg-white/5 border border-slate-800"
                key={stat.label}
              >
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                <div className="text-secondary mt-2 text-sm md:text-lg">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </Container>
    </div>
  );
}
// end of session 6
