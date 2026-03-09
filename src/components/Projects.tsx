"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { HiEye } from "react-icons/hi2";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "Nebula Analytics Engine",
    description:
      "Real-time data visualization platform processing over 1M events per second with sub-100ms latency.",
    tags: ["React", "Node.js", "AWS"],
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAeSSgt-wE9e72g0TMi9Eyf9Kr11t1JSiKT7B1sr_0cVTMv3vcInmW1gI2HnI2X-JWA7sb90BxbdnjlY-jzitk_eDOBGXfsmRPH-TG5an89CxtWuAeRz5vSOdsixU04cLSxmKNNhQNWZYVCS0qS1UEdwlm_H7TYeCS6oCE0T2QmQhjwdkbKwHOpORaXNj3BMWWkMH4r7e1LAG2WbvEz1rbrak6BeTg_0p_QMdIriLz3VXVAXSPBavuqq6r5vAu7KwSjPB0t9bGFPF2x",
    imageAlt: "Modern analytics dashboard with dark theme and purple highlights",
    cta: "Live Demo",
  },
  {
    title: "AutoOps Infrastructure",
    description:
      "Self-healing multi-cloud deployment pipeline reducing manual interventions by 85%.",
    tags: ["Python", "Docker", "Terraform"],
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAHcr93dIJMbvxCKiBVmiBQpQhHZzEeNvgBtOBKInCAjy1p8BmBBztHv_ZEgm2VjGBn0UUpCKUtZF7e9XTQiWdooWzk4JUYl7UTkodQP5yCGL2b1Tw7XT6O018OMLILlk6CyJMRYicip9BvnCg_x6JiAiQI-ZSwUJjUByENATW4wH_MyNbiAbsCWhmHfbiIgreVBYhTjnKRmMqtQn1KOwMUrmtJnTHxYHMcuYS2AhcajAOGUbRLOgaP40xQF6yDCUBtX20wzIwBec_O",
    imageAlt: "Abstract server rack nodes with glowing purple lights",
    cta: "Case Study",
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".project-header",
        { opacity: 0, y: 40 },
        {
          scrollTrigger: {
            trigger: ".project-header",
            start: "top 90%",
            toggleActions: "play none none none",
          },
          opacity: 1,
          y: 0,
          duration: 0.8,
          immediateRender: false,
        }
      );
      gsap.fromTo(
        ".project-card",
        { opacity: 0, y: 50 },
        {
          scrollTrigger: {
            trigger: ".project-card",
            start: "top 95%",
            toggleActions: "play none none none",
          },
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.2,
          immediateRender: false,
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 px-6 max-w-7xl mx-auto"
      id="work"
    >
      {/* Header */}
      <div className="project-header flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div className="max-w-xl">
          <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-4">
            Portfolio
          </h2>
          <h3 className="text-4xl md:text-5xl font-black">
            Featured Projects
          </h3>
        </div>
        <p className="text-slate-400 max-w-sm">
          A selection of my recent work in fintech, SaaS, and infrastructure
          automation.
        </p>
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <div
            key={project.title}
            className="project-card group relative overflow-hidden rounded-3xl glass border border-primary/10 hover:border-primary/40 transition-all duration-500"
          >
            {/* Image */}
            <div className="aspect-video w-full overflow-hidden relative">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            {/* Content */}
            <div className="p-8">
              <div className="flex gap-2 mb-4">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-bold px-2 py-1 rounded bg-primary/20 text-primary uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h4 className="text-2xl font-bold mb-3">{project.title}</h4>
              <p className="text-slate-400 mb-6 line-clamp-2">
                {project.description}
              </p>
              <div className="flex gap-4">
                <button className="bg-primary px-6 py-2 rounded-xl text-sm font-bold flex items-center gap-2 text-black cursor-pointer">
                  <HiEye className="text-sm" /> {project.cta}
                </button>
                <button className="px-6 py-2 rounded-xl text-sm font-bold border border-primary/20 hover:bg-primary/10 transition-colors cursor-pointer">
                  View Code
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
