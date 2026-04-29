import Link from "next/link";
import { PageHero, PageShell } from "../components";

export default function CareersPage() {
  return (
    <PageShell>
      <PageHero title="Careers">
        <p>
          Join a Central India AAC manufacturing company building the next
          generation of green construction material.
        </p>
      </PageHero>

      <section className="bg-stone-100 py-20 text-[#111]">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.28em] text-teal-700">
              Work with Harmony AAC
            </p>
            <h2 className="mt-4 text-4xl font-black uppercase leading-none sm:text-6xl">
              Manufacturing, marketing, site support and customer service.
            </h2>
          </div>
          <div className="space-y-5 text-lg font-medium leading-8 text-stone-700">
            <p>
              Harmony AAC values customer obsession, ownership, simplification,
              high standards, trust and result-oriented execution.
            </p>
            <p>
              If you are interested in AAC production, building materials,
              project coordination, masonry training or market development,
              write to the team with your profile.
            </p>
            <Link
              href="/contact"
              className="inline-flex bg-[#111] px-7 py-4 text-sm font-black uppercase tracking-[0.2em] text-white transition hover:bg-teal-700"
            >
              Contact HR
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
