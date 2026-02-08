const name = "Your Name";
const bio = `I'm ${name}, a dedicated Full-Stack Developer specializing in TypeScript and crafting responsive, user-centric interfaces with React and Next.js. I build full-stack websites using modern tools—leveraging type-safe APIs and robust database layers seamlessly. Passionate about continuous learning, I stay at the forefront of emerging technologies to deliver scalable, maintainable solutions that exceed expectations.`;

export default function AboutSection() {
  return (
    <section id="about" className="border-t border-white/10 px-6 py-24 md:px-12 lg:px-24">
      <div className="mx-auto flex max-w-6xl flex-col items-center">
        <h2 className="mb-2 w-full text-sm font-semibold uppercase tracking-[0.2em] text-purple-400">
          About me
        </h2>
        <h3 className="mb-10 w-full text-3xl font-bold tracking-tight md:text-4xl">
          Who I am?
        </h3>
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="text-lg leading-relaxed text-zinc-300">{bio}</p>
          </div>
          <div className="flex justify-center lg:col-span-5">
            <div className="card-base relative aspect-square w-full max-w-sm overflow-hidden rounded-2xl bg-zinc-800">
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-center text-sm font-medium uppercase tracking-wider text-white/30">
                  Your photo here
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
