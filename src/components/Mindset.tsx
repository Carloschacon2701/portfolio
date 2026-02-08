interface MindsetProps {
  embedded?: boolean;
}

export default function Mindset({ embedded = false }: MindsetProps) {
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
        Mindset
      </h2>
      <div
        className={`mb-4 h-0.5 bg-purple-500 ${embedded ? "w-12" : "w-16"}`}
      />
      <p className="mb-6 text-sm text-zinc-300 md:mb-6 md:text-base">
        Building more than software. My passions provide the{" "}
        <strong className="text-white">discipline</strong> and{" "}
        <strong className="text-white">focus</strong> I need to grow.
      </p>
      {embedded ? (
        <>
          {/* Image area with CALISTHENICS overlay label at bottom - matches reference */}
          <div className="relative mb-4 aspect-4/5 overflow-hidden rounded-2xl bg-zinc-800 shadow-lg md:aspect-video">
            <div className="absolute inset-0 flex items-center justify-center bg-linear-to-br from-zinc-700 to-zinc-800">
              <span className="text-6xl opacity-50">💪</span>
            </div>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-xl bg-[#1e1b4b] px-4 py-2 shadow-lg">
              <span className="text-xs font-semibold uppercase tracking-wider text-white">
                CALISTHENICS
              </span>
            </div>
          </div>
          <p className="text-sm text-zinc-300">
            Mastering body and mind is my path to excellence.
          </p>
        </>
      ) : (
        <>
          <div className="mb-8 flex flex-wrap gap-4">
            {["Running", "Calisthenics", "Snowboarding"].map((name) => (
              <div
                key={name}
                className="card-base flex items-center gap-3 px-6 py-4 transition-all hover:shadow-[0_0_30px_rgba(168,85,247,0.1)]"
              >
                <span className="font-medium text-white">{name}</span>
              </div>
            ))}
          </div>
          <p className="text-zinc-400">
            Mastering body and mind is my path to{" "}
            <strong className="text-white">excellence</strong>.
          </p>
        </>
      )}
    </div>
  );

  if (embedded) {
    return cardContent;
  }

  return (
    <section className="border-t border-white/10 px-6 py-24 md:px-12 lg:px-24">
      {cardContent}
    </section>
  );
}
