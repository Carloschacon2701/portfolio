"use client";

import { useState, useEffect } from "react";
import {
  FaGithub,
  FaLinkedinIn,
  FaFacebookF,
  FaTwitter,
  FaEnvelope,
} from "react-icons/fa";
import { HiOutlineChatAlt2 } from "react-icons/hi";
import { FiDownload } from "react-icons/fi";
import TextType from "./TextType";

const name = "Daniel Chacón";
const rotatingTitles = [
  "Developer.",
  "Engineer.",
  "Architect.",
];
const resumeUrl = "#"; // Replace with your resume URL

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % rotatingTitles.length);
    }, 2500);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col items-center px-6 pt-28 pb-20 md:px-12 lg:px-24"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-12 lg:flex-row lg:items-stretch lg:gap-20">
        {/* Left: Code section */}
        <div className="w-full max-w-2xl shrink-0">
          <div className="code-window code-window-grid">
            {/* macOS-style traffic light buttons */}
            <div className="flex items-center gap-2 border-b border-white/5 px-5 py-3.5">
              <span className="h-3.5 w-3.5 rounded-full bg-[#ff5f57]" aria-hidden />
              <span className="h-3.5 w-3.5 rounded-full bg-[#febc2e]" aria-hidden />
              <span className="h-3.5 w-3.5 rounded-full bg-[#28c840]" aria-hidden />
            </div>
            <pre className="overflow-auto p-6 font-mono text-base leading-relaxed text-zinc-300" style={{ fontFamily: "var(--font-geist-mono), ui-monospace, monospace" }}>
              <code className="block text-left">
                <span className="code-kw">const</span>
                <span className="code-punctuation"> </span>
                <span className="code-id">coder</span>
                <span className="code-punctuation"> = </span>
                <span className="code-punctuation">{"{"}</span>
                {"\n  "}
                <span className="code-id">name</span>
                <span className="code-punctuation">: </span>
                <span className="code-str">&apos;{name}&apos;</span>
                <span className="code-punctuation">,</span>
                {"\n  "}
                <span className="code-id">skills</span>
                <span className="code-punctuation">: [</span>
                {"\n    "}
                <span className="code-str">&apos;React&apos;</span>
                <span className="code-punctuation">,</span>
                {"\n    "}
                <span className="code-str">&apos;NextJS&apos;</span>
                <span className="code-punctuation">,</span>
                {"\n    "}
                <span className="code-str">&apos;Redux&apos;</span>
                <span className="code-punctuation">,</span>
                {"\n    "}
                <span className="code-str">&apos;React Query&apos;</span>
                <span className="code-punctuation">,</span>
                {"\n    "}
                <span className="code-str">&apos;Prisma&apos;</span>
                <span className="code-punctuation">,</span>
                {"\n    "}
                <span className="code-str">&apos;Tailwind CSS&apos;</span>
                <span className="code-punctuation">,</span>
                {"\n    "}
                <span className="code-str">&apos;Firebase&apos;</span>
                <span className="code-punctuation">,</span>
                {"\n    "}
                <span className="code-str">&apos;AI Automation&apos;</span>
                {"\n  "}
                <span className="code-punctuation">],</span>
                {"\n  "}
                <span className="code-id">hardWorker</span>
                <span className="code-punctuation">: </span>
                <span className="code-bool">true</span>
                <span className="code-punctuation">,</span>
                {"\n  "}
                <span className="code-id">quickLearner</span>
                <span className="code-punctuation">: </span>
                <span className="code-bool">true</span>
                <span className="code-punctuation">,</span>
                {"\n  "}
                <span className="code-id">problemSolver</span>
                <span className="code-punctuation">: </span>
                <span className="code-bool">true</span>
                <span className="code-punctuation">,</span>
                {"\n  "}
                <span className="code-id">hireable</span>
                <span className="code-punctuation">: </span>
                <span className="code-kw">function</span>
                <span className="code-punctuation">() </span>
                <span className="code-punctuation">{"{"}</span>
                {"\n    "}
                <span className="code-kw">return</span>
                <span className="code-punctuation"> (</span>
                {"\n      "}
                <span className="code-kw">this</span>
                <span className="code-punctuation">.</span>
                <span className="code-id">hardWorker</span>
                <span className="code-punctuation"> {"&&"}</span>
                {"\n      "}
                <span className="code-kw">this</span>
                <span className="code-punctuation">.</span>
                <span className="code-id">problemSolver</span>
                <span className="code-punctuation"> {"&&"}</span>
                {"\n      "}
                <span className="code-kw">this</span>
                <span className="code-punctuation">.</span>
                <span className="code-id">skills</span>
                <span className="code-punctuation">.</span>
                <span className="code-id">length</span>
                <span className="code-punctuation"> </span>
                <span className="code-punctuation">{">="}</span>
                <span className="code-punctuation"> </span>
                <span className="code-num">5</span>
                {"\n    "}
                <span className="code-punctuation">);</span>
                {"\n  "}
                <span className="code-punctuation">{"}"}</span>
                {"\n"}
                <span className="code-punctuation">{"};"}</span>
              </code>
            </pre>
          </div>
        </div>

        {/* Vertical divider
        <div className="hidden shrink-0 lg:block" aria-hidden>
          <div className="h-full min-h-70 w-px bg-linear-to-b from-transparent via-white/20 to-transparent" />
        </div> */}

        {/* Right: Name / hero text section */}
        <div className="flex flex-1 flex-col items-center text-center lg:items-start lg:text-left">
          <h1 className="mb-6 text-2xl font-bold leading-tight tracking-tight md:text-4xl lg:text-5xl">
            Hello,<br />
            This is <span className="name-glow">{name}</span>,<br />
            I&apos;m a Professional Full Stack{" "}
            <span className="inline-block min-w-[2ch] gradient-text">
              <TextType text={rotatingTitles[index]} />
            </span>
          </h1>
          <div className="flex flex-col items-center gap-6 lg:items-start">
            {/* Social media icons */}
            <div className="flex items-center gap-5 text-[#ec4899]">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-pink-400"
                aria-label="GitHub"
              >
                <FaGithub className="h-6 w-6" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-pink-400"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn className="h-6 w-6" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-pink-400"
                aria-label="Facebook"
              >
                <FaFacebookF className="h-6 w-6" />
              </a>
              <a
                href="mailto:"
                className="transition-colors hover:text-pink-400"
                aria-label="Email"
              >
                <FaEnvelope className="h-6 w-6" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-pink-400"
                aria-label="Twitter"
              >
                <FaTwitter className="h-6 w-6" />
              </a>
            </div>
            {/* CTA buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-blue-500/60 px-6 py-3 text-sm font-medium uppercase tracking-wider text-white transition-colors hover:border-blue-400/80 hover:bg-white/5"
              >
                Contact Me
                <HiOutlineChatAlt2 className="h-4 w-4" />
              </a>
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#ec4899]/60 px-6 py-3 text-sm font-medium uppercase tracking-wider text-white transition-colors hover:border-[#ec4899]/80 hover:bg-white/5"
              >
                Get Resume
                <FiDownload className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>


      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-zinc-500">
        <span className="text-xs">Scroll to explore</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-bounce"
        >
          <path d="M12 5v14" />
          <path d="m19 12-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
