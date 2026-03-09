"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import {
  FaJs,
  FaPython,
  FaReact,
  FaDatabase,
  FaAws,
  FaDocker,
} from "react-icons/fa";
import { HiArrowDown } from "react-icons/hi2";

const skills = [
  { name: "JavaScript", icon: FaJs },
  { name: "Python", icon: FaPython },
  { name: "React", icon: FaReact },
  { name: "SQL", icon: FaDatabase },
  { name: "AWS", icon: FaAws },
  { name: "Docker", icon: FaDocker },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-badge", {
        opacity: 0,
        y: 20,
        duration: 0.6,
        delay: 0.3,
      });
      gsap.from(".hero-title", {
        opacity: 0,
        y: 40,
        duration: 0.8,
        delay: 0.5,
      });
      gsap.from(".hero-desc", {
        opacity: 0,
        y: 30,
        duration: 0.7,
        delay: 0.7,
      });
      gsap.from(".hero-buttons", {
        opacity: 0,
        y: 30,
        duration: 0.7,
        delay: 0.9,
      });
      gsap.from(".skill-item", {
        opacity: 0,
        y: 30,
        duration: 0.5,
        stagger: 0.1,
        delay: 1.1,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen flex flex-col justify-center items-center pt-20 px-6 hero-gradient"
    >
      <div className="text-center max-w-4xl">
        {/* Status badge */}
        <div className="hero-badge inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
          </span>
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            Available for new projects
          </span>
        </div>

        {/* Headline */}
        <h1 className="hero-title text-5xl md:text-8xl font-black mb-8 leading-[1.1] tracking-tight">
          Hi, I&apos;m Alex, a <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-400">
            Full-Stack Engineer
          </span>
        </h1>

        {/* Description */}
        <p className="hero-desc text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed">
          I build scalable systems and high-performance web applications with
          modern technologies. Specializing in cloud architecture and reactive
          interfaces.
        </p>

        {/* CTA Buttons */}
        <div className="hero-buttons flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#work"
            className="bg-primary hover:scale-105 transition-transform px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 text-black"
          >
            View Work <HiArrowDown className="text-xl" />
          </a>
          <button className="glass hover:bg-white/5 transition-colors px-8 py-4 rounded-xl font-bold text-lg border border-primary/20 cursor-pointer">
            Download CV
          </button>
        </div>
      </div>

      {/* Skills grid */}
      <div className="mt-24 grid grid-cols-3 md:grid-cols-6 gap-8">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="skill-item flex flex-col items-center gap-3 group cursor-default"
          >
            <div className="relative w-16 h-16 flex items-center justify-center rounded-2xl bg-white/5 border border-white/10 group-hover:border-primary/50 transition-all duration-300 shadow-xl">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-cyan-400/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
              <skill.icon className="text-3xl relative z-10 text-slate-300 group-hover:text-primary drop-shadow-[0_0_8px_rgba(57,255,20,0.5)] transition-all" />
            </div>
            <span className="text-[10px] uppercase tracking-widest font-bold group-hover:text-primary transition-colors">
              {skill.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
