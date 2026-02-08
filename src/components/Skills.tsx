const skillCategories = [
  {
    title: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML/CSS"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Python", "REST APIs", "GraphQL", "PostgreSQL", "MongoDB"],
  },
  {
    title: "DevOps & Tools",
    skills: ["Docker", "Git", "CI/CD", "Vercel", "Linux"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="border-t border-white/10 px-6 py-24 md:px-12 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-16 text-3xl font-bold tracking-tight md:text-4xl">My Skills</h2>
        <div className="grid gap-12 md:grid-cols-3">
          {skillCategories.map((category) => (
            <div key={category.title}>
              <h3 className="mb-4 text-lg font-semibold text-zinc-300">{category.title}</h3>
              <ul className="space-y-2">
                {category.skills.map((skill) => (
                  <li key={skill} className="text-zinc-400">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
