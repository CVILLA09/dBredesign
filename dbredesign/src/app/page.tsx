import { ArrowRight, Clock, Hammer, PenTool, Phone, RefreshCw, Ruler, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";

const projects = [
  {
    title: "Casa Parota",
    location: "Puerto Los Cabos",
    year: "2024",
    image:
      "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2400&auto=format&fit=crop",
  },
  {
    title: "Villa Azul",
    location: "Palmilla",
    year: "2023",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2670&auto=format&fit=crop",
  },
];

const services = [
  {
    icon: <PenTool className="h-5 w-5" strokeWidth={1.5} />,
    title: "Architecture & Design",
    copy: "Executive projects, renders, and material selection tailored to the Baja climate.",
  },
  {
    icon: <Hammer className="h-5 w-5" strokeWidth={1.5} />,
    title: "Construction",
    copy: "Rigorous site supervision, QA/QC protocols, and budget management.",
  },
  {
    icon: <RefreshCw className="h-5 w-5" strokeWidth={1.5} />,
    title: "Renovation",
    copy: "Modernizing existing structures to increase value, comfort, and efficiency.",
  },
];

const pillars = [
  { icon: <Ruler className="h-5 w-5" strokeWidth={1.5} />, label: "Exact Materiality" },
  { icon: <ShieldCheck className="h-5 w-5" strokeWidth={1.5} />, label: "Structural Integrity" },
  { icon: <Clock className="h-5 w-5" strokeWidth={1.5} />, label: "On-Time Delivery" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-sand-50 text-stone-900 transition-colors dark:bg-stone-900 dark:text-sand-50">
      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-sand-50/80 px-6 py-5 backdrop-blur-sm transition-colors dark:border-stone-800 dark:bg-stone-900/70">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--card)] text-sm font-semibold uppercase tracking-tight shadow-sm">
              dB
            </div>
            <div className="hidden text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-stone-500 dark:text-stone-400 sm:block">
              Der Bauunternehmer
            </div>
          </Link>

          <div className="flex items-center gap-4 text-sm font-medium">
            <nav className="hidden items-center gap-6 text-stone-600 transition-colors dark:text-stone-300 md:flex">
              <a href="#projects" className="hover:text-stone-900 dark:hover:text-sand-50">
                Projects
              </a>
              <a href="#services" className="hover:text-stone-900 dark:hover:text-sand-50">
                Services
              </a>
              <a href="#contact" className="hover:text-stone-900 dark:hover:text-sand-50">
                Contact
              </a>
              <Link href="/dashboard" className="hover:text-stone-900 dark:hover:text-sand-50">
                Dashboard
              </Link>
            </nav>

            <ThemeToggle />
          </div>
        </div>
      </header>

      <main>
        <section className="relative isolate overflow-hidden border-b border-[var(--border)] bg-gradient-to-br from-sand-100 via-sand-50 to-white pb-20 pt-12 shadow-[0_20px_80px_-30px_rgba(0,0,0,0.28)] transition-colors dark:from-stone-900 dark:via-stone-900 dark:to-stone-950">
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2671&auto=format&fit=crop"
              alt="Luxury pool construction day"
              fill
              priority
              className="object-cover opacity-35 transition-opacity duration-700 ease-out dark:opacity-5"
            />
            <Image
              src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=2592&auto=format&fit=crop"
              alt="Luxury pool construction dusk"
              fill
              priority
              className="object-cover opacity-0 transition-opacity duration-700 ease-out dark:opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-sand-50 via-white/40 to-transparent dark:from-stone-950 dark:via-stone-900/70 dark:to-stone-900" />
            <div className="absolute bottom-[-30%] right-[-10%] h-96 w-96 rounded-full bg-amber-500/10 blur-[120px]" />
          </div>

          <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-6 pt-8 lg:flex-row lg:items-end lg:gap-16 lg:pt-20">
            <div className="space-y-6 lg:w-3/4">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)]/80 px-3 py-2 text-xs uppercase tracking-[0.24em] text-stone-600 shadow-sm transition-colors dark:border-stone-700 dark:text-stone-300">
                Construction Expertise in Los Cabos
              </div>
              <h1 className="font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
                German precision with a coastal soul. Bespoke residences that endure Baja.
              </h1>
              <p className="max-w-2xl text-lg text-stone-600 dark:text-stone-300">
                We bridge architectural imagination and structural reality. From soil analysis to final handover,
                every decision balances craft, climate, and timeline.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="#projects"
                  className="group inline-flex items-center gap-2 rounded-full bg-stone-900 px-5 py-3 text-sm font-semibold text-sand-50 shadow-lg shadow-stone-900/10 transition hover:-translate-y-0.5 hover:shadow-stone-900/20 dark:bg-sand-50 dark:text-stone-900"
                >
                  View Projects
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
                </Link>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-5 py-3 text-sm font-semibold text-stone-700 transition hover:border-stone-900 hover:text-stone-900 dark:border-stone-700 dark:text-stone-200 dark:hover:border-sand-100 dark:hover:text-sand-50"
                >
                  Open Dashboard
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-3 lg:w-1/3 lg:grid-cols-1">
              {pillars.map((pillar) => (
                <div
                  key={pillar.label}
                  className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--card)] px-4 py-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-stone-900/5 dark:border-stone-800 dark:bg-stone-900/60"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-sand-100 text-stone-700 dark:border-stone-800 dark:bg-stone-800 dark:text-sand-50">
                    {pillar.icon}
                  </div>
                  <span className="text-base font-semibold">{pillar.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="projects"
          className="border-b border-[var(--border)] bg-white px-6 py-20 transition-colors dark:border-stone-800 dark:bg-stone-950"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-10">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-stone-500">Selected Works</p>
                <h2 className="mt-2 font-display text-3xl tracking-tight text-stone-900 dark:text-sand-50 sm:text-4xl">
                  Architecture shaped by terrain and tide.
                </h2>
              </div>
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-stone-800 underline decoration-2 decoration-amber-500 underline-offset-4 hover:text-amber-700 dark:text-sand-100"
              >
                Book a consultation
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
              {projects.map((project) => (
                <article
                  key={project.title}
                  className="group relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)] shadow-2xl shadow-stone-900/5 transition-transform hover:-translate-y-1 hover:shadow-stone-900/15 dark:border-stone-800 dark:bg-stone-900"
                >
                  <div className="relative h-72 overflow-hidden sm:h-80">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover transition duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/5 to-transparent" />
                  </div>
                  <div className="flex items-start justify-between px-6 py-5">
                    <div>
                      <h3 className="font-display text-xl tracking-tight text-stone-900 dark:text-sand-50">
                        {project.title}
                      </h3>
                      <p className="text-sm text-stone-500 dark:text-stone-400">{project.location}</p>
                    </div>
                    <span className="rounded-full border border-[var(--border)] bg-sand-100 px-3 py-1 text-xs font-semibold text-stone-700 shadow-sm dark:border-stone-700 dark:bg-stone-800 dark:text-sand-50">
                      {project.year}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="services"
          className="border-b border-[var(--border)] bg-sand-50 px-6 py-20 transition-colors dark:border-stone-800 dark:bg-stone-900"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-12">
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-stone-500">Comprehensive Services</p>
              <h2 className="mt-3 font-display text-3xl tracking-tight text-stone-900 dark:text-sand-50 sm:text-4xl">
                From blueprint to handover.
              </h2>
              <p className="mt-4 text-lg text-stone-600 dark:text-stone-300">
                Integrated teams keep quality, budget, and schedule aligned.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {services.map((service) => (
                <div
                  key={service.title}
                  className="group flex h-full flex-col gap-4 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-stone-900/10 dark:border-stone-800 dark:bg-stone-900"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border)] bg-sand-100 text-stone-800 transition group-hover:border-stone-900 group-hover:bg-stone-900 group-hover:text-sand-50 dark:border-stone-700 dark:bg-stone-800 dark:text-sand-50 dark:group-hover:bg-sand-50 dark:group-hover:text-stone-900">
                    {service.icon}
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display text-lg text-stone-900 transition-colors group-hover:text-amber-700 dark:text-sand-50 dark:group-hover:text-amber-500">
                      {service.title}
                    </h3>
                    <p className="text-sm text-stone-600 dark:text-stone-300">{service.copy}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="bg-white px-6 py-20 transition-colors dark:bg-stone-950"
        >
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-8 text-center">
            <div className="rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-stone-600 dark:border-stone-800 dark:text-stone-300">
              Get in touch
            </div>
            <h2 className="font-display text-4xl tracking-tight text-stone-900 dark:text-sand-50 sm:text-5xl">
              Ready to build your next landmark?
            </h2>
            <p className="max-w-2xl text-lg text-stone-600 dark:text-stone-300">
              Schedule a consultation to discuss requirements, timeline, and vision. We respond within one business day.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="mailto:hola@derbauunternehmer.mx"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-stone-900 px-6 py-3 text-sm font-semibold text-sand-50 shadow-lg shadow-stone-900/15 transition hover:-translate-y-0.5 hover:shadow-stone-900/25 dark:bg-sand-50 dark:text-stone-900"
              >
                Contact Us
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
              <a
                href="tel:+526241234567"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-6 py-3 text-sm font-semibold text-stone-800 transition hover:border-stone-900 hover:text-stone-900 dark:border-stone-800 dark:text-sand-50 dark:hover:border-sand-100"
              >
                <Phone className="h-4 w-4" strokeWidth={1.5} />
                +52 (624) 123 4567
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--border)] bg-[var(--card)] px-6 py-8 text-sm text-stone-500 transition-colors dark:border-stone-800 dark:bg-stone-900 dark:text-stone-400">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] bg-sand-100 text-xs font-semibold text-stone-900 dark:border-stone-700 dark:bg-stone-800 dark:text-sand-50">
              dB
            </div>
            <span className="font-semibold text-stone-800 dark:text-sand-100">Der Bauunternehmer</span>
          </div>
          <div className="flex items-center gap-5">
            <a href="https://instagram.com" className="hover:text-stone-800 dark:hover:text-sand-50">
              Instagram
            </a>
            <a href="https://linkedin.com" className="hover:text-stone-800 dark:hover:text-sand-50">
              LinkedIn
            </a>
            <Link href="/dashboard" className="hover:text-stone-800 dark:hover:text-sand-50">
              Dashboard
            </Link>
          </div>
          <p>© 2024. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
