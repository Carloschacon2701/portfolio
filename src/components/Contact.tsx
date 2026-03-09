"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HiRocketLaunch } from "react-icons/hi2";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-content",
        { opacity: 0, y: 50 },
        {
          scrollTrigger: { trigger: ".contact-content", start: "top 90%", toggleActions: "play none none none" },
          opacity: 1,
          y: 0,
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
      className="py-24 px-6 max-w-4xl mx-auto text-center"
      id="contact"
    >
      <div className="contact-content">
        <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-4">
          Get in Touch
        </h2>
        <h3 className="text-4xl md:text-6xl font-black mb-12">
          Let&apos;s build something extraordinary
        </h3>

        <div className="glass p-10 rounded-[2rem] border border-primary/10 relative overflow-hidden">
          {/* Background icon */}
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <HiRocketLaunch className="text-[120px]" />
          </div>

          <div className="relative z-10">
            <p className="text-xl text-slate-400 mb-10">
              Have a vision for a project or looking for a full-stack partner?
              I&apos;m currently open to selective collaborations.
            </p>

            <form
              className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                className="bg-background-dark/50 border border-primary/20 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors text-white"
                placeholder="Your Name"
                type="text"
              />
              <input
                className="bg-background-dark/50 border border-primary/20 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors text-white"
                placeholder="Your Email"
                type="email"
              />
              <textarea
                className="md:col-span-2 bg-background-dark/50 border border-primary/20 rounded-xl px-4 py-3 h-32 focus:outline-none focus:border-primary transition-colors text-white resize-none"
                placeholder="Tell me about your project"
              />
              <button
                className="md:col-span-2 bg-primary py-4 rounded-xl font-bold text-lg hover:scale-[1.02] transition-transform text-black cursor-pointer"
                type="submit"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
