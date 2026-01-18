"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Github,
  Linkedin,
  Mail,
  FileText,
  Code2,
  ExternalLink,
  Menu,
  X,
  Terminal,
} from "lucide-react";

const CV_URL =
  "https://drive.google.com/file/d/1WC0knFDnX163pi549S3VUy1LHdZyMgHS/view?usp=sharing";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const skills = [
  {
    name: "HTML",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  {
    name: "CSS",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },
  {
    name: "JavaScript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  {
    name: "React",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  {
    name: "Tailwind",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
  },
  {
    name: "Node.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  },
  {
    name: "Dart",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg",
  },
  {
    name: "Git",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  },
  {
    name: "MongoDB",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  },
  {
    name: "PHP",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
  },
  {
    name: "MySQL",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  },
  {
    name: "Python",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  },
  {
    name: "Figma",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
  },
];

const projects = [
  {
    title: "Platform Karang Taruna",
    description:
      "Platform for managing youth organization activities and finances which uses 2 roles",
    tags: ["Web App"],
    image: "/platform-karang-taruna.png",
    link: "https://github.com/Ehaqq/Platform-Pengelolaan-Karangtaruna.git",
  },
  {
    title: "Detection Yoga Pose",
    description: "Mobile app for detection yoga pose.",
    tags: ["Mobile App"],
    image: "/yoga-pose.png",
    link: "https://github.com/Ehaqq/Platform-Pengelolaan-Karangtaruna.git",
  },
  {
    title: "SKSD",
    description: "SKSD is web app where to manage village letter certificate",
    tags: ["Web App", "Featured"],
    image: "/sksd.png",
    link: "https://github.com/MAGANG-SKSD/SKSD2.git",
  },
];

export default function App() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [menuOpen, setMenuOpen] = useState(false);

  const filteredProjects = projects.filter(
    (p) =>
      activeFilter === "all" ||
      p.tags.some((t) => t.toLowerCase().includes(activeFilter)),
  );

  return (
    <div className="bg-[#020202] text-zinc-300 min-h-screen selection:bg-emerald-500/30">
      {/* Dynamic Header */}
      <nav className="fixed w-full z-50 border-b border-zinc-800 bg-[#020202]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-default">
            <div className="w-8 h-8 bg-emerald-500 rounded flex items-center justify-center group-hover:rotate-12 transition-transform">
              <Terminal size={18} className="text-black" />
            </div>
            <span className="font-bold tracking-tight text-white uppercase">
              Adam Ezra Haqqani
            </span>
          </div>

          <div className="hidden md:flex gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-4 py-2 text-sm hover:text-emerald-400 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-32 pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-12 items-center gap-12">
          <div className="md:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Available for Hire
            </div>
            <h1 className="text-6xl md:text-8xl font-bold text-white tracking-tighter">
              Adam Ezra <br />
              <span className="text-emerald-500">Haqqani</span>
            </h1>
            <p className="text-xl text-zinc-500 max-w-lg leading-relaxed">
              Fresh Graduate Fullstack Developer. I build high-performance web &
              mobile applications with a focus on scalable code.
            </p>
            <div className="flex gap-4 pt-4">
              <a
                href="#contact"
                className="px-6 py-3 bg-white text-black font-bold rounded hover:bg-emerald-500 hover:text-white transition-all"
              >
                Let's Talk
              </a>
              <a
                href={CV_URL}
                target="_blank"
                className="px-6 py-3 border border-zinc-700 font-bold rounded hover:border-white transition-all"
              >
                View Resume
              </a>
            </div>
          </div>
          <div className="md:col-span-5 flex justify-center md:justify-end">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
              <div className="relative w-64 h-80 md:w-80 md:h-[450px] rounded-2xl bg-zinc-900 border border-zinc-800 overflow-hidden">
                <Image
                  src="/foto-full-body-jas.jpg"
                  alt="Adam Ezra Haqqani"
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Grid */}
      <section
        id="skills"
        className="py-20 border-y border-zinc-900 bg-zinc-900/20"
      >
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs font-mono text-emerald-500 mb-4 tracking-widest uppercase text-center md:text-left">
            Tech & Languages I use
          </p>
          <div className="flex flex-wrap justify-center md:justify-start gap-10 opacity-60">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="flex items-center gap-2 hover:opacity-100 transition-opacity"
              >
                <img src={skill.icon} alt={skill.name} className="w-6 h-6" />
                <span className="text-sm font-medium uppercase tracking-tighter">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="text-4xl font-bold text-white tracking-tight mb-4">
              Feature Project
            </h2>
            <div className="flex gap-2">
              {["all", "web app", "mobile app", "featured"].map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-4 py-1 text-xs rounded border transition-all ${activeFilter === f ? "bg-emerald-500 border-emerald-500 text-black font-bold" : "border-zinc-800 hover:border-zinc-500"}`}
                >
                  {f.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-zinc-800 border border-zinc-800 overflow-hidden rounded-xl">
          {filteredProjects.map((project) => (
            <div
              key={project.title}
              className="bg-[#020202] group p-8 flex flex-col justify-between hover:bg-zinc-900/50 transition-colors"
            >
              <div>
                <div className="mb-6 h-40 relative rounded-lg overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-500">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] text-emerald-500 font-mono border border-emerald-500/30 px-2 py-0.5 rounded uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {project.title}
                </h3>
                <p className="text-zinc-500 text-sm leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>
              <a
                href={project.link}
                target="_blank"
                className="flex items-center gap-2 text-white text-xs font-bold group-hover:text-emerald-400 transition-colors"
              >
                GITHUB REPOSITORY <ExternalLink size={14} />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* About & Stats */}
      <section id="about" className="py-24 bg-emerald-500 text-black">
        <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-12 items-center">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">
            Information Technology Graduate who loves building polished digital
            experiences.
          </h2>
          <div className="space-y-12 mx-auto">
            <div className="flex items-baseline gap-4">
              <span className="text-7xl font-black">03</span>
              <span className="text-xl font-bold uppercase tracking-widest">
                Projects <br />
                Completed
              </span>
            </div>
            <div className="flex items-baseline gap-4">
              <span className="text-7xl font-black">13</span>
              <span className="text-xl font-bold uppercase tracking-widest">
                Technologies <br />
                Mastered
              </span>
            </div>
          </div>
          <p className="text-1xl md:text-1xl font-black">
            Motivated to apply my technical knowledge in real-world IT
            environments and eager to contribute to both infrastructure and
            webbased projects.
          </p>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer
        id="contact"
        className="py-24 max-w-7xl mx-auto px-6 border-t border-zinc-900 text-center"
      >
        <h3 className="text-5xl font-bold text-white mb-8 tracking-tighter">
          Ready to work together?
        </h3>
        <div className="flex flex-wrap justify-center gap-6 mb-16">
          <a
            href="mailto:a.adamezra@gmail.com"
            className="group flex items-center gap-3 text-2xl font-medium hover:text-emerald-400 transition-colors"
          >
            <Mail /> a.adamezra@gmail.com
          </a>
        </div>
        <div className="flex justify-center gap-8 text-zinc-500 mb-12">
          <a
            href="https://github.com/Ehaqq"
            className="hover:text-white transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/adam-ezra-haqqani-968759249/"
            className="hover:text-white transition-colors"
          >
            LinkedIn
          </a>
        </div>
        <p className="text-zinc-600 text-xs font-mono uppercase tracking-[0.3em]">
          © 2026 Crafted by Adam Ezra Haqqani
        </p>
      </footer>
    </div>
  );
}
