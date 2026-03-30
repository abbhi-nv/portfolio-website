"use client";

import { useState } from "react";
import Particles from "@/components/Particles";

// 🔥 ICONS
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const res = await fetch("/api/contact", {
      method: "POST",
      body: JSON.stringify(form),
    });

    if (res.ok) {
      alert("Message sent successfully 🚀");
      setForm({ name: "", email: "", message: "" });
    } else {
      alert("Something went wrong ❌");
    }
  };

  return (
    <section className="relative z-10 px-6 py-20 max-w-7xl mx-auto">

      {/* BACKGROUND */}
      <Particles />

      {/* HEADER */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold mb-16 text-center">
          Contact 📬
        </h1>
        <p className="text-gray-400 mt-4">
          Interested in working together? Feel free to reach out!
        </p>
      </div>

      {/* MAIN GRID */}
      <div className="grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT SIDE */}
        <div className="space-y-6">

          {/* EMAIL BOX */}
          <div className="p-6 rounded-xl bg-black/60 border border-white/10 backdrop-blur-xl">
            📧 abhinav8022@gmail.com
          </div>

          {/* LOCATION */}
          <div className="p-6 rounded-xl bg-black/60 border border-white/10 backdrop-blur-xl">
            📍 Noida, Uttar Pradesh, India
          </div>

          {/* 🔥 SOCIALS */}
          <div className="mt-6">
            <p className="text-gray-400 mb-3">Follow me</p>

            <div className="flex gap-4">

              {/* X */}
              <a
                href="https://x.com/abbhi_nv"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white/10 border border-white/10 hover:bg-blue-500/20 hover:shadow-[0_0_15px_rgba(59,130,246,0.6)] transition"
              >
                <FaXTwitter size={18} />
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/abbhi-nv"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white/10 border border-white/10 hover:bg-gray-500/20 hover:shadow-[0_0_15px_rgba(255,255,255,0.4)] transition"
              >
                <FaGithub size={18} />
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/abbhi-nv/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white/10 border border-white/10 hover:bg-blue-600/20 hover:shadow-[0_0_15px_rgba(37,99,235,0.6)] transition"
              >
                <FaLinkedin size={18} />
              </a>

              {/* Email */}
              <a
                href="mailto:abhinav8022@gmail.com"
                className="p-3 rounded-full bg-white/10 border border-white/10 hover:bg-pink-500/20 hover:shadow-[0_0_15px_rgba(236,72,153,0.6)] transition"
              >
                <FaEnvelope size={18} />
              </a>

            </div>
          </div>

        </div>

        {/* RIGHT SIDE FORM */}
        <form
          onSubmit={handleSubmit}
          className="p-[1px] rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600"
        >
          <div className="p-6 rounded-2xl bg-black/60 backdrop-blur-xl border border-white/10 space-y-4">

            {/* NAME */}
            <input
              type="text"
              placeholder="Your Name"
              required
              className="w-full p-3 rounded-lg bg-white/5 border border-white/10 outline-none focus:border-blue-500"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />

            {/* EMAIL */}
            <input
              type="email"
              placeholder="Your Email"
              required
              className="w-full p-3 rounded-lg bg-white/5 border border-white/10 outline-none focus:border-purple-500"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
            />

            {/* MESSAGE */}
            <textarea
              placeholder="Your Message"
              required
              rows={5}
              className="w-full p-3 rounded-lg bg-white/5 border border-white/10 outline-none focus:border-pink-500"
              value={form.message}
              onChange={(e) =>
                setForm({ ...form, message: e.target.value })
              }
            />

            {/* BUTTON */}
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 hover:scale-105 hover:shadow-[0_0_20px_rgba(99,102,241,0.6)] transition"
            >
              Send Message
            </button>

            <p className="text-center text-sm text-gray-400 mt-2">
              Or email me at abhinav8022@gmail.com
            </p>

          </div>
        </form>

      </div>

    </section>
  );
}