import Link from "next/link";
import { contact, navLinks, videoSrc } from "./site-data";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050505]/88 backdrop-blur-xl">
      <nav className="mx-auto flex w-full max-w-7xl items-center justify-between gap-5 px-5 py-4 sm:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center border border-amber-300/70 bg-amber-300 text-lg font-black text-black shadow-[0_0_30px_rgba(244,196,48,0.3)]">
            H
          </span>
          <span>
            <span className="block text-sm font-black uppercase tracking-[0.32em] text-amber-200">
              Harmony
            </span>
            <span className="block text-xs uppercase tracking-[0.24em] text-stone-300">
              AAC Blocks
            </span>
          </span>
        </Link>
        <div className="hidden items-center gap-5 text-xs font-black uppercase tracking-[0.18em] text-stone-300 lg:flex">
          {navLinks.map(([label, href]) => (
            <Link key={href} className="transition hover:text-amber-200" href={href}>
              {label}
            </Link>
          ))}
        </div>
        <Link
          href="/enquiry"
          className="hidden border border-teal-300/45 bg-teal-300/10 px-4 py-3 text-xs font-black uppercase tracking-[0.2em] text-teal-100 transition hover:bg-teal-300 hover:text-black sm:inline-flex"
        >
          Enquiry
        </Link>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#070707] text-stone-100">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.1fr_1fr_0.9fr]">
        <div>
          <h2 className="text-2xl font-black uppercase">Contact us</h2>
          <div className="mt-5 space-y-4 text-base font-semibold leading-7 text-stone-300">
            <p>{contact.address}</p>
            <a className="block hover:text-amber-200" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
            <a className="block hover:text-amber-200" href="tel:+919371103334">
              {contact.phones.join(", ")}
            </a>
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-black uppercase">Useful Links</h2>
          <div className="mt-5 flex flex-wrap gap-x-4 gap-y-3 text-sm font-black uppercase tracking-[0.16em] text-stone-300">
            {navLinks.map(([label, href]) => (
              <Link key={href} href={href} className="hover:text-amber-200">
                {label}
              </Link>
            ))}
            <Link href="/why-harmony" className="hover:text-amber-200">
              Why Harmony AAC
            </Link>
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-black uppercase">Keep in Touch</h2>
          <p className="mt-5 text-base font-semibold leading-7 text-stone-300">
            Foundation to build next generation. Grade 1 AAC blocks, smaller
            sizes, faster masonry, and green building performance.
          </p>
          <p className="mt-8 text-xs font-black uppercase tracking-[0.24em] text-stone-500">
            © 2026 Harmonyaac. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-[#050505] text-stone-50">
      <SiteHeader />
      {children}
      <Footer />
    </main>
  );
}

export function PageHero({
  title,
  eyebrow = "Autoclaved Aerated Concrete",
  children,
}: {
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#070707]">
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-28"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      >
        <source src={videoSrc} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(244,196,48,0.3),transparent_34%),radial-gradient(circle_at_82%_18%,rgba(20,184,166,0.24),transparent_30%),linear-gradient(115deg,rgba(5,5,5,0.94),rgba(5,5,5,0.58))]" />
      <div className="relative mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <p className="mb-5 inline-flex border border-amber-300/45 bg-amber-300/10 px-4 py-2 text-xs font-black uppercase tracking-[0.28em] text-amber-100">
          {eyebrow}
        </p>
        <h1 className="text-5xl font-black uppercase leading-none sm:text-7xl lg:text-8xl">
          {title}
        </h1>
        <div className="mt-6 max-w-3xl text-xl font-semibold leading-9 text-stone-200">
          {children}
        </div>
      </div>
    </section>
  );
}

export function SectionIntro({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="max-w-4xl">
      <p className="text-sm font-black uppercase tracking-[0.28em] text-teal-700">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-4xl font-black uppercase leading-none text-[#111] sm:text-6xl">
        {title}
      </h2>
      {text ? <p className="mt-5 text-lg font-medium leading-8 text-stone-700">{text}</p> : null}
    </div>
  );
}

export function BlockMark() {
  return (
    <div className="relative min-h-72 overflow-hidden border border-black/10 bg-stone-200">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,#d8d8d2,#f8f5ec_48%,#a9aaa4)]" />
      <div className="absolute -bottom-5 left-8 h-28 w-80 border border-black/10 bg-[#eeeeea] shadow-2xl">
        <span className="absolute left-8 top-1/2 -translate-y-1/2 text-5xl font-black uppercase text-black/12">
          Harmony
        </span>
      </div>
      <div className="absolute bottom-12 right-10 h-64 w-28 border border-black/10 bg-[#f7f7f2] shadow-2xl">
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-90 text-5xl font-black uppercase text-black/14">
          AAC
        </span>
      </div>
    </div>
  );
}
