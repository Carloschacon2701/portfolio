"use client";

import { useState } from "react";

const email = "your@email.com";
const phone = "+1 234 567 890";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Replace with your form handling (e.g. Formspree, API route, or mailto)
    setSubmitted(true);
  }

  return (
    <section id="contact" className="border-t border-white/10 px-6 py-24 md:px-12 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-purple-400">
          Contact
        </h2>
        <h3 className="mb-12 text-3xl font-bold tracking-tight md:text-4xl">
          Contact with me
        </h3>
        <p className="mb-12 max-w-2xl text-zinc-400">
          If you have any questions or concerns, please don&apos;t hesitate to
          contact me. I am open to any work opportunities that align with my
          skills and interests.
        </p>

        <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
          <form
            onSubmit={handleSubmit}
            className="space-y-6 lg:col-span-3"
          >
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-zinc-300">
                Your Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-zinc-500 outline-none transition-colors focus:border-purple-500/50"
                placeholder="Your Name"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-zinc-300">
                Your Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-zinc-500 outline-none transition-colors focus:border-purple-500/50"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-medium text-zinc-300">
                Your Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                className="w-full resize-y rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-zinc-500 outline-none transition-colors focus:border-purple-500/50"
                placeholder="Your message..."
              />
            </div>
            <button
              type="submit"
              className="rounded-lg bg-purple-600 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-purple-500"
            >
              {submitted ? "Message sent!" : "Send message"}
            </button>
          </form>

          <div className="lg:col-span-2">
            <div className="card-base space-y-6 p-6">
              <div>
                <p className="text-xs uppercase tracking-wider text-zinc-500">
                  Email
                </p>
                <a
                  href={`mailto:${email}`}
                  className="mt-1 block text-white hover:text-purple-400"
                >
                  {email}
                </a>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-zinc-500">
                  Phone
                </p>
                <a
                  href={`tel:${phone.replace(/\s/g, "")}`}
                  className="mt-1 block text-white hover:text-purple-400"
                >
                  {phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
