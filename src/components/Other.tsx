const links = [
  {
    title: "Guestbook",
    description: "Leave your mark and see what others have to say",
    href: "#",
  },
  {
    title: "Achievements",
    description: "Milestones, certifications, and accomplishments",
    href: "#",
  },
  {
    title: "My Links",
    description: "Find me across the web and social platforms",
    href: "#",
  },
];

export default function Other() {
  return (
    <section id="other" className="border-t border-white/10 px-6 py-24 md:px-12 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">More to Explore</h2>
        <p className="mb-12 max-w-2xl text-zinc-400">
          Check out these additional resources and connect with me
        </p>
        <div className="grid gap-6 md:grid-cols-3">
          {links.map((item) => (
            <a
              key={item.title}
              href={item.href}
              className="card-base group p-6 transition-all hover:shadow-[0_0_30px_rgba(168,85,247,0.1)]"
            >
              <h3 className="mb-2 font-semibold transition-colors group-hover:text-purple-400">
                {item.title}
              </h3>
              <p className="text-sm text-zinc-400">{item.description}</p>
              <span className="mt-2 inline-block text-sm text-purple-400 opacity-0 transition-opacity group-hover:opacity-100">
                Explore →
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

