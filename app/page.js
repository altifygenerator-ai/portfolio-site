"use client";
import { useState } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightboxImg, setLightboxImg] = useState(null);

  return (
    <main className="bg-gradient-to-b from-gray-950 via-gray-900 to-black text-white min-h-screen">

      {/* HEADER */}
      <header className="sticky top-0 backdrop-blur bg-black/40 border-b border-white/10 z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
          <div className="font-semibold tracking-wide text-lg">
            Jacob Howard
          </div>

          <button
            className="sm:hidden text-xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>

          <nav
            className={`${
              menuOpen ? "flex" : "hidden"
            } sm:flex flex-col sm:flex-row gap-6 text-sm`}
          >
            <a href="#projects" className="hover:text-blue-400 transition">Work</a>
            <a href="#services" className="hover:text-blue-400 transition">Services</a>
            <a href="#contact" className="hover:text-blue-400 transition">Contact</a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="relative text-center py-24 px-6 overflow-hidden">

        {/* glow */}
        <div className="absolute w-[500px] h-[500px] bg-blue-600/20 blur-[120px] rounded-full top-[-100px] left-1/2 -translate-x-1/2" />

        <img
          src="/images/headshot.png"
          alt="Your Photo"
          className="w-56 h-53 rounded-full mx-auto border border-white/20 shadow-xl"
        />

        <h1 className="text-4xl sm:text-5xl font-semibold mt-8 leading-tight">
          Websites that actually
          <span className="text-blue-400"> bring you customers</span>
        </h1>

        <p className="mt-6 text-gray-400 max-w-xl mx-auto text-lg">
          I design and build high-converting websites for local businesses that are tired of getting views but no results.
        </p>

        <div className="mt-8 flex justify-center gap-4 flex-wrap">
          <a
            href="#contact"
            className="bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-lg font-medium shadow-lg transition"
          >
            Start a Project
          </a>

          <a
            href="#projects"
            className="border border-white/20 hover:border-white/40 px-6 py-3 rounded-lg transition"
          >
            View Work
          </a>
        </div>
      </section>
      <section className="max-w-3xl mx-auto px-6 py-16 text-center">
  <blockquote className="text-xl italic text-gray-300">
    “I’m honestly obsessed with the website. It’s top tier and exactly what I needed to get things started the right way.”
  </blockquote>

  <p className="mt-4 text-sm text-gray-500">
    — Little Cove Early Learning, Mt. Ida
  </p>
</section>

      {/* PROJECTS */}
      <section id="projects" className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-2xl font-semibold mb-12 text-center">
          Selected Work
        </h2>

        {[
  {
    title: "Little Cove Daycare",
    images: ["/images/daycare1.png", "/images/daycare2.png", "/images/daycare3.png"],
  },
  {
    title: "Auto Academy",
    images: ["/images/auto1.png", "/images/auto2.png", "/images/auto3.png"],
  },
  {
    title: "Inside Out Cleaning",
    images: ["/images/cleaning1.png", "/images/cleaning2.png", "/images/cleaning3.png"],
  },
].map((project, i) => (
  <div key={i} className="group">

    {/* MAIN IMAGE */}
    <div className="overflow-hidden rounded-xl border border-white/10">
      <img
        src={project.images[0]}
        alt={project.title}
        onClick={() => setLightboxImg(project.images[0])}
        className="w-full h-full object-cover cursor-pointer group-hover:scale-105 transition duration-500"
      />
    </div>

    {/* THUMBNAILS */}
    {project.images.length > 1 && (
      <div className="flex gap-2 mt-3">
        {project.images.slice(1).map((img, idx) => (
          <img
            key={idx}
            src={img}
            alt="thumbnail"
            onClick={() => setLightboxImg(img)}
            className="w-20 h-16 object-cover rounded-md cursor-pointer opacity-80 hover:opacity-100 transition"
          />
        ))}
      </div>
    )}

    {/* TEXT */}
    <div className="mt-5 space-y-2">
      <h3 className="text-lg font-medium">{project.title}</h3>

      <p className="text-sm text-gray-400">
        <span className="text-white font-medium">Problem:</span> No website, Facebook engagement only.
      </p>

      <p className="text-sm text-gray-400">
        <span className="text-white font-medium">Solution:</span> Clean, modern website focused on conversions.
      </p>

      <p className="text-sm text-gray-400">
        <span className="text-white font-medium">Result:</span> Increased inquiries and stronger brand trust.
      </p>
    </div>

  </div>
))}
        
      </section>

      {/* SERVICES */}
      <section id="services" className="py-20 border-t border-white/10">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-2xl font-semibold mb-6">What I Do</h2>

          <p className="text-gray-400 mb-8">
            I build fast, modern, conversion-focused websites tailored for real businesses.
          </p>

          <div className="grid sm:grid-cols-2 gap-6 text-left">
            <div className="p-6 border border-white/10 rounded-xl bg-white/5">
              Custom Website Design
            </div>
            <div className="p-6 border border-white/10 rounded-xl bg-white/5">
              Performance Optimization
            </div>
            <div className="p-6 border border-white/10 rounded-xl bg-white/5">
              Mobile-First Development
            </div>
            <div className="p-6 border border-white/10 rounded-xl bg-white/5">
              Ongoing Support
            </div>
          </div>

          <p className="mt-10 text-gray-300">
            Projects typically start at <span className="text-white font-medium">$199</span>
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20 border-t border-white/10">
        <div className="max-w-3xl mx-auto text-center px-6">
          <h2 className="text-2xl font-semibold mb-6">Let’s Talk</h2>

          <p className="text-gray-400 mb-8">
            Reach out directly — no forms, no friction.
          </p>

          <div className="space-y-4 text-lg">
            <p>
              📧 Email:{""}
              <a href="mailto:altifygenerator@gmail.com" className="text-blue-400 hover:underline">
                altifygenerator@gmail.com
              </a>
            </p>

            <p>
              📱 Phone:{" "}
              <a href="tel:8702604880" className="text-blue-400 hover:underline">
                (8702604880)
              </a>
            </p>

            <p>
              👍 Facebook:{" "}
              <a href="https://www.facebook.com/profile.php?id=61580781227329" className="text-blue-400 hover:underline">
                https://www.facebook.com/profile.php?id=61580781227329
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center text-sm text-gray-500 py-10">
        © 2026 Your Name — Built to convert, not just exist.
      </footer>

      {/* LIGHTBOX */}
      {lightboxImg && (
        <div
          onClick={() => setLightboxImg(null)}
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50"
        >
          <img
            src={lightboxImg}
            alt="Expanded"
            className="max-w-[90%] max-h-[80%] rounded-xl"
          />
        </div>
      )}
    </main>
  );
}