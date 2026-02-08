const experiences = [
  {
    period: "Nov 2024 - Apr 2025",
    role: "Frontend Developer Intern",
    company: "Company Name Ltd.",
  },
  {
    period: "Oct 2023 - Mar 2024",
    role: "Frontend Developer (Remote)",
    company: "Another Company GmbH",
  },
  {
    period: "Jan 2023 - Present",
    role: "Self Employed",
    company: "Code and build something every day.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="border-t border-white/10 px-6 py-24 md:px-12 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-12 text-3xl font-bold tracking-tight md:text-4xl">
          Experiences
        </h2>
        <div className="space-y-6">
          {experiences.map((exp, i) => (
            <div
              key={i}
              className="card-base flex flex-col gap-2 p-6 transition-all hover:shadow-[0_0_30px_rgba(168,85,247,0.08)] md:flex-row md:items-center md:justify-between md:gap-8"
            >
              <div>
                <p className="text-sm text-zinc-500">{exp.period}</p>
                <h3 className="mt-1 text-xl font-semibold text-white">
                  {exp.role}
                </h3>
                <p className="mt-0.5 text-zinc-400">{exp.company}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
