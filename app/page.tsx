import Link from "next/link";
import { BlockMark, Footer, SiteHeader } from "./components";
import { productFeatures, projects, videoSrc, whyHarmony } from "./site-data";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050505] text-stone-50">
      <section className="relative min-h-screen">
        <video
          className="absolute inset-0 h-full w-full object-cover opacity-60"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Harmony AAC manufacturing and product video"
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(244,196,48,0.34),transparent_30%),radial-gradient(circle_at_78%_28%,rgba(14,165,146,0.28),transparent_32%),linear-gradient(120deg,rgba(5,5,5,0.9),rgba(5,5,5,0.24)_45%,rgba(5,5,5,0.84))]" />

        <div className="relative z-10">
          <SiteHeader />
        </div>

        <div className="relative z-10 mx-auto grid min-h-[calc(100vh-80px)] w-full max-w-7xl items-center gap-10 px-5 pb-16 pt-10 sm:px-8 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="max-w-4xl">
            <p className="mb-5 inline-flex border border-teal-300/40 bg-teal-300/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.28em] text-teal-100 backdrop-blur">
              Foundation to build next generation
            </p>
            <h1 className="max-w-5xl text-6xl font-black uppercase leading-[0.84] tracking-normal text-white sm:text-8xl lg:text-[9.5rem]">
              Harmony AAC
            </h1>
            <p className="mt-7 max-w-3xl text-xl font-medium leading-8 text-stone-100 sm:text-2xl">
              Grade 1 autoclaved aerated concrete blocks from a fully automated,
              state-of-the-art Central India manufacturing unit, made for
              lighter walls, faster construction, and greener buildings.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/product"
                className="inline-flex h-14 items-center justify-center bg-amber-300 px-7 text-sm font-black uppercase tracking-[0.22em] text-black transition hover:bg-white"
              >
                Explore Blocks
              </Link>
              <Link
                href="/enquiry"
                className="inline-flex h-14 items-center justify-center border border-white/35 bg-white/10 px-7 text-sm font-black uppercase tracking-[0.22em] text-white backdrop-blur transition hover:border-white hover:bg-white hover:text-black"
              >
                Send Enquiry
              </Link>
            </div>
          </div>

          <div className="relative min-h-[420px] border border-white/20 bg-black/35 p-4 shadow-[0_30px_100px_rgba(0,0,0,0.45)] backdrop-blur-md">
            <div className="absolute -left-4 top-8 h-24 w-24 border-l-4 border-t-4 border-amber-300" />
            <div className="absolute -bottom-4 -right-4 h-24 w-24 border-b-4 border-r-4 border-teal-300" />
            <video
              className="h-full min-h-[392px] w-full object-cover"
              controls
              playsInline
              preload="metadata"
              aria-label="Harmony AAC video with playback controls"
            >
              <source src={videoSrc} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>

      <section className="bg-stone-100 py-20 text-[#111]">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="text-center">
            <p className="text-sm font-black uppercase tracking-[0.28em] text-teal-700">
              Product Features
            </p>
            <h2 className="mt-4 text-4xl font-black uppercase sm:text-6xl">
              Built like a block. Moves like a system.
            </h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {productFeatures.slice(0, 4).map((feature, index) => (
              <article
                key={feature.title}
                className="grid gap-5 border border-black/10 bg-white p-5 transition hover:-translate-y-1 hover:shadow-[10px_10px_0_#111] sm:grid-cols-[180px_1fr]"
              >
                <div className="grid min-h-36 place-items-center bg-stone-200">
                  <span className="text-5xl font-black text-black/15">
                    0{index + 1}
                  </span>
                </div>
                <div>
                  <h3 className="text-2xl font-black">{feature.title}</h3>
                  <p className="mt-3 text-lg font-medium leading-8 text-stone-700">
                    {feature.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/product"
              className="inline-flex border border-black px-7 py-4 text-sm font-black uppercase tracking-[0.2em] transition hover:bg-black hover:text-white"
            >
              View more
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#050505] py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.28em] text-amber-200">
              Why Harmony AAC?
            </p>
            <h2 className="mt-4 text-4xl font-black uppercase leading-none sm:text-6xl">
              Grade 1 confidence, daily supply rhythm.
            </h2>
            <Link
              href="/why-harmony"
              className="mt-8 inline-flex bg-white px-7 py-4 text-sm font-black uppercase tracking-[0.2em] text-black transition hover:bg-amber-300"
            >
              View more
            </Link>
          </div>
          <div className="grid gap-3">
            {whyHarmony.map((item) => (
              <p
                key={item}
                className="border-l-4 border-amber-300 bg-white/8 p-5 text-lg font-semibold leading-8 text-stone-200"
              >
                {item}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-stone-100 py-20 text-[#111]">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.28em] text-teal-700">
              Our Project
            </p>
            <h2 className="mt-4 text-4xl font-black uppercase leading-none sm:text-6xl">
              AAC at work across real sites.
            </h2>
            <p className="mt-5 text-lg font-medium leading-8 text-stone-700">
              From Symbiosis Nagpur to Infinity Tower Nagpur, Harmony AAC blocks
              are used across residential, commercial and institutional
              construction.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {projects.map((project, index) => (
              <article key={project} className="border border-black/10 bg-white p-6">
                <p className="text-sm font-black uppercase tracking-[0.24em] text-stone-500">
                  Project 0{index + 1}
                </p>
                <h3 className="mt-5 text-2xl font-black">{project}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-teal-700 py-20">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <h2 className="text-4xl font-black uppercase leading-none sm:text-6xl">
              Want the brochure, quote, or site support?
            </h2>
            <p className="mt-5 text-xl font-medium leading-9 text-teal-50">
              Talk to Harmony AAC for masonry guidance, project supply, product
              details, and after-sales support.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex bg-amber-300 px-7 py-4 text-sm font-black uppercase tracking-[0.2em] text-black transition hover:bg-white"
            >
              Contact us
            </Link>
          </div>
          <BlockMark />
        </div>
      </section>

      <Footer />
    </main>
  );
}
