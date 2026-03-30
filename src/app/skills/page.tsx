"use client";

import Particles from "@/components/Particles";
import { motion } from "framer-motion";

import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaJava,
} from "react-icons/fa";

import {
  SiJavascript,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiPostman,
  SiSelenium,
  SiAppium,
} from "react-icons/si";

const skillData = [
  {
    title: "Frontend",
    color: "from-blue-500 to-cyan-400",
    description: "Building responsive & interactive UIs",
    skills: [
      { name: "React.js", icon: <FaReact />, level: "Expert" },
      { name: "HTML5", icon: <FaHtml5 />, level: "Advanced" },
      { name: "CSS3 / SCSS", icon: <FaCss3Alt />, level: "Advanced" },
      { name: "JavaScript (ES6+)", icon: <SiJavascript />, level: "Advanced" },
      { name: "Responsive Design", icon: "📱", level: "Advanced" },
    ],
    specialties: [
      "Responsive Design",
      "REST API Integration",
      "Modern UI/UX",
    ],
  },
  {
    title: "Backend",
    color: "from-purple-500 to-pink-500",
    description: "Scalable server & API development",
    skills: [
      { name: "Node.js", icon: <FaNodeJs />, level: "Advanced" },
      { name: "Express.js", icon: <FaNodeJs />, level: "Advanced" },
      { name: "RESTful APIs", icon: "🔗", level: "Expert" },
      { name: "Java", icon: <FaJava />, level: "Intermediate" },
      { name: "Python", icon: "🐍", level: "Intermediate" },
    ],
    specialties: [
      "MVC Architecture",
      "Authentication & JWT",
      "API Security",
    ],
  },
  {
    title: "Database",
    color: "from-green-500 to-emerald-400",
    description: "Relational & NoSQL databases",
    skills: [
      { name: "MongoDB", icon: <SiMongodb />, level: "Advanced" },
      { name: "PostgreSQL", icon: <SiPostgresql />, level: "Advanced" },
      { name: "MySQL", icon: <SiMysql />, level: "Intermediate" },
    ],
    specialties: [
      "Data Modeling",
      "Query Optimization",
      "Database Design",
    ],
  },
  {
    title: "Tools",
    color: "from-orange-500 to-yellow-400",
    description: "Development & testing tools",
    skills: [
      { name: "Git", icon: <FaGitAlt />, level: "Expert" },
      { name: "GitHub", icon: <FaGithub />, level: "Expert" },
      { name: "Postman", icon: <SiPostman />, level: "Advanced" },
      { name: "Selenium", icon: <SiSelenium />, level: "Intermediate" },
      { name: "Appium", icon: <SiAppium />, level: "Intermediate" },
      { name: "Eclipse", icon: "🧑‍💻", level: "Intermediate" },
    ],
    specialties: [
      "Python",
      "C++",
      "VS Code",
    ],
  },
];

const extraSkills = [
  "C++",
  "C",
  "Full-Stack Development",
  "API Integration",
  "MVC Architecture",
  "Authentication & Authorization",
  "Data Structures & Algorithms",
  "Problem Solving",
  "Team Collaboration",
  "Clean Code",
  "Agile Methods",
  "Project Management",
];

const getBadge = (level: string) => {
  if (level === "Expert") return "bg-blue-500/20 text-blue-400";
  if (level === "Advanced") return "bg-purple-500/20 text-purple-400";
  return "bg-orange-500/20 text-orange-400";
};

export default function Skills() {
  return (
    <section className="relative z-10 px-6 py-20 max-w-7xl mx-auto">
      
      <Particles />

      {/* HEADER */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold mb-16 text-center">
          My Tech Stack ⚒️
        </h1>
        <p className="text-gray-400 mt-4">
          Full Stack Developer skilled in modern technologies & tools
        </p>
      </div>

      {/* GRID */}
      <div className="grid md:grid-cols-4 gap-8">
        {skillData.map((group, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.07 }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
          >
            <div className={`p-[1px] rounded-2xl bg-gradient-to-r ${group.color}`}>
              
              <div className="p-6 rounded-2xl bg-black/60 backdrop-blur-xl border border-white/10 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] transition">

                <h2 className="text-xl font-semibold mb-1">
                  {group.title}
                </h2>

                <p className="text-gray-400 text-sm mb-4">
                  {group.description}
                </p>

                {/* SKILLS */}
                <div className="space-y-3">
                  {group.skills.map((skill, i) => (
                    <div key={i} className="flex justify-between items-center group">
                      
                      <div className="flex items-center gap-3">
                        <span className="text-xl group-hover:scale-125 transition">
                          {skill.icon}
                        </span>
                        <span>{skill.name}</span>
                      </div>

                      <span className={`text-xs px-2 py-1 rounded ${getBadge(skill.level)}`}>
                        {skill.level}
                      </span>
                    </div>
                  ))}
                </div>

                {/* SPECIALTIES */}
                <div className="mt-6">
                  <p className="text-gray-400 text-sm mb-2">Specialties:</p>
                  <div className="flex flex-wrap gap-2">
                    {group.specialties.map((s, i) => (
                      <span
                        key={i}
                        className="text-xs px-2 py-1 rounded bg-white/10 border border-white/10"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* ADDITIONAL EXPERTISE */}
      <div className="mt-16 p-[1px] rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600">
        <div className="p-6 rounded-2xl bg-black/60 backdrop-blur-xl border border-white/10 text-center">
          
          <h2 className="text-xl font-semibold mb-4">
            ⚡ Additional Expertise
          </h2>

          <div className="flex flex-wrap justify-center gap-3">
            {extraSkills.map((skill, i) => (
              <span
                key={i}
                className="px-3 py-1 text-sm rounded-md bg-white/10 border border-white/10 hover:bg-white/20 transition"
              >
                {skill}
              </span>
            ))}
          </div>

        </div>
      </div>

      {/* 🔥 CERTIFICATIONS */}
<div className="mt-16">
  
  {/* HEADING */}
  <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
    🎓 Certifications
  </h2>

  {/* GRID */}
  <div className="grid md:grid-cols-4 gap-6">

    {/* CERT 1 */}
    <div className="p-[1px] rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-400">
      <div className="h-full p-6 rounded-2xl bg-black/60 backdrop-blur-xl border border-white/10 text-center ">

        <div className="text-4xl mb-3">☁️</div>
        <h3 className="font-semibold text-lg">Cloud Computing</h3>
        <p className="text-sm text-gray-400">NPTEL</p>
        <p className="text-xs text-gray-500 mt-1">Oct 2024</p>

        <a
          href="#"
          target="_blank"
          className="mt-4 inline-block px-4 py-2 rounded-lg bg-blue-500/20 border border-blue-400 text-blue-300 hover:bg-blue-500/30 transition"
        >
          View Certificate →
        </a>

        <div className="mt-3 text-xs text-green-400">✔ Verified</div>

      </div>
    </div>

    {/* CERT 2 */}
    <div className="p-[1px] rounded-2xl bg-gradient-to-r from-green-500 to-emerald-400">
      <div className="h-full p-6 rounded-2xl bg-black/60 backdrop-blur-xl border border-white/10 text-center">

        <div className="text-4xl mb-3">🧠</div>
        <h3 className="font-semibold text-base">Data Structures & Algorithms</h3>
        <p className="text-sm text-gray-400">NPTEL</p>
        <p className="text-xs text-gray-500 mt-1">Sep 2024</p>

        <a
          href="#"
          target="_blank"
          className="mt-4 inline-block px-4 py-2 rounded-lg bg-green-500/20 border border-green-400 text-green-300 hover:bg-green-500/30 transition"
        >
          View Certificate →
        </a>

        <div className="mt-3 text-xs text-green-400">✔ Verified</div>

      </div>
    </div>

    {/* CERT 3 */}
    <div className="p-[1px] rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500">
      <div className="h-full p-6 rounded-2xl bg-black/60 backdrop-blur-xl border border-white/10 text-center">

        <div className="text-4xl mb-3">💻</div>
        <h3 className="font-semibold text-lg">Web Developer Bootcamp</h3>
        <p className="text-sm text-gray-400">Udemy</p>
        <p className="text-xs text-gray-500 mt-1">Jun 2024</p>

        <a
          href="#"
          target="_blank"
          className="mt-4 inline-block px-4 py-2 rounded-lg bg-purple-500/20 border border-purple-400 text-purple-300 hover:bg-purple-500/30 transition"
        >
          View Certificate →
        </a>

        <div className="mt-3 text-xs text-green-400">✔ Verified</div>

      </div>
    </div>

    {/* CERT 4 */}
    <div className="p-[1px] rounded-2xl bg-gradient-to-r from-orange-500 to-yellow-400">
      <div className="h-full p-6 rounded-2xl bg-black/60 backdrop-blur-xl border border-white/10 text-center hover:scale-105 hover:border-white/20 transition">

        <div className="text-4xl mb-3">⚙️</div>
        <h3 className="font-semibold text-lg">Programming in C++</h3>
        <p className="text-sm text-gray-400">Coursera</p>
        <p className="text-xs text-gray-500 mt-1">Mar 2024</p>

        <a
          href="#"
          target="_blank"
          className="mt-4 inline-block px-4 py-2 rounded-lg bg-orange-500/20 border border-orange-400 text-orange-300 hover:bg-orange-500/30 transition"
        >
          View Certificate →
        </a>

        <div className="mt-3 text-xs text-green-400">✔ Verified</div>

      </div>
    </div>

  </div>
</div>

    </section>
  );
}