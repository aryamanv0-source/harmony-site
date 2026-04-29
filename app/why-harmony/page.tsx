import { PageHero, PageShell } from "../components";
import { whyHarmony } from "../site-data";

export default function WhyHarmonyPage() {
  return (
    <PageShell>
      <PageHero title="Why Harmony AAC?">
        <p>
          Grade 1 AAC, smaller block sizes, 500 CBM daily capacity, masonry
          support, trained site execution and a sophisticated automated plant.
        </p>
      </PageHero>

      <section className="bg-stone-100 py-20 text-[#111]">
        <div className="mx-auto grid w-full max-w-7xl gap-5 px-5 sm:px-8 md:grid-cols-2">
          {whyHarmony.map((item, index) => (
            <article
              key={item}
              className="border border-black/10 bg-white p-7 transition hover:-translate-y-1 hover:shadow-[10px_10px_0_#111]"
            >
              <p className="text-sm font-black uppercase tracking-[0.24em] text-teal-700">
                Reason 0{index + 1}
              </p>
              <h2 className="mt-5 text-2xl font-black leading-8">{item}</h2>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
