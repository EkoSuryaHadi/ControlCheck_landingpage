import Link from 'next/link'

export const metadata = {
  title: 'About the Studio',
  description:
    'KurvaUp AI Lab is an applied engineering studio building practical, audited AI products for capital projects, EPC project controls, and operational certainty.',
}

const tenets = [
  {
    title: 'Grounded in how projects run',
    text: 'We do not let a language model invent a schedule. Our methods start from earned value management, critical path logic in Primavera P6 and standard QA/QC audit criteria.',
  },
  {
    title: 'People stay in charge',
    text: 'AI informs the superintendent or project director, and never replaces them. Every alert and forecast comes with evidence you can audit, and a person signs it off.',
  },
  {
    title: 'Calibrated on site',
    text: 'We test against completed phases, subcontractor logs and contract disputes, and we work directly with superintendents, schedulers and cost engineers.',
  },
]

const focus = [
  'Baseline against actual schedule tracking',
  'Subcontractor delay risk scoring',
  'Pattern finding in non-conformance records',
  'Multi-site workforce mobility and fatigue limits',
  'Earned value variance and milestone cashflow',
]

export default function About() {
  return (
    <main id="main-content" className="text-lg">
      <section className="shell py-[clamp(48px,6vw,96px)]">
        <h1 className="display max-w-[12em] text-[clamp(40px,5.4vw,80px)]">We build AI for people who build things</h1>
        <p className="mt-7 max-w-[34em] text-[clamp(18px,1.5vw,21px)]">
          KurvaUp AI Lab builds, field-tests and deploys tools for capital projects, EPC delivery and infrastructure assurance.
        </p>
      </section>

      <section className="bg-black py-[clamp(64px,8vw,112px)] text-white">
        <div className="shell grid gap-x-[clamp(40px,8vw,120px)] gap-y-12 lg:grid-cols-2">
          <h2 className="heading">Why the name KurvaUp</h2>
          <div className="space-y-5 text-[clamp(19px,1.6vw,22px)] leading-relaxed">
            <p>
              On capital projects, the <em>Kurva-S</em>, or S-curve, shows how work moves: a slow start, a steep climb, then handover. When a project slips, the curve flattens into delay and damages.
            </p>
            <p>KurvaUp exists to give early warning, so teams can bend the curve back toward the plan.</p>
          </div>
        </div>
      </section>

      <section className="shell py-[clamp(64px,8vw,112px)]">
        <h2 className="heading">What we hold to</h2>
        <div className="mt-12 grid gap-x-14 gap-y-10 md:grid-cols-3">
          {tenets.map((item) => (
            <div key={item.title}>
              <h3 className="text-2xl font-bold leading-tight">{item.title}</h3>
              <p className="mt-3 text-mute">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-wash py-[clamp(64px,8vw,112px)]">
        <div className="shell grid gap-x-[clamp(40px,8vw,120px)] gap-y-10 lg:grid-cols-2">
          <h2 className="heading">What we work on</h2>
          <ul className="border-t-2 border-black">
            {focus.map((item) => (
              <li key={item} className="border-b border-rule py-4 text-xl">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-signal py-[clamp(56px,7vw,96px)]">
        <div className="shell flex flex-wrap items-end justify-between gap-10">
          <h2 className="display max-w-[13em] text-[clamp(34px,4.6vw,68px)]">Have a problem worth testing?</h2>
          <div className="flex flex-wrap gap-4">
            <Link href="/submit-idea" className="btn-primary">
              Request briefing
            </Link>
            <Link href="/products" className="btn-secondary">
              See products
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
