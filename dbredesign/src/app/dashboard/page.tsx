import { ArrowRight, Building2, CheckCircle2, MapPin, TrendingUp } from "lucide-react";
import Link from "next/link";

const metrics = [
  { label: "Active builds", value: "6", delta: "+2 vs last quarter" },
  { label: "On-time delivery", value: "94%", delta: "Target: 90%" },
  { label: "Avg. response", value: "1h 12m", delta: "To client RFIs" },
];

const pipeline = [
  {
    title: "Casa Parota expansion",
    location: "Puerto Los Cabos",
    status: "In execution",
    eta: "Feb 2025",
  },
  {
    title: "Pacific Ridge 02",
    location: "Todos Santos",
    status: "Groundworks",
    eta: "Jun 2025",
  },
  {
    title: "Las Ventanas retrofit",
    location: "San José del Cabo",
    status: "Bidding",
    eta: "Awaiting award",
  },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-sand-50 text-stone-900 transition-colors dark:bg-stone-900 dark:text-sand-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-10">
        <header className="flex flex-col gap-4 border-b border-[var(--border)] pb-6 dark:border-stone-800 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-stone-500">Dashboard</p>
            <h1 className="mt-2 font-display text-3xl tracking-tight text-stone-900 dark:text-sand-50">
              Project operations at a glance
            </h1>
            <p className="mt-1 text-sm text-stone-600 dark:text-stone-300">
              Quick status for active builds, pipeline, and client readiness.
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-sm font-semibold text-stone-800 transition hover:border-stone-900 hover:text-stone-900 dark:border-stone-800 dark:text-sand-50 dark:hover:border-sand-50"
          >
            Back to site
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        </header>

        <section className="grid gap-4 sm:grid-cols-3">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-stone-900/10 dark:border-stone-800 dark:bg-stone-900"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">{metric.label}</p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-display text-2xl text-stone-900 dark:text-sand-50">{metric.value}</span>
                <span className="text-xs text-amber-700 dark:text-amber-400">{metric.delta}</span>
              </div>
            </div>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl text-stone-900 dark:text-sand-50">Pipeline</h2>
              <Link href="/" className="text-sm font-semibold text-stone-800 underline dark:text-sand-100">
                View all
              </Link>
            </div>
            <div className="mt-4 space-y-4">
              {pipeline.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col gap-3 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-stone-900/10 dark:border-stone-800 dark:bg-stone-900 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-sm text-stone-600 dark:text-stone-300">
                      <Building2 className="h-4 w-4" strokeWidth={1.5} />
                      {item.status}
                    </div>
                    <h3 className="font-display text-lg text-stone-900 dark:text-sand-50">{item.title}</h3>
                    <p className="flex items-center gap-2 text-sm text-stone-500 dark:text-stone-400">
                      <MapPin className="h-4 w-4" strokeWidth={1.5} />
                      {item.location}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="rounded-full border border-[var(--border)] bg-sand-100 px-3 py-1 text-xs font-semibold text-stone-800 dark:border-stone-700 dark:bg-stone-800 dark:text-sand-50">
                      {item.eta}
                    </span>
                    <button className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-3 py-2 text-xs font-semibold text-stone-800 transition hover:border-stone-900 hover:text-stone-900 dark:border-stone-700 dark:text-sand-50 dark:hover:border-sand-50">
                      Open brief
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm dark:border-stone-800 dark:bg-stone-900">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg text-stone-900 dark:text-sand-50">Upcoming reviews</h3>
              <TrendingUp className="h-4 w-4 text-amber-600" strokeWidth={1.5} />
            </div>
            <ul className="space-y-3 text-sm text-stone-600 dark:text-stone-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-amber-600" strokeWidth={1.5} />
                Palmilla Villas — façade mockups
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-amber-600" strokeWidth={1.5} />
                Pacific Ridge — structural workshop
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-amber-600" strokeWidth={1.5} />
                Ventanas — interior material board
              </li>
            </ul>
            <Link
              href="mailto:hola@derbauunternehmer.mx"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-stone-900 underline decoration-2 decoration-amber-500 underline-offset-4 transition hover:text-amber-700 dark:text-sand-50"
            >
              Share update
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
