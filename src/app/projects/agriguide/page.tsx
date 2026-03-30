"use client";

import Image from "next/image";
import Link from "next/link";
import Particles from "@/components/Particles";

export default function AgriGuidePage() {
  return (
    <section className="relative px-6 py-20 max-w-7xl mx-auto">

      <Particles />

      {/* HERO */}
      <div className="grid md:grid-cols-2 gap-10 items-center mb-16">

        {/* LEFT */}
        <div>
          <h1 className="text-5xl font-bold mb-4 text-green-400">
            🌱 AgriGuide
          </h1>

          <p className="text-xl text-gray-300 mb-4">
            Smart Agriculture Guidance System
          </p>

          <p className="text-gray-400 mb-6">
            Helping farmers with real-time insights using weather, soil,
            and market APIs.
          </p>

          <div className="flex gap-4">
            <a
              href="https://agriguide.vercel.app"
              target="_blank"
              className="px-6 py-2 rounded-lg bg-gradient-to-r from-green-500 to-emerald-600"
            >
              Live Demo
            </a>

            <a
              href="https://github.com/yourusername/agriguide"
              target="_blank"
              className="px-6 py-2 rounded-lg border border-white/20"
            >
              GitHub
            </a>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative w-full h-72 md:h-96 rounded-xl overflow-hidden">
          <Image
            src="/images/projects/agriguide.png"
            alt="AgriGuide"
            fill
            className="object-cover"
          />
        </div>
      </div>

      {/* OVERVIEW */}
      <div className="mb-16">
        <h2 className="text-2xl font-semibold mb-4">Overview</h2>
        <p className="text-gray-400 max-w-3xl">
          AgriGuide is a cross-platform agriculture advisory system that provides
          real-time recommendations using weather, soil, and market data APIs.
          It helps farmers make better decisions and improve productivity.
        </p>
      </div>

      {/* TECH STACK */}
      <div className="mb-16">
        <h2 className="text-2xl font-semibold mb-6">Tech Stack</h2>

        <div className="grid md:grid-cols-4 gap-6">

          <div className="p-6 rounded-xl bg-white/5 border border-white/10 text-center">
            <p className="text-blue-400 font-semibold">Frontend</p>
            <p className="text-gray-400 mt-2">React.js</p>
          </div>

          <div className="p-6 rounded-xl bg-white/5 border border-white/10 text-center">
            <p className="text-purple-400 font-semibold">Backend</p>
            <p className="text-gray-400 mt-2">Node.js, Express</p>
          </div>

          <div className="p-6 rounded-xl bg-white/5 border border-white/10 text-center">
            <p className="text-green-400 font-semibold">Database</p>
            <p className="text-gray-400 mt-2">MongoDB</p>
          </div>

          <div className="p-6 rounded-xl bg-white/5 border border-white/10 text-center">
            <p className="text-yellow-400 font-semibold">APIs</p>
            <p className="text-gray-400 mt-2">Weather, Soil API</p>
          </div>

        </div>
      </div>

      {/* FEATURES */}
      <div className="mb-16">
        <h2 className="text-2xl font-semibold mb-6">Key Features</h2>

        <div className="grid md:grid-cols-2 gap-6 text-gray-400">
          <ul className="space-y-2">
            <li>✔ Real-time crop recommendations</li>
            <li>✔ Weather + soil API integration</li>
          </ul>

          <ul className="space-y-2">
            <li>✔ Multilingual support</li>
            <li>✔ Secure authentication</li>
          </ul>
        </div>
      </div>

      {/* HOW IT WORKS */}
      <div className="mb-16">
        <h2 className="text-2xl font-semibold mb-6">How It Works</h2>

        <div className="grid md:grid-cols-4 gap-4 text-center text-gray-400">
          <div className="p-4 rounded-lg bg-white/5 border border-white/10">
            User Input
          </div>
          <div className="p-4 rounded-lg bg-white/5 border border-white/10">
            API Calls
          </div>
          <div className="p-4 rounded-lg bg-white/5 border border-white/10">
            Backend Processing
          </div>
          <div className="p-4 rounded-lg bg-white/5 border border-white/10">
            Database
          </div>
        </div>
      </div>

      {/* SCREENSHOTS */}
      <div className="mb-16">
        <h2 className="text-2xl font-semibold mb-6">Screenshots</h2>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="relative h-40 rounded-lg overflow-hidden">
            <Image src="/images/projects/agriguide.png" fill className="object-cover" alt="" />
          </div>
          <div className="relative h-40 rounded-lg overflow-hidden">
            <Image src="/images/projects/agriguide.png" fill className="object-cover" alt="" />
          </div>
          <div className="relative h-40 rounded-lg overflow-hidden">
            <Image src="/images/projects/agriguide.png" fill className="object-cover" alt="" />
          </div>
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