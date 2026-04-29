import { BlockMark, PageHero, PageShell, SectionIntro } from "../components";
import { strengths } from "../site-data";

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero title="About us">
        <p>
          Harmony AAC is a fully automated state-of-the-art manufacturing unit,
          a first of its kind in Central India, committed to international
          quality products and value-for-money after-sales service.
        </p>
      </PageHero>

      <section className="bg-stone-100 py-20 text-[#111]">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_0.9fr]">
          <div className="space-y-6 text-lg font-medium leading-8 text-stone-700">
            <SectionIntro
              eyebrow="Autoclaved Aerated Concrete"
              title="Central India's AAC manufacturing force."
            />
            <p>
              Commercial production started in March 2014. Harmony AAC is known
              for making Grade 1 AAC blocks and smaller-size AAC blocks for
              faster, cleaner, and more economical masonry.
            </p>
            <p>
              The company has over 200 customers using AAC blocks at different
              locations including Nagpur, the rest of Vidarbha, Bhopal,
              Jabalpur, Aurangabad and Chhindwara.
            </p>
            <p>
              Harmony AAC works with Best Available Systems and Technology,
              targeting zero tolerance toward production quality and minimal
              production wastage through mechanization and reduced human
              interface.
            </p>
          </div>
          <BlockMark />
        </div>
      </section>

      <section className="bg-[#050505] py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-5 px-5 sm:px-8 lg:grid-cols-3">
          {[
            [
              "Vision",
              "Become the best trusted organization known for next generation products and better services while preserving the harmony of nature.",
            ],
            [
              "Mission",
              "Be India's most customer-centric company for high quality, cost-effectiveness, eco-friendly materials and long-lasting relationships.",
            ],
            [
              "Values",
              "Customer obsession, invention, simplicity, ownership, high standards, trust, and result-oriented execution.",
            ],
          ].map(([title, text]) => (
            <article key={title} className="border border-white/10 bg-white/8 p-7">
              <h2 className="text-3xl font-black uppercase text-amber-200">
                {title}
              </h2>
              <p className="mt-5 text-lg font-semibold leading-8 text-stone-300">
                {text}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-stone-100 py-20 text-[#111]">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <SectionIntro
            eyebrow="Strengths"
            title="Green building material, automated production, first mover advantage."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {strengths.map((item) => (
              <p key={item} className="border border-black/10 bg-white p-5 text-lg font-semibold leading-8">
                {item}
              </p>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
