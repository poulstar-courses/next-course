"use client";

import { BsJavascript, BsTypescript } from "react-icons/bs";
import Container from "./Container";
import { motion } from "framer-motion";
import { FaHtml5, FaNodeJs, FaReact } from "react-icons/fa";
import { RiTailwindCssFill } from "react-icons/ri";
import { SiNextdotjs } from "react-icons/si";
import { FaCss } from "react-icons/fa6";

// session 8
const techStack = [
  { name: "HTML", icon: <FaHtml5 color="#E34C26" size={25} /> },
  { name: "CSS", icon: <FaCss color="#663399" size={25} /> },
  { name: "JavaScript", icon: <BsJavascript color="#F7DF1E" size={25} /> },
  { name: "TailwindCss", icon: <RiTailwindCssFill color="#06B6D4" size={25} /> },
  { name: "React", icon: <FaReact color="#61DAFB" size={25}/> },
  { name: "TypeScript", icon: <BsTypescript color="#3178C6" size={25} /> },
  { name: "Nextjs", icon: <SiNextdotjs color="#FFFFFF" size={25} /> },
  { name: "Nodejs", icon: <FaNodeJs color="#539E43" size={25} /> },
];

export default function TechStack() {
  return (
    <div>
      <section className="py-20 bg-black/90 mt-10 md:mt-30">
        <Container>
          <h2 className="text-3xl font-bold text-center">Tech Stack</h2>
          <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6 mt-15">
            {techStack.map((item) => (
              <motion.div
                className="flex justify-center items-center text-center gap-2 py-3 rounded-full bg-white/5 border border-slate-700 text-secondary cursor-default"
                whileHover={{ scale: 1.1 }}
                key={item.name}
              >
                <span>{item.icon}</span>
                <span>{item.name}</span>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
// end of session 8
