const projects = [
  {
    id: "01",
    title: "Project One",
    description:
      "A full-stack application with modern architecture and real-time features. Built with Next.js, TypeScript, and a robust backend. Features include authentication, dashboard, and scalable APIs.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "tRPC"],
    demoUrl: "#",
    githubUrl: "https://github.com",
  },
  {
    id: "02",
    title: "Project Two",
    description:
      "Cross-platform application with cloud backend and offline support. Integrates third-party APIs, includes advanced filtering and a responsive UI.",
    tags: ["React", "Node.js", "PostgreSQL", "Tailwind CSS"],
    demoUrl: "#",
    githubUrl: "https://github.com",
  },
  {
    id: "03",
    title: "Project Three",
    description:
      "RESTful API with authentication, rate limiting, and comprehensive documentation. Used by multiple clients in production.",
    tags: ["Node.js", "Express", "MongoDB", "TypeScript"],
    demoUrl: "#",
    githubUrl: "https://github.com",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="border-t border-white/10 px-6 py-24 md:px-12 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
          Projects Showcase
        </h2>
        <p className="mb-16 max-w-2xl text-zinc-400">
          A selection of creative and innovative projects, each crafted with
          passion and precision.
        </p>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.id}
              className="card-base group flex flex-col overflow-hidden transition-all hover:shadow-[0_0_30px_rgba(168,85,247,0.1)]"
            >
              <div className="relative aspect-video bg-zinc-800/50">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-4xl font-bold text-white/5">
                    {project.id}
                  </span>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="mb-2 text-xl font-semibold transition-colors group-hover:text-purple-400">
                  {project.title}
                </h3>
                <p className="mb-4 flex-1 text-sm leading-relaxed text-zinc-400">
                  {project.description}
                </p>
                <div className="mb-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-white/5 px-2 py-1 text-xs text-zinc-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-purple-500"
                  >
                    Demo
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-white/20 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-purple-500/50 hover:bg-white/5"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-12 inline-block text-sm text-zinc-400 underline-offset-4 hover:text-white hover:underline"
        >
          See all projects →
        </a>
      </div>
    </section>
  );
}
