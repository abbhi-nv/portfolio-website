"use client";

import Image from "next/image";
import Particles from "@/components/Particles";

export default function Home() {
  return (
    <section className="relative z-10 min-h-screen px-6 py-10 overflow-hidden">

      {/* Particles */}
      <Particles />

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center min-h-screen">

        {/* LEFT */}
        <div className="space-y-6">

          <p className="text-gray-400">Welcome to my portfolio!</p>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Hello, I’m{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
              Abhinav
            </span>
          </h1>

          <h2 className="text-2xl md:text-3xl text-gray-300">
            a Full Stack Developer 🚀
          </h2>

          <p className="text-gray-400 max-w-lg">
            I build scalable web apps, APIs, and modern user interfaces.
          </p>

          {/* BUTTONS */}
          <div className="flex gap-4 mt-4">
            <a
              href="/projects"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 hover:scale-105 transition"
            >
              View Projects
            </a>

            <a
              href="/contact"
              className="px-6 py-3 rounded-xl border border-white/20 hover:border-white"
            >
              Get In Touch →
            </a>
          </div>

          {/* SCROLL */}
          <div className="mt-10 text-gray-400 flex items-center gap-2">
            <div className="w-8 h-12 border border-white/20 rounded-full flex justify-center items-start p-1">
              <div className="w-1 h-3 bg-white rounded-full animate-bounce"></div>
            </div>
            Scroll down
          </div>

        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center relative">

          {/* GLOW BORDER */}
          <div className="p-[2px] rounded-[40px] bg-gradient-to-r from-blue-500 to-purple-600 shadow-[0_0_40px_rgba(59,130,246,0.5)]">

            <div className="relative w-72 h-96 rounded-[40px] overflow-hidden bg-black">
              <Image
                src="/images/profile/profile.png"
                alt="Profile"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover"
              />
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}