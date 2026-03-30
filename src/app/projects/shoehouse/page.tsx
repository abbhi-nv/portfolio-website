"use client";

import Image from "next/image";
import Link from "next/link";
import Particles from "@/components/Particles";

export default function ShoeHousePage() {
  return (
    <section className="relative px-6 py-20 max-w-7xl mx-auto">

      <Particles />

      {/* HERO */}
      <div className="grid md:grid-cols-2 gap-10 items-center mb-16">

        {/* LEFT */}
        <div>
          <h1 className="text-5xl font-bold mb-4 text-purple-400">
            👟 Shoe House
          </h1>

          <p className="text-xl text-gray-300 mb-4">
            Modern eCommerce Platform
          </p>

          <p className="text-gray-400 mb-6">
            An interactive shopping experience to buy high-end sneakers with
            modern UI and seamless performance.
          </p>

          <div className="flex gap-4">
            <a
              href="https://shoehouse.vercel.app"
              target="_blank"
              className="px-6 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600"
            >
              Live Demo
            </a>

            <a
              href="https://github.com/yourusername/shoe-house"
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
            src="/images/projects/shoehouse.png"
            alt="Shoe House"
            fill
            className="object-cover"
          />
        </div>
      </div>

      {/* OVERVIEW */}
      <div className="mb-16">
        <h2 className="text-2xl font-semibold mb-4">Overview</h2>
        <p className="text-gray-400 max-w-3xl">
          Shoe House is an eCommerce platform focused on high-end sneakers.
          It offers a seamless UI, secure authentication, wishlist features,
          and smooth payment integration.
        </p>
      </div>

      {/* TECH STACK */}
      <div className="mb-16">
        <h2 className="text-2xl font-semibold mb-6">Tech Stack</h2>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="p-6 rounded-xl bg-white/5 border border-white/10 text-center">
            <p className="text-blue-400 font-semibold">Frontend</p>
            <p className="text-gray-400 mt-2">React</p>
          </div>

          <div className="p-6 rounded-xl bg-white/5 border border-white/10 text-center">
            <p className="text-purple-400 font-semibold">Framework</p>
            <p className="text-gray-400 mt-2">Next.js</p>
          </div>

          <div className="p-6 rounded-xl bg-white/5 border border-white/10 text-center">
            <p className="text-green-400 font-semibold">Database</p>
            <p className="text-gray-400 mt-2">MongoDB</p>
          </div>

        </div>
      </div>

      {/* FEATURES */}
      <div className="mb-16">
        <h2 className="text-2xl font-semibold mb-6">Key Features</h2>

        <div className="grid md:grid-cols-2 gap-6 text-gray-400">
          <ul className="space-y-2">
            <li>✔ Secure user authentication</li>
            <li>✔ Stripe payment gateway</li>
            <li>✔ Admin dashboard</li>
          </ul>

          <ul className="space-y-2">
            <li>✔ Wishlist functionality</li>
            <li>✔ Responsive design</li>
          </ul>
        </div>
      </div>

      {/* SCREENSHOTS */}
      <div className="mb-16">
        <h2 className="text-2xl font-semibold mb-6">
          Screenshots & Demo
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="relative h-40 rounded-lg overflow-hidden">
            <Image
              src="/images/projects/shoehouse.png"
              fill
              className="object-cover"
              alt=""
            />
          </div>

          <div className="relative h-40 rounded-lg overflow-hidden">
            <Image
              src="/images/projects/shoehouse.png"
              fill
              className="object-cover"
              alt=""
            />
          </div>

          <div className="relative h-40 rounded-lg overflow-hidden">
            <Image
              src="/images/projects/shoehouse.png"
              fill
              className="object-cover"
              alt=""
            />
          </div>

        </div>
      </div>

      {/* CHALLENGE & SOLUTION */}
      <div className="mb-16 grid md:grid-cols-2 gap-6">

        <div className="p-6 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xl">
          <h3 className="text-xl font-semibold mb-2 text-blue-400">Challenge</h3>
          <p className="text-gray-400">
            Creating a smooth checkout experience with secure payments.
          </p>
        </div>

        <div className="p-6 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xl">
          <h3 className="text-xl font-semibold mb-2 text-purple-400">Solution</h3>
          <p className="text-gray-400">
            Used Stripe API for fast, secure, and reliable payment handling.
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