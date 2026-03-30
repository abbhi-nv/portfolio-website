"use client";

import Image from "next/image";
import { useRouter } from "next/navigation"; // ✅ NEW
import { projects } from "@/data/projects";
import Particles from "@/components/Particles";
import { motion } from "framer-motion";

export default function Projects() {
  const router = useRouter(); // ✅ NEW
  const topProject = projects[0];
  const others = projects.slice(1);

  return (
    <section className="relative px-6 py-20 max-w-7xl mx-auto">
      
      {/* Background Particles */}
      <Particles />

      {/* Heading */}
      <h1 className="text-5xl font-bold mb-16 text-center">
        My Projects 🚀
      </h1>

      {/* 🔥 TOP PROJECT CLICKABLE */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="mb-16 cursor-pointer"
        onClick={() => router.push(`/projects/${topProject.slug}`)}
      >
        {/* GLOW BORDER */}
        <div className="p-[1px] rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600">
          
          {/* CARD */}
          <div className="p-6 rounded-2xl bg-black/60 backdrop-blur-xl border border-white/10">
            
            <div className="grid md:grid-cols-2 gap-8 items-center">
              
              {/* LEFT */}
              <div className="space-y-4">
                <h2 className="text-3xl font-bold text-blue-400">
                  🌱 {topProject.name}
                </h2>

                <p className="text-gray-300">
                  {topProject.description}
                </p>

                <ul className="text-gray-400 space-y-1">
                  {topProject.points.map((p, i) => (
                    <li key={i}>✔ {p}</li>
                  ))}
                </ul>

                <div className="flex gap-4 mt-4">
                  <a
                    href={topProject.live}
                    target="_blank"
                    onClick={(e) => e.stopPropagation()} // ✅ FIX
                    className="px-5 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:scale-105 transition"
                  >
                    Live Demo
                  </a>

                  <a
                    href={topProject.github}
                    target="_blank"
                    onClick={(e) => e.stopPropagation()} // ✅ FIX
                    className="px-5 py-2 rounded-lg border border-white/20 hover:border-white"
                  >
                    GitHub
                  </a>
                </div>
              </div>

              {/* IMAGE */}
              <div className="relative w-full h-64 md:h-80 rounded-xl overflow-hidden">
                <Image
                  src={topProject.image}
                  alt={topProject.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                  className="object-cover hover:scale-110 transition duration-500"
                />
              </div>

            </div>

          </div>
        </div>
      </motion.div>

      {/* 🔥 OTHER PROJECTS */}
      <div className="grid md:grid-cols-2 gap-8">
        {others.map((project, index) => (
          
          <motion.div
            key={index}
            whileHover={{ scale: 1.03 }}
            className="cursor-pointer"
            onClick={() => router.push(`/projects/${project.slug}`)}
          >
            {/* GLOW BORDER */}
            <div className="p-[1px] rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600">
              
              {/* CARD */}
              <div className="p-6 rounded-2xl bg-black/60 backdrop-blur-xl border border-white/10">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                  
                  {/* LEFT TEXT */}
                  <div className="space-y-3">
                    <h3 className="text-2xl font-semibold text-purple-300">
                      {project.name}
                    </h3>

                    <p className="text-gray-400">
                      {project.description}
                    </p>

                    <ul className="text-gray-500 space-y-1">
                      {project.points.map((p, i) => (
                        <li key={i}>✔ {p}</li>
                      ))}
                    </ul>

                    <div className="flex gap-3 mt-3">
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          onClick={(e) => e.stopPropagation()} // ✅ FIX
                          className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:scale-105 transition"
                        >
                          Live
                        </a>
                      )}

                      <a
                        href={project.github}
                        target="_blank"
                        onClick={(e) => e.stopPropagation()} // ✅ FIX
                        className="px-4 py-2 rounded-lg border border-white/20 hover:border-white"
                      >
                        GitHub
                      </a>
                    </div>
                  </div>

                  {/* RIGHT IMAGE */}
                  <div className="relative w-full h-40 md:h-48 rounded-xl overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover hover:scale-110 transition duration-500"
                    />
                  </div>

                </div>

              </div>
            </div>

          </motion.div>

        ))}
      </div>

    </section>
  );
}