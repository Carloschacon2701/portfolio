"use client";

import Image from "next/image";
import { HiOutlineDesktopComputer } from "react-icons/hi";


const experiences = [
  {
    period: "(Nov 2024 - Apr 2025)",
    role: "Frontend Developer Intern",
    company: "Alphabase Private Ltd.",
  },
  {
    period: "(Oct 2023 - Mar 2024)",
    role: "Frontend Developer (Remote)",
    company: "Juhuu Gmbh",
  },
  {
    period: "(Jan 2023 - Present)",
    role: "Self Employed",
    company: "Code and build something every day.",
  },
];

function ExperienceIllustration() {
  return (
    <div className="relative flex items-center justify-center">
      <Image
        src='/image.svg'
        width={500}
        height={500}
        alt="Experience Illustration"
      />

    </div>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-white/10 px-6 py-24 md:px-12 lg:px-24"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-12 text-3xl font-bold tracking-tight md:text-4xl">
          Experiences
        </h2>

        <div className="flex flex-col items-center gap-12 lg:flex-row lg:items-stretch lg:gap-16">
          {/* Left: Isometric illustration */}
          <div className="flex w-full shrink-0 items-center justify-center lg:w-2/5">
            <ExperienceIllustration />
          </div>

          {/* Right: Experience cards */}
          <div className="flex flex-1 flex-col gap-4">
            {experiences.map((exp, i) => (
              <div
                key={i}
                className="group relative flex items-start gap-4 rounded-xl border border-purple-500/20 bg-[#1e1b4b]/60 p-5 shadow-[0_0_30px_rgba(139,92,246,0.1)] backdrop-blur-sm transition-all hover:border-purple-500/40 hover:shadow-[0_0_40px_rgba(139,92,246,0.15)]"
              >
                {/* Icon */}
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-purple-500/20 text-purple-400">
                  <HiOutlineDesktopComputer className="h-6 w-6" />
                </div>

                <div className="flex flex-1 flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                  <div>
                    <h3 className="text-base font-bold uppercase tracking-wide text-white">
                      {exp.role}
                    </h3>
                    <p className="mt-0.5 text-sm text-zinc-300">{exp.company}</p>
                  </div>
                  <span className="shrink-0 text-sm font-medium text-[#2dd4bf]">
                    {exp.period}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
