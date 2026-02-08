"use client";

const highlights = [
  {
    title: "SCIENCE CLUB",
    full: "Active member of the GenAI Science Club at AGH. Currently training computer vision models for",
  },
  {
    title: "UNIVERSITY",
    full: "Pursuing Computer Science & Intelligent Systems. This elite program is recognized as a top major in the country for IT and Artificial Intelligence.",
  },
  {
    title: "COMPETITIONS",
    full: "3rd Place Winner at Cassini Hackathon and Econverse Startup Finalist. Proven ability to translate high-tech engineering into scalable business models under pressure.",
  },
];

interface HighlightCardsProps {
  embedded?: boolean;
}

export default function HighlightCards({ embedded = false }: HighlightCardsProps) {
  if (embedded) {
    return (
      <div className="card-base relative flex min-h-70 flex-col overflow-hidden p-6 md:min-h-80 md:p-8 lg:col-span-8 lg:col-start-5 lg:row-span-1">
        {/* "HOVER TO READ MORE" at top center */}
        <p className="mb-6 text-center text-xs uppercase tracking-[0.2em] text-zinc-400">
          Hover to read more
        </p>
        {/* Stacked tabbed cards - front card full, others offset behind */}
        <div className="relative flex-1">
          {highlights.map((item, index) => (
            <div
              key={item.title}
              className="absolute left-0 right-0 rounded-2xl bg-[#282828] p-5 shadow-lg transition-all duration-200 hover:z-10 hover:shadow-xl md:left-4 md:right-4 md:p-6"
              style={{
                top: `${index * 12}px`,
                zIndex: highlights.length - index,
                marginLeft: index === 0 ? 0 : `${index * 8}px`,
                marginRight: index === 0 ? 0 : `${index * 8}px`,
              }}
            >
              <h3 className="mb-2 text-sm font-bold uppercase tracking-wider text-white">
                {item.title}
              </h3>
              <p className="line-clamp-2 text-sm leading-relaxed text-zinc-400 group-hover:line-clamp-none">
                {item.full}
              </p>
            </div>
          ))}
          {/* Spacer so stacked cards don't collapse */}
          <div className="h-45 md:h-50" />
        </div>
      </div>
    );
  }

  return (
    <section className="px-6 py-24 md:px-12 lg:px-24">
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
        {highlights.map((item) => (
          <div
            key={item.title}
            className="card-base group overflow-hidden p-8 transition-all duration-300 hover:shadow-[0_0_30px_rgba(168,85,247,0.1)]"
          >
            <h3 className="mb-2 text-lg font-semibold uppercase tracking-wider text-white">
              {item.title}
            </h3>
            <p className="text-sm text-zinc-400">{item.full}</p>
            <span className="mt-4 block text-xs text-zinc-500 opacity-0 transition-opacity group-hover:opacity-100">
              Hover to read more
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
