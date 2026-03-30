"use client";

import { experiences } from "@/data/experience";
import { motion } from "framer-motion";
import Particles from "@/components/Particles";

export default function Experience() {
  return (
    <section className="relative px-6 py-20 max-w-6xl mx-auto">

      {/* Background */}
      <Particles />

      {/* Heading */}
      <h1 className="text-5xl font-bold mb-16 text-center">
        Experience 💼
      </h1>

      {experiences.map((exp, index) => (
        <div key={index} className="relative flex items-start gap-10">

          {/* LEFT TIMELINE */}
          <div className="relative flex flex-col items-center">

            {/* Year */}
            <span className="text-gray-300 text-lg mb-4">
              {exp.year}
            </span>

            {/* Line */}
            <div className="w-[2px] h-64 bg-gradient-to-b from-blue-500 to-purple-600"></div>

            {/* Glowing Dot */}
            <div className="absolute top-10 w-6 h-6 rounded-full bg-blue-500 shadow-[0_0_25px_rgba(59,130,246,0.9)]"></div>

          </div>

          {/* RIGHT CARD */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-1"
          >
            
            {/* GLOW BORDER */}
            <div className="p-[1px] rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600">
              
              {/* CARD */}
              <div className="p-6 rounded-2xl bg-black/60 backdrop-blur-xl border border-white/10">

                {/* COMPANY */}
                <h2 className="text-2xl font-semibold text-white">
                  {exp.company}
                </h2>

                {/* ROLE */}
                <p className="text-gray-300 mb-2">
                  {exp.role}
                </p>

                {/* DURATION */}
                <p className="text-gray-400 mb-4">
                  ● {exp.duration}
                </p>

                {/* POINTS */}
                <ul className="text-gray-400 space-y-2 mb-4">
                  {exp.points.map((point, i) => (
                    <li key={i}>• {point}</li>
                  ))}
                </ul>

                {/* SKILLS TAGS */}
                <div className="flex gap-2 flex-wrap">
                  {exp.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-sm rounded-md bg-white/10 border border-white/10"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

              </div>
            </div>

          </motion.div>

        </div>
      ))}

    </section>
  );
}