import { PageHero, PageShell, SectionIntro } from "../components";

const leaders = [
  {
    name: "Niranjan Ranka",
    role: "Chief Executive Officer",
    text: "Niranjan has done his Engineering in Computer Science from Government Engineering College Nanded and has 16 years of rich experience in project design and planning. He is also Chairman and Chief Executive Officer of Harmony Homes. Apart from overall execution, he looks after technical and engineering aspects of the project.",
  },
  {
    name: "Prabhudas Vyas",
    role: "President, Marketing & Operations",
    text: "Prabhudas has done his MBA in Marketing from Nagpur University and has more than 10 years of experience in real estate development. He is also proprietor of Harmony Sales, giving Harmony AAC an inherent advantage in Central India building material markets.",
  },
];

export default function TeamPage() {
  return (
    <PageShell>
      <PageHero title="Team">
        <p>
          Vedsidha Products is managed by Mr. Prabhudas Vyas and Mr. Niranjan
          Ranka, backed by strong business vintage in real estate, construction
          and building material distribution.
        </p>
      </PageHero>

      <section className="bg-stone-100 py-20 text-[#111]">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <SectionIntro
            eyebrow="Management"
            title="Real estate execution plus building material market depth."
            text="The directors are founder partners of Harmony Homes, a known Nagpur infrastructure and real estate brand. Harmony Sales has experience distributing AAC blocks, thin-bed mortar and plaster solutions to reputed builders."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {leaders.map((leader) => (
              <article key={leader.name} className="border border-black/10 bg-white p-7">
                <div className="grid h-48 place-items-center bg-stone-200">
                  <span className="text-8xl font-black text-black/10">
                    {leader.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")}
                  </span>
                </div>
                <h2 className="mt-7 text-3xl font-black uppercase">
                  {leader.name}
                </h2>
                <p className="mt-2 text-sm font-black uppercase tracking-[0.22em] text-teal-700">
                  {leader.role}
                </p>
                <p className="mt-5 text-lg font-medium leading-8 text-stone-700">
                  {leader.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
