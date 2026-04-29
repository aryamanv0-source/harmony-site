import { PageHero, PageShell, SectionIntro } from "../components";
import { projects } from "../site-data";

export default function ProjectPage() {
  return (
    <PageShell>
      <PageHero title="Project">
        <p>
          Harmony AAC blocks are used across residential, commercial,
          institutional and renovation projects in Nagpur and the wider Central
          India region.
        </p>
      </PageHero>

      <section className="bg-stone-100 py-20 text-[#111]">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <SectionIntro
            eyebrow="Our Project"
            title="Symbiosis Nagpur, Infinity Tower Nagpur and more."
            text="AAC is a lightweight, precast building material widely used as a green and economical substitute for red clay bricks and ordinary fly ash bricks."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <article
                key={project}
                className="group min-h-72 overflow-hidden border border-black/10 bg-white"
              >
                <div className="grid h-44 place-items-center bg-[linear-gradient(135deg,#bfc3bc,#f4f1e8_48%,#7d837d)] transition group-hover:scale-105">
                  <span className="text-7xl font-black text-black/12">
                    0{index + 1}
                  </span>
                </div>
                <div className="p-6">
                  <p className="text-xs font-black uppercase tracking-[0.24em] text-teal-700">
                    Harmony AAC site
                  </p>
                  <h2 className="mt-4 text-2xl font-black">{project}</h2>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
