import { PageHero, PageShell } from "../components";
import { contact } from "../site-data";

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero title="Contact us">
        <p>
          Reach Harmony AAC for product details, project supply, masonry
          guidance, brochure requests and after-sales support.
        </p>
      </PageHero>

      <section className="bg-stone-100 py-20 text-[#111]">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.28em] text-teal-700">
              Nagpur office
            </p>
            <h2 className="mt-4 text-4xl font-black uppercase leading-none sm:text-6xl">
              501, Serenity, Dharampeth.
            </h2>
          </div>
          <div className="grid gap-4 text-lg font-bold">
            <p className="border-l-8 border-amber-300 bg-white p-5">
              {contact.address}
            </p>
            <a className="bg-[#111] p-5 text-white transition hover:bg-teal-700" href="tel:+919371103334">
              +91 93711 03334
            </a>
            <a className="bg-[#111] p-5 text-white transition hover:bg-teal-700" href="tel:+918806690011">
              +91 88066 90011
            </a>
            <a
              className="bg-[#111] p-5 text-white transition hover:bg-teal-700"
              href={`mailto:${contact.email}`}
            >
              {contact.email}
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
