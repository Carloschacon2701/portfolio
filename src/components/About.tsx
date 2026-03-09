"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { FaCheckCircle } from "react-icons/fa";
import { FiShare2, FiUser, FiMail } from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

const strengths = [
  "System Design",
  "API Development",
  "Cloud Migration",
  "UI Engineering",
];

const socials = [
  { icon: FiShare2, href: "#" },
  { icon: FiUser, href: "#" },
  { icon: FiMail, href: "#" },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-image",
        { opacity: 0, x: -60 },
        {
          scrollTrigger: { trigger: ".about-image", start: "top 90%", toggleActions: "play none none none" },
          opacity: 1,
          x: 0,
          duration: 0.8,
          immediateRender: false,
        }
      );
      gsap.fromTo(
        ".about-text",
        { opacity: 0, x: 60 },
        {
          scrollTrigger: { trigger: ".about-text", start: "top 90%", toggleActions: "play none none none" },
          opacity: 1,
          x: 0,
          duration: 0.8,
          immediateRender: false,
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 relative bg-[#04081c]"
      id="about"
    >
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        {/* Portrait */}
        <div className="about-image relative">
          <div className="aspect-square rounded-3xl overflow-hidden border-4 border-primary/20 relative">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZFGFM534WEvy9UHfLzFcJBntLNJZO0OuNqxWoNUW-jRyjBJAdQjcrstyLnBML43z2i05BxbEcC3VCm05YTKzleOHfcqPhTjsQKijF6jScjZGVyaaGUnSn9pfKJJjCU6jTw8XvwLy5YxAXeW0VYUKB1CtR4YYds8P0-JXLAgfBTMwJWZQdfUofUH1IhrT4bpQWOrfNAqa8bl8qURkHqSfF28VO02hXWdXQ55iN4RpkIJNFVtsGQSDhEiR1p2W-Nkpa7YmZ_-bt9usz"
              alt="Professional portrait of Alex"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          {/* Experience badge */}
          <div className="absolute -bottom-6 -right-6 glass p-6 rounded-2xl border border-primary/30 max-w-[200px]">
            <p className="text-xs font-bold text-primary uppercase mb-1">
              Experience
            </p>
            <p className="text-2xl font-black">8+ Years</p>
            <p className="text-[10px] text-slate-400">Engineering Excellence</p>
          </div>
        </div>

        {/* Text */}
        <div className="about-text">
          <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-4">
            About Me
          </h2>
          <h3 className="text-4xl font-black mb-6">
            Bridging Vision and Implementation
          </h3>
          <p className="text-slate-400 text-lg mb-8 leading-relaxed">
            I&apos;m Alex, a passionate Full-Stack Engineer based in San Francisco.
            My journey started with a fascination for how bits transform into
            business value. Over the past decade, I&apos;ve helped startups scale
            from zero to millions of users.
          </p>

          {/* Strengths */}
          <div className="grid grid-cols-2 gap-6 mb-10">
            {strengths.map((item) => (
              <div key={item} className="flex items-center gap-3">
                <FaCheckCircle className="text-primary text-lg flex-shrink-0" />
                <span className="font-bold">{item}</span>
              </div>
            ))}
          </div>

          {/* Social links */}
          <div className="flex gap-4">
            {socials.map((s, i) => (
              <a
                key={i}
                href={s.href}
                className="w-12 h-12 rounded-full glass border border-primary/20 flex items-center justify-center hover:bg-primary hover:text-black transition-all"
              >
                <s.icon className="text-xl" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
