"use client";

import { useState, useEffect } from "react";

const name = "Your Name";
const rotatingTitles = [
  "Full-Stack Web Developer.",
  "Engineer.",
  "Architect.",
  "Innovator.",
  "Designer.",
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
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-12 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
        {/* Left: Headline + CTA */}
        <div className="flex flex-1 flex-col items-center text-center lg:items-start lg:text-left">
          <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
            Hello,<br />
            This is {name},<br />
            I&apos;m a Professional{" "}
            <span className="inline-block min-w-[2ch] gradient-text">
              {rotatingTitles[index]}
            </span>
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a
              href="#contact"
              className="rounded-lg bg-purple-600 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-purple-500"
            >
              Contact Me
            </a>
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-white/20 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-purple-500/50 hover:bg-white/5"
            >
              Get Resume
            </a>
          </div>
        </div>

        {/* Right: Code block - editor window style */}
        <div className="w-full max-w-md shrink-0">
          <div className="code-window code-window-grid">
            {/* macOS-style traffic light buttons */}
            <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" aria-hidden />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" aria-hidden />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" aria-hidden />
            </div>
            <pre className="overflow-auto p-5 font-mono text-sm leading-relaxed text-zinc-300" style={{ fontFamily: "var(--font-geist-mono), ui-monospace, monospace" }}>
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
                <span className="code-str">&apos;React&apos;</span>
                <span className="code-punctuation">, </span>
                <span className="code-str">&apos;NextJS&apos;</span>
                <span className="code-punctuation">, </span>
                <span className="code-str">&apos;Redux&apos;</span>
                <span className="code-punctuation">, </span>
                <span className="code-str">&apos;React Query&apos;</span>
                <span className="code-punctuation">, </span>
                {"\n    "}
                <span className="code-str">&apos;Prisma&apos;</span>
                <span className="code-punctuation">, </span>
                <span className="code-str">&apos;Tailwind CSS&apos;</span>
                <span className="code-punctuation">, </span>
                <span className="code-str">&apos;Firebase&apos;</span>
                <span className="code-punctuation">, </span>
                <span className="code-str">&apos;AI Automation&apos;</span>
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
