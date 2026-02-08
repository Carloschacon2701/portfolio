import SkillsMarquee from "@/components/SkillsMarquee";


export default function Skills() {
  return (
    <section id="skills" className="border-t border-white/10 px-6 py-24 md:px-12 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-12 text-3xl font-bold tracking-tight md:text-4xl">My Skills</h2>

        {/* Marquee with icon cards */}
        <SkillsMarquee />


      </div>
    </section>
  );
}
