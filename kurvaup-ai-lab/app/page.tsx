import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { products } from '@/data/products'
import { HeroCurve } from '@/components/three/HeroCurve'

export const metadata: Metadata = {
  title: 'KurvaUp AI Lab | Intelligent Project Controls for Critical Operations',
  description:
    'KurvaUp reads your P6 schedule, cost ledger and inspection logs, then shows where an EPC project is heading while there is still time to act.',
  openGraph: { title: 'KurvaUp AI Lab | Intelligent Project Controls' },
  twitter: { title: 'KurvaUp AI Lab | Intelligent Project Controls' },
}

const drifts = [
  {
    title: 'Schedule signals sit apart',
    text: 'Milestones, earned value and subcontractor progress live in different files, so a variance shows up only after the float is gone.',
  },
  {
    title: 'Quality problems surface at handover',
    text: 'Inspection reports, material records and NCRs are rarely read together, and the same defect repeats across contractors.',
  },
  {
    title: 'Decisions wait for the monthly report',
    text: 'Spreadsheets describe last month. They do not show the assumptions behind a number, or who signed it off.',
  },
  {
    title: 'Crews arrive after the work is ready',
    text: 'Trade demand, certification and gate clearance are tracked separately for every yard and site.',
  },
]

const live = [
  {
    slug: 'epc-delay-predictor',
    name: 'EPC Delay Predictor',
    text: 'Finds the activities that threaten your milestones, and says why.',
    alt: 'EPC Delay Predictor dashboard with risk heatmap and schedule trend',
  },
  {
    slug: 'valoris',
    name: 'Valoris',
    text: 'Turns cost ledgers and progress into CPI, EAC and cashflow forecasts.',
    alt: 'Valoris dashboard with earned value and cost forecast',
  },
  {
    slug: 'qaqc-intelligence',
    name: 'QualiCore AI',
    text: 'Groups NCRs and inspection results to expose repeat defects.',
    alt: 'QualiCore AI dashboard with NCR trend and vendor scorecard',
  },
]

const next = [
  { slug: 'controlcheck-ai', text: 'Checks progress claims against schedule and cost' },
  { slug: 'manpower-mobility-management', text: 'Matches crew demand with ready, cleared people' },
  { slug: 'risk-analyst-pro', text: 'Ties the risk register to cost and float' },
  { slug: 'epc-schedule-optimizer', text: 'Audits network logic and finds recovery paths' },
]

const steps = [
  { title: 'Map', text: 'Find the decision that costs the most when it comes late.', height: 'lg:h-7' },
  { title: 'Prove', text: 'Run the models on completed phases and compare with what happened.', height: 'lg:h-[88px]' },
  { title: 'Connect', text: 'Link Primavera P6, BIM and QA records, with named owners for each alert.', height: 'lg:h-[196px]' },
  { title: 'Calibrate', text: 'Tune with superintendent reviews and site actuals.', height: 'lg:h-[250px]' },
]

const scenarios = [
  {
    lead: 'Piping prefabrication is reported 95% complete. The critical hydrotest welds have not moved.',
    text: 'EPC Delay Predictor finds the hidden dependency, warns that turnover could slip 14 days and proposes how to rebalance the crew.',
  },
  {
    lead: 'Weld porosity keeps coming back, but the reports are PDFs in three site offices.',
    text: 'QualiCore AI links the inspection records and traces the failures to one flange lot before more are installed.',
  },
]

const principles = [
  {
    title: 'Built on project controls',
    text: 'Earned value, Primavera logic and ISO quality frameworks come first. AI works inside them.',
  },
  {
    title: 'Your engineers decide',
    text: 'The tools show probability and evidence. Directors and engineers keep the final call.',
  },
  {
    title: 'Your data stays yours',
    text: 'Models can run in an isolated environment, with strict limits on subcontractor access.',
  },
]

const bySlug = (slug: string) => products.find((p) => p.slug === slug)

export default function Home() {
  return (
    <main id="main-content" className="overflow-hidden text-lg">
      <section>
        <div className="shell pointer-events-none relative z-10 pt-[clamp(32px,5vw,72px)]">
          <h1 className="display max-w-[11em] text-[clamp(42px,6.6vw,96px)]">See the slip before the schedule does</h1>
          <p className="mt-7 max-w-[24em] text-[clamp(18px,1.5vw,21px)]">
            KurvaUp reads your P6 schedule, cost ledger and inspection logs, then shows where an EPC project is heading while there is still time to act.
          </p>
        </div>
        <HeroCurve />
      </section>

      <section className="shell py-[clamp(72px,9vw,136px)]">
        <h2 className="heading max-w-[17em]">Projects rarely fail in one day. They drift in four places.</h2>
        <div className="mt-16 grid gap-x-[clamp(40px,8vw,120px)] gap-y-12 md:grid-cols-2">
          {drifts.map((item) => (
            <div key={item.title}>
              <h3 className="text-2xl font-bold leading-tight">{item.title}</h3>
              <p className="mt-3 max-w-[34em] text-mute">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="products" className="shell scroll-mt-24 pb-[clamp(72px,9vw,136px)]">
        <h2 className="heading">Three tools you can open today</h2>
        <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-3">
          {live.map((item) => (
            <div key={item.slug}>
              <div className="relative aspect-[8/7] bg-black">
                <Image
                  src={`/products/${item.slug}/app.webp`}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-left-top"
                />
              </div>
              <h3 className="mt-6 text-[26px] font-bold leading-tight">{item.name}</h3>
              <p className="mt-2 text-mute">{item.text}</p>
              <div className="mt-2 flex flex-wrap gap-x-7">
                <a href={bySlug(item.slug)?.demoUrl} target="_blank" rel="noreferrer" className="text-link">
                  Open live demo
                </a>
                <Link href={`/products/${item.slug}`} className="text-link">
                  Details<span className="sr-only"> about {item.name}</span>
                </Link>
              </div>
            </div>
          ))}
        </div>

        <h3 className="mt-20 text-[28px] font-bold leading-tight">Next in line</h3>
        <ul className="mt-5 border-t-2 border-black">
          {next.map((item) => {
            const product = bySlug(item.slug)
            if (!product) return null
            return (
              <li key={item.slug} className="grid items-center gap-x-8 gap-y-1 border-b border-rule py-3 md:grid-cols-3">
                <Link href={`/products/${item.slug}`} className="text-link">
                  {product.name}
                </Link>
                <span>{item.text}</span>
                <span>{product.availability}</span>
              </li>
            )
          })}
        </ul>
        <Link href="/products" className="text-link mt-6">
          See all {products.length} products
        </Link>
      </section>

      <section id="approach" className="scroll-mt-16 bg-wash pt-[clamp(72px,9vw,120px)]">
        <div className="shell">
          <h2 className="heading max-w-[15em]">We prove it on a finished project first</h2>
          <ol className="mt-12 grid items-end sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li key={step.title}>
                <div className="pb-6 pr-7">
                  <h3 className="text-[22px] font-bold">
                    {i + 1}. {step.title}
                  </h3>
                  <p className="mt-2 text-[17px]">{step.text}</p>
                </div>
                <div aria-hidden="true" className={`mb-8 h-2 bg-black sm:mb-10 lg:mb-0 ${step.height}`} />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="scenarios" className="scroll-mt-16 bg-black py-[clamp(72px,9vw,120px)] text-white">
        <div className="shell">
          <h2 className="heading">What it looks like on site</h2>
          <div className="mt-14 grid gap-x-[clamp(40px,8vw,120px)] gap-y-14 md:grid-cols-2">
            {scenarios.map((item) => (
              <div key={item.lead}>
                <p className="text-[clamp(22px,2vw,28px)] leading-snug">{item.lead}</p>
                <p className="mt-5 max-w-[34em] text-[#cfcfcf]">{item.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-12 text-[15px] text-[#b8b8b8]">Representative scenarios, not client results.</p>
        </div>
      </section>

      <section className="shell grid gap-x-14 gap-y-10 py-[clamp(72px,9vw,120px)] md:grid-cols-3">
        {principles.map((item) => (
          <div key={item.title}>
            <h3 className="text-2xl font-bold leading-tight">{item.title}</h3>
            <p className="mt-3 text-mute">{item.text}</p>
          </div>
        ))}
      </section>

      <section id="contact" className="bg-signal py-[clamp(64px,8vw,112px)]">
        <div className="shell flex flex-wrap items-end justify-between gap-10">
          <h2 className="display max-w-[12em] text-[clamp(36px,5.4vw,80px)]">Bring one schedule. We will show you the drift.</h2>
          <Link href="/submit-idea" className="btn-primary px-8 py-5 text-[19px]">
            Request briefing
          </Link>
        </div>
      </section>
    </main>
  )
}
