import Link from 'next/link'
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Layers,
  ShieldCheck,
  Sparkles,
  Workflow,
  Zap,
} from 'lucide-react'

export const metadata = {
  title: 'About the Studio | KurvaUp AI Lab',
  description:
    'KurvaUp AI Lab is an applied engineering studio building practical, audited AI products for capital projects, EPC project controls, and operational certainty.',
}

export default function About() {
  return (
    <main className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
      {/* Back button */}
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-slate-900"
        >
          <ArrowLeft size={14} /> Back to Home
        </Link>
        <span className="badge">
          <Sparkles size={12} className="text-indigo-500" />
          <span>Operational Studio</span>
        </span>
      </div>

      {/* Hero Header */}
      <div className="mt-8 max-w-3xl">
        <p className="font-mono text-xs font-bold uppercase tracking-wider text-indigo-600">
          STUDIO MISSION & ARCHITECTURE
        </p>
        <h1 className="mt-3 text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
          Engineering Certainty for the{' '}
          <span className="bg-gradient-to-r from-indigo-600 via-sky-600 to-teal-500 bg-clip-text text-transparent">
            Built World.
          </span>
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-slate-600 leading-relaxed">
          KurvaUp AI Lab is an operational intelligence product lab. We build, field-test, and deploy domain-specific AI engines designed around the uncompromising realities of capital projects, mega-EPC delivery, and infrastructure assurance.
        </p>
      </div>

      {/* Core Principles Grid */}
      <section className="mt-16 sm:mt-20">
        <div className="border-b border-slate-200/80 pb-6">
          <span className="badge">LAB FOUNDATION</span>
          <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-slate-900">
            Our Three Inviolable Tenets
          </h2>
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-3">
          <div className="rounded-3xl border border-slate-200/80 bg-white/80 p-8 shadow-glass backdrop-blur-xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
              <Cpu size={24} />
            </div>
            <h3 className="mt-6 text-xl font-bold text-slate-900">
              01 / Grounded In Real Domain Heuristics
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              We never deploy ungrounded LLMs to hallucinate project schedules. Our algorithms are rooted in Earned Value Management (EVM), critical path sequencing (Primavera P6 logic), and standard QA/QC audit criteria.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200/80 bg-white/80 p-8 shadow-glass backdrop-blur-xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-600">
              <ShieldCheck size={24} />
            </div>
            <h3 className="mt-6 text-xl font-bold text-slate-900">
              02 / Transparent Human Governance
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              AI should inform, never usurp, the superintendent or project director. Every variance alert, delay forecast, and defect clustering hypothesis provides auditable evidence lines with human sign-offs.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200/80 bg-white/80 p-8 shadow-glass backdrop-blur-xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-600">
              <Workflow size={24} />
            </div>
            <h3 className="mt-6 text-xl font-bold text-slate-900">
              03 / Site-Calibrated Deployment
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              We test our models against real completed phases, subcontractor logs, and contract disputes. We iterate directly with superintendents, schedulers, and cost engineers in active field offices.
            </p>
          </div>
        </div>
      </section>

      {/* Why KurvaUp & S-Curve Signature */}
      <section className="mt-16 sm:mt-24 rounded-3xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50/50 via-white to-cyan-50/30 p-8 sm:p-12 shadow-glass backdrop-blur-xl">
        <div className="grid gap-8 lg:grid-cols-2 items-center">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-indigo-600">
              THE S-CURVE METAPHOR
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900">
              Why We Are Named KurvaUp
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              In capital projects, the <em>Kurva-S</em> (S-Curve) is the heartbeat of progress. It traces the initial mobilization, steep acceleration, and handover plateau. When a project slips, the curve flattens into delay and liquidated damages.
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              KurvaUp exists to protect that trajectory—providing the early-warning telemetry needed to bend variance back toward baseline delivery.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
            <h4 className="text-sm font-bold text-slate-900 mb-4">Laboratory Focus Areas</h4>
            <div className="space-y-3">
              {[
                'Automated baseline vs actual schedule deviation tracking',
                'Predictive subcontractor delay risk scoring',
                'QA/QC non-conformance record pattern clustering',
                'Multi-site workforce mobility and fatigue index optimization',
                'Earned Value cost variance and milestone cashflow modeling',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 size={16} className="text-indigo-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Studio CTA */}
      <section className="mt-16 sm:mt-24 text-center">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-3xl font-extrabold text-slate-900">
            Collaborate With Our Engineering Team
          </h2>
          <p className="mt-4 text-slate-600">
            Whether you want to audit schedule variance, deploy a custom QA/QC model, or propose an operational challenge, our doors are open.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="/submit-idea" className="btn-primary">
              <span>Submit Project Challenge</span>
              <ArrowUpRight size={16} />
            </Link>
            <Link href="/products" className="btn-secondary">
              <span>Explore AI Engines</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
