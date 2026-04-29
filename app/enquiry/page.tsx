import { PageHero, PageShell } from "../components";
import { contact } from "../site-data";

export default function EnquiryPage() {
  return (
    <PageShell>
      <PageHero title="Enquiry">
        <p>
          Send your requirement for AAC blocks, site support, brochure details
          or project supply. The Harmony AAC team will help you plan the next
          build.
        </p>
      </PageHero>

      <section className="bg-stone-100 py-20 text-[#111]">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.28em] text-teal-700">
              Quick enquiry
            </p>
            <h2 className="mt-4 text-4xl font-black uppercase leading-none sm:text-6xl">
              Tell us what you are building.
            </h2>
            <p className="mt-5 text-lg font-medium leading-8 text-stone-700">
              This form opens your email app with the key details. You can also
              call the numbers below for faster coordination.
            </p>
          </div>
          <form
            action={`mailto:${contact.email}`}
            method="post"
            encType="text/plain"
            className="grid gap-4 border border-black/10 bg-white p-6"
          >
            {["Name", "Phone", "Email", "Project location"].map((label) => (
              <label key={label} className="grid gap-2 text-sm font-black uppercase tracking-[0.18em] text-stone-600">
                {label}
                <input
                  name={label}
                  className="h-13 border border-black/20 px-4 text-base font-semibold normal-case tracking-normal outline-none focus:border-teal-700"
                />
              </label>
            ))}
            <label className="grid gap-2 text-sm font-black uppercase tracking-[0.18em] text-stone-600">
              Requirement
              <textarea
                name="Requirement"
                rows={6}
                className="border border-black/20 px-4 py-3 text-base font-semibold normal-case tracking-normal outline-none focus:border-teal-700"
              />
            </label>
            <button className="h-14 bg-[#111] text-sm font-black uppercase tracking-[0.22em] text-white transition hover:bg-teal-700">
              Send enquiry
            </button>
          </form>
        </div>
      </section>
    </PageShell>
  );
}
