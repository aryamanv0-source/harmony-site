import { BlockMark, PageHero, PageShell, SectionIntro } from "../components";
import { benefits, productFeatures } from "../site-data";

export default function ProductPage() {
  return (
    <PageShell>
      <PageHero title="Product">
        <p>
          Harmony AAC blocks are lightweight, precast building material used as
          a green and economical substitute for red clay bricks and ordinary fly
          ash bricks.
        </p>
      </PageHero>

      <section className="bg-stone-100 py-20 text-[#111]">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-5 text-lg font-medium leading-8 text-stone-700">
            <SectionIntro
              eyebrow="AAC Blocks introduction"
              title="Structure, insulation and fire resistance in one material."
            />
            <p>
              Autoclaved Aerated Concrete is popularly known as lightweight
              concrete, produced in a wide range of sizes and strengths.
            </p>
            <p>
              AAC blocks are made from fine fly ash with lime, gypsum, cement,
              binding agents, water and aluminum powder.
            </p>
            <p>
              These blocks are produced in a state-of-the-art fully automated
              plant with computer-controlled cutting machines and are cured by
              steam in autoclaves.
            </p>
            <p>
              Invented in the mid-1920s, AAC provides structure, insulation,
              fire resistance and mold resistance. AAC products can be routed,
              sanded or cut to size on site.
            </p>
          </div>
          <BlockMark />
        </div>
      </section>

      <section className="bg-[#050505] py-20">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <p className="text-center text-sm font-black uppercase tracking-[0.28em] text-amber-200">
            Product Features
          </p>
          <h2 className="mx-auto mt-4 max-w-4xl text-center text-4xl font-black uppercase leading-none sm:text-6xl">
            Every block does more than sit in a wall.
          </h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {productFeatures.map((feature, index) => (
              <article key={feature.title} className="border border-white/10 bg-white/8 p-6">
                <p className="text-sm font-black uppercase tracking-[0.24em] text-teal-200">
                  Feature 0{index + 1}
                </p>
                <h3 className="mt-4 text-2xl font-black uppercase text-white">
                  {feature.title}
                </h3>
                <p className="mt-4 text-lg font-medium leading-8 text-stone-300">
                  {feature.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-stone-100 py-20 text-[#111]">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <SectionIntro
            eyebrow="Benefits"
            title="Lower dead load, faster work, smarter lifecycle cost."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {benefits.map((item) => (
              <article
                key={item.title}
                className="border border-black/10 bg-white p-6 transition hover:-translate-y-1 hover:shadow-[10px_10px_0_#111]"
              >
                <h3 className="text-2xl font-black">{item.title}</h3>
                <p className="mt-4 text-lg font-medium leading-8 text-stone-700">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
