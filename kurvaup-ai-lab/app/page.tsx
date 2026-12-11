import Link from 'next/link'
import type { Metadata } from 'next'
import { products } from '@/data/products'
import { CockpitShowcase } from '@/components/CockpitShowcase'
import { ProductCard } from '@/components/ProductCard'
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'KurvaUp AI Lab | Intelligent Project Controls for Critical Operations',
  description:
    'Industrial-grade AI products for EPC project controls, delay prediction, S-curve variance forecasting, QA/QC intelligence, and workforce mobility.',
  openGraph: { title: 'KurvaUp AI Lab | Intelligent Project Controls' },
  twitter: { title: 'KurvaUp AI Lab | Intelligent Project Controls' },
}

// Live Demo products positioned first, followed by Private Beta & In Development engines
const featuredSlugs = [
  'valoris',
  'epc-delay-predictor',
  'qaqc-intelligence',
  'controlcheck-ai',
  'manpower-mobility-management',
  'risk-analyst-pro',
]

const challenges = [
  {
    num: '01',
    title: 'Fragmented project signals',
    text: 'Unify schedule milestones, earned value curves, and subcontractor progress so project controls managers isolate variances weeks before deadlines slip.',
    tag: 'Schedule Risk',
  },
  {
    num: '02',
    title: 'Quality non-conformance late in cycle',
    text: 'Correlate field inspection reports, material test records, and NCR logs to surface systemic contractor quality patterns before handovers.',
    tag: 'QA/QC Assurance',
  },
  {
    num: '03',
    title: 'Decisions siloed in manual spreadsheets',
    text: 'Transform static monthly reporting into an auditable intelligence layer with transparent assumptions and human governance in the decision loop.',
    tag: 'Governance',
  },
  {
    num: '04',
    title: 'Workforce allocation & mobilization lag',
    text: 'Synchronize multi-site trade crew demand, fatigue indices, and skill readiness across onshore fabrication yards and offshore assignments.',
    tag: 'Operations',
  },
]

const steps = [
  {
    step: '01',
    phase: 'Discover',
    title: 'Map the Critical Path',
    text: 'Analyze workflow dependencies, historical delay logs, and data availability to identify the highest-leverage decision point.',
  },
  {
    step: '02',
    phase: 'Prove',
    title: 'Validate on Historical Records',
    text: 'Test predictive schedule algorithms and variance models against completed project phases to benchmark accuracy with site leads.',
  },
  {
    step: '03',
    phase: 'Integrate',
    title: 'Deploy to Active Operations',
    text: 'Connect with Primavera P6, BIM, and QA inspection databases, establishing automated variance alerts and clear owner sign-offs.',
  },
  {
    step: '04',
    phase: 'Calibrate',
    title: 'Continuous Field Feedback',
    text: 'Refine predictive heuristics based on superintendent reviews, site actuals, and contract dispute outcomes.',
  },
]

export default function Home() {
  return (
    <main id="main-content" className="relative z-10 w-full overflow-hidden pb-16">
      {/* ======================================================== */}
      {/* HERO SECTION                                            */}
      {/* ======================================================== */}
      <section className="mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 lg:pt-20 lg:pb-24 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-white px-4 py-1.5 shadow-sm">
          <span className="h-2 w-2 rounded-full bg-indigo-600" />
          <span className="font-mono text-xs font-semibold tracking-wider text-slate-800 uppercase">
            KURVAUP // OPERATIONAL INTELLIGENCE SUITE
          </span>
        </div>

        <h1 className="mt-8 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl lg:text-7xl leading-[1.12]">
          Intelligent Project Controls for{' '}
          <span className="bg-gradient-to-r from-indigo-600 via-sky-600 to-teal-500 bg-clip-text text-transparent">
            Critical Operations.
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-3xl text-lg sm:text-xl leading-relaxed text-slate-600">
          Forecast schedule slippage trajectories, unify quality assurance signals, and synchronize multi-site workforce mobilization. Purpose-built for capital projects and EPC teams delivering the real world.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/submit-idea"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all duration-300 hover:scale-[1.02] hover:shadow-indigo-500/35"
          >
            <span>Request Executive Briefing</span>
            <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <a
            href="#cockpit"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-3.5 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-300 hover:border-indigo-300 hover:text-indigo-600 hover:shadow-md"
          >
            <span>Explore Platform Cockpit</span>
            <ChevronDown size={16} className="text-slate-500" />
          </a>
        </div>

        <div id="cockpit" className="mt-16 sm:mt-20 scroll-mt-24">
          <CockpitShowcase />
        </div>
      </section>

      {/* ======================================================== */}
      {/* DOMAIN AUTHORITY / TRUST STRIP                          */}
      {/* ======================================================== */}
      <section className="border-y border-slate-200/80 bg-white/80 py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-center text-xs font-mono font-semibold uppercase tracking-widest text-slate-500 mb-4">
            Engineered For High-Stakes Industrial Domains
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6">
            {[
              'EPC Mega-Projects',
              'Infrastructure & Rail',
              'Oil & Gas Facilities',
              'Heavy Manufacturing',
              'Capital Works Programs',
            ].map((domain) => (
              <span
                key={domain}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 shadow-sm"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                {domain}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 01 / OPERATIONAL FRICTION (WHAT WE SOLVE)               */}
      {/* ======================================================== */}
      <section id="categories" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-slate-200/80">
          <div>
            <span className="badge">01 / OPERATIONAL FRICTION</span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Real vulnerabilities.{' '}
              <span className="text-indigo-600">Predictive intelligence.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-600 leading-relaxed">
            We eliminate blind spots between disparate site logs, subcontractor claims, and project baseline targets before they compound into multi-million dollar claims.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {challenges.map((c) => (
            <article
              key={c.title}
              className="group rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-md flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg border border-indigo-100">
                    {c.num}
                  </span>
                  <span className="text-[11px] font-mono font-medium text-slate-500">{c.tag}</span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                  {c.title}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                  {c.text}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-medium text-indigo-600">
                <span>Audited Protection</span>
                <CheckCircle2 size={15} className="text-emerald-600" />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ======================================================== */}
      {/* 02 / SPECIALIZED ENGINES (PRODUCTS)                     */}
      {/* ======================================================== */}
      <section id="products" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-slate-200/80">
          <div>
            <span className="badge-cyan">02 / SPECIALIZED ENGINES</span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Purpose-built for{' '}
              <span className="text-indigo-600">industrial accountability.</span>
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 transition hover:text-indigo-700 hover:gap-2.5"
          >
            <span>Explore full catalog ({products.length} models)</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredSlugs.map((slug) => {
            const p = products.find((prod) => prod.slug === slug)
            if (!p) return null
            return <ProductCard key={slug} product={p} featured={p.availability === 'Live Demo'} />
          })}
        </div>
      </section>

      {/* ======================================================== */}
      {/* 03 / GOVERNANCE & DEPLOYMENT (STEPPER RHYTHM)           */}
      {/* ======================================================== */}
      <section id="approach" className="relative border-y border-slate-200/80 bg-white/90 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-slate-200/80">
            <div>
              <span className="badge-emerald">03 / GOVERNANCE & DEPLOYMENT</span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                From baseline mapping{' '}
                <span className="text-emerald-700">to auditable execution.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-600 leading-relaxed">
              Every algorithm is calibrated against engineering standards, schedule logic, and strict human verification checkpoints.
            </p>
          </div>

          <ol className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((st, idx) => (
              <li key={st.step} className="relative flex flex-col">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-indigo-200 bg-indigo-50 font-mono text-xs font-extrabold text-indigo-700">
                    {st.step}
                  </span>
                  <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-0.5 text-[11px] font-semibold text-slate-700">
                    {st.phase}
                  </span>
                  {idx < steps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden lg:block h-px flex-1 bg-slate-200"
                    />
                  )}
                </div>

                <h3 className="mt-5 text-base font-bold text-slate-900">
                  {st.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {st.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 04 / SELECTED CASE STUDIES                              */}
      {/* ======================================================== */}
      <section id="case-studies" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-slate-200/80">
          <div>
            <span className="badge">04 / FIELD SCENARIOS</span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Decision support in context.
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-600 leading-relaxed">
            Representative operational scenarios showing how predictive analytics protect project critical paths and enforce quality standards.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* Case 1 */}
          <article className="group rounded-2xl border border-slate-200/90 bg-white p-8 shadow-sm transition hover:shadow-md hover:border-indigo-300">
            <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-indigo-600">
              PROJECT DELIVERY / SCHEDULE INTEGRITY
            </span>
            <h3 className="mt-3 text-xl font-bold text-slate-900">
              Identify critical path slippage 3 weeks before baseline rupture.
            </h3>

            <dl className="mt-6 space-y-4 text-xs">
              <div className="rounded-xl border border-amber-200/80 bg-amber-50/70 p-4">
                <dt className="font-bold text-amber-900 uppercase text-[10px] tracking-wider">
                  Operational Bottleneck
                </dt>
                <dd className="mt-1 text-slate-700 leading-relaxed">
                  Subcontractor piping pre-fabrication reports 95% complete while critical hydrotest welds remain delayed on site.
                </dd>
              </div>
              <div className="rounded-xl border border-indigo-200/80 bg-indigo-50/70 p-4">
                <dt className="font-bold text-indigo-900 uppercase text-[10px] tracking-wider">
                  KurvaUp Resolution
                </dt>
                <dd className="mt-1 text-slate-700 leading-relaxed">
                  EPC Delay Predictor isolates the hidden sequencing dependency, warns of 14-day turnover risk, and generates crew rebalancing plans.
                </dd>
              </div>
            </dl>

            <div className="mt-6 pt-4 border-t border-slate-100">
              <Link
                href="/products/epc-delay-predictor"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
              >
                <span>Explore schedule intelligence</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </article>

          {/* Case 2 */}
          <article className="group rounded-2xl border border-slate-200/90 bg-white p-8 shadow-sm transition hover:shadow-md hover:border-cyan-300">
            <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-cyan-700">
              QUALITY ASSURANCE / VENDOR INTEGRITY
            </span>
            <h3 className="mt-3 text-xl font-bold text-slate-900">
              Trace recurring weld porosity patterns across subcontractor tiers.
            </h3>

            <dl className="mt-6 space-y-4 text-xs">
              <div className="rounded-xl border border-rose-200/80 bg-rose-50/70 p-4">
                <dt className="font-bold text-rose-900 uppercase text-[10px] tracking-wider">
                  Operational Bottleneck
                </dt>
                <dd className="mt-1 text-slate-700 leading-relaxed">
                  Field inspection logs and non-conformance records remain buried in PDF archives across separate site offices.
                </dd>
              </div>
              <div className="rounded-xl border border-cyan-200/80 bg-cyan-50/70 p-4">
                <dt className="font-bold text-cyan-900 uppercase text-[10px] tracking-wider">
                  KurvaUp Resolution
                </dt>
                <dd className="mt-1 text-slate-700 leading-relaxed">
                  QualiCore AI correlates inspection records to identify a specific flange lot failure cluster, preventing defective installations.
                </dd>
              </div>
            </dl>

            <div className="mt-6 pt-4 border-t border-slate-100">
              <Link
                href="/products/qaqc-intelligence"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-700 hover:text-cyan-800"
              >
                <span>Explore quality intelligence</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 05 / ENGINEERING DISCIPLINE (WHY KURVAUP)               */}
      {/* ======================================================== */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="rounded-2xl border border-slate-200/90 bg-white p-8 sm:p-12 shadow-sm">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            <div>
              <span className="badge">05 / ENGINEERING DISCIPLINE</span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900">
                Built close to the{' '}
                <span className="text-indigo-600">site reality.</span>
              </h2>
              <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                We believe in industrial rigor, auditable models, and absolute data sovereignty for capital programs.
              </p>
              <Link
                href="/about"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
              >
                <span>Meet our engineering team</span>
                <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className="lg:col-span-2 space-y-5">
              {[
                {
                  title: 'Industrial context over generic AI',
                  text: 'We build on Earned Value Analysis, Primavera scheduling logic, and ISO QA frameworks, not ungrounded LLM summaries.',
                },
                {
                  title: 'Accountable human-in-the-loop governance',
                  text: 'Our tools surface variance probabilities and root-cause evidence. Your project directors and engineers retain full command of decisions.',
                },
                {
                  title: 'Sovereign & secure data architecture',
                  text: 'Project controls models can deploy in isolated enterprise environments with strict subcontractor access boundaries.',
                },
              ].map((item) => (
                <div key={item.title} className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-5">
                  <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 06 / CONTACT CTA                                        */}
      {/* ======================================================== */}
      <section id="contact" className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="relative overflow-hidden rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-900 p-8 sm:p-14 text-white shadow-xl">
          <div className="relative max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-300">
              PREPARE YOUR NEXT CAPITAL CAMPAIGN
            </span>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-5xl leading-tight">
              Let’s engineer operational certainty.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
              Managing an active capital expansion or looking to audit schedule variance across your project portfolio? Let’s schedule a technical walkthrough.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/submit-idea"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-indigo-950 shadow-md transition hover:bg-slate-100 hover:scale-[1.02]"
              >
                <span>Request Technical Briefing</span>
                <ArrowUpRight size={16} />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
              >
                <span>About the Lab</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
