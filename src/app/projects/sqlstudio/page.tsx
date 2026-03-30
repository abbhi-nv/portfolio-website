"use client";

import Image from "next/image";
import Link from "next/link";
import Particles from "@/components/Particles";

export default function SQLStudioPage() {
  return (
    <section className="relative px-6 py-20 max-w-7xl mx-auto">

      <Particles />

      {/* HERO */}
      <div className="grid md:grid-cols-2 gap-10 items-center mb-16">

        {/* LEFT */}
        <div>
          <h1 className="text-5xl font-bold mb-4 text-blue-400">
            💻 SQL Studio
          </h1>

          <p className="text-xl text-gray-300 mb-4">
            Interactive SQL Learning Platform
          </p>

          <p className="text-gray-400 mb-6">
            Learn SQL skills using an interactive and AI-powered learning
            environment.
          </p>

          <div className="flex gap-4">
            <a
              href="https://sqlstudio.vercel.app"
              target="_blank"
              className="px-6 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600"
            >
              Live Demo
            </a>

            <a
              href="https://github.com/yourusername/sqlstudio"
              target="_blank"
              className="px-6 py-2 rounded-lg border border-white/20"
            >
              GitHub
            </a>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative w-full h-72 md:h-96 rounded-xl overflow-hidden shadow-[0_0_40px_rgba(59,130,246,0.3)]">
          <Image
            src="/images/projects/sqlstudio.png"
            alt="SQL Studio"
            fill
            className="object-cover"
          />
        </div>
      </div>

      {/* OVERVIEW + FEATURES */}
      <div className="grid md:grid-cols-2 gap-10 mb-16">

        <div>
          <h2 className="text-2xl font-semibold mb-4">Overview</h2>
          <p className="text-gray-400">
            <span className="text-blue-400 font-semibold">SQL Studio</span> is an
            interactive learning platform that makes mastering SQL easy through
            real-time query execution, AI-powered hints, and Monaco editor.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">Key Features</h2>

          <ul className="space-y-3 text-gray-400">
            <li>✔ Real-time SQL query execution</li>
            <li>✔ AI-powered hints and tips</li>
            <li>✔ Monaco code editor integration</li>
            <li>✔ Track progress with exercises</li>
            <li>✔ PostgreSQL & MongoDB support</li>
          </ul>
        </div>
      </div>

      {/* TECH STACK */}
      <div className="mb-16">
        <h2 className="text-2xl font-semibold mb-6">Tech Stack</h2>

        <div className="flex flex-wrap gap-4 items-center">
          <div className="px-6 py-3 rounded-lg bg-white/5 border border-white/10">
            React
          </div>

          <span className="text-gray-500">→</span>

          <div className="px-6 py-3 rounded-lg bg-white/5 border border-white/10">
            Node.js + Express
          </div>

          <span className="text-gray-500">→</span>

          <div className="px-6 py-3 rounded-lg bg-white/5 border border-white/10">
            MongoDB
          </div>
        </div>
      </div>

      {/* SCREENSHOTS */}
<div className="mb-16">
  <h2 className="text-2xl font-semibold mb-6">
    Screenshots & Demo
  </h2>

  <div className="grid md:grid-cols-3 gap-6">

    <div className="relative h-40 md:h-48 rounded-xl overflow-hidden">
      <Image
        src="/images/projects/sqlstudio.png"
        fill
        className="object-cover hover:scale-105 transition duration-500"
        alt=""
      />
    </div>

    <div className="relative h-40 md:h-48 rounded-xl overflow-hidden">
      <Image
        src="/images/projects/sqlstudio.png"
        fill
        className="object-cover hover:scale-105 transition duration-500"
        alt=""
      />
    </div>

    <div className="relative h-40 md:h-48 rounded-xl overflow-hidden">
      <Image
        src="/images/projects/sqlstudio.png"
        fill
        className="object-cover hover:scale-105 transition duration-500"
        alt=""
      />
    </div>

  </div>
</div>


{/* CHALLENGE & SOLUTION */}
<div className="mb-16 grid md:grid-cols-2 gap-6">

  {/* Challenge */}
  <div className="p-6 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xl">
    <h3 className="text-xl font-semibold mb-2 text-blue-400">
      Challenge
    </h3>
    <p className="text-gray-400">
      Efficiently guiding learners through complex SQL concepts and maintaining real-time execution performance.
    </p>
  </div>

  {/* Solution */}
  <div className="p-6 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xl">
    <h3 className="text-xl font-semibold mb-2 text-purple-400">
      Solution
    </h3>
    <p className="text-gray-400">
      Built scalable backend APIs with PostgreSQL and integrated AI-powered assistance to simplify learning.
    </p>
  </div>

</div>

      {/* BACK BUTTON */}
      <div className="text-center">
        <Link
          href="/projects"
          className="px-6 py-2 rounded-lg border border-white/20 hover:border-white"
        >
          ← Back to Projects
        </Link>
      </div>

    </section>
  );
}