const techStack = [
  { name: "Docker", color: "text-blue-400" },
  { name: "Git", color: "text-orange-500" },
  { name: "Next.js", color: "text-white" },
  { name: "React", color: "text-cyan-400" },
  { name: "TS", color: "text-blue-500" },
];

interface CraftProps {
  embedded?: boolean;
}

export default function Craft({ embedded = false }: CraftProps) {
  const cardContent = (
    <div
      className={
        embedded
          ? "card-base p-6 lg:col-span-4 lg:row-span-1 lg:row-start-2"
          : "mx-auto max-w-6xl"
      }
    >
      <h2
        className={
          embedded
            ? "mb-2 text-xl font-bold text-white"
            : "mb-4 text-3xl font-bold tracking-tight text-white md:text-4xl"
        }
      >
        Craft
      </h2>
      <div
        className={`mb-4 h-0.5 bg-purple-500 ${embedded ? "w-12" : "w-16"}`}
      />
      <p className="mb-4 text-sm text-zinc-300 md:mb-6 md:text-base">
        Building scalable apps, websites,{" "}
        <strong className="text-white">and automations.</strong>
      </p>
      <p className="mb-4 text-sm text-zinc-300 md:mb-6 md:text-base">
        I understand what advantages modern tech can provide, helping me advise
        on the solutions a business actually needs.
      </p>
      <div
        className={`flex flex-wrap items-center gap-x-4 gap-y-3 ${embedded ? "mb-6" : "mb-0 gap-3"}`}
      >
        {techStack.map((tech) => (
          <div key={tech.name} className="flex flex-col items-center gap-1">
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-xs font-bold ${tech.color}`}
            >
              {tech.name === "Next.js" ? "N" : tech.name.slice(0, 2).toUpperCase()}
            </span>
            <span className="text-xs uppercase tracking-wider text-zinc-400">
              {tech.name}
            </span>
          </div>
        ))}
      </div>
      {embedded ? (
        <>
          <p className="mb-3 text-sm text-zinc-300">
            Active Hackathon competitor & Science Club member. Feel free to
            invite me to collaborate.
          </p>
          <div className="flex items-center gap-2 text-sm text-zinc-400">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-green-500" />
            <span>Open to collaboration & freelance</span>
          </div>
        </>
      ) : (
        <p className="mt-12 text-zinc-500">
          I will find & deliver the best tech solution for your business.
        </p>
      )}
    </div>
  );

  if (embedded) {
    return cardContent;
  }

  return (
    <section
      id="about"
      className="border-t border-white/10 px-6 py-24 md:px-12 lg:px-24"
    >
      {cardContent}
    </section>
  );
}
