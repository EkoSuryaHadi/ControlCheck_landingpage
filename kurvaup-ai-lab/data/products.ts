export type ProductFeature = {
  title: string
  description: string
}

export type ProductAvailability = 'Live Demo' | 'Private Beta' | 'In Development'

export type Product = {
  slug: string
  name: string
  category: string
  status: 'Featured' | 'Beta' | 'Coming Soon'
  availability: ProductAvailability
  screenshot: string
  demoUrl?: string
  summary: string
  problem: string
  resolution: string
  features: ProductFeature[]
  inputs: string[]
  outputs: string[]
  users: string[]
  appUrl: string
}

export const products: Product[] = [
  {
    slug: 'valoris',
    name: 'Valoris Agentic Intelligence',
    category: 'Cost Management',
    status: 'Beta',
    availability: 'Live Demo',
    screenshot: '/products/valoris/dashboard.webp',
    demoUrl: 'https://cost-control-six.vercel.app/',
    summary: 'Cost intelligence platform for EVM, forecasting, trend analysis, and management visibility.',
    problem: 'Cost data is often available across disconnected ERP exports and spreadsheets, but rarely converted into fast, reliable management signals.',
    resolution: 'Valoris ingests project cost ledgers and progress curves to compute CPI, EAC ranges, and commitment burn-rates with auditable variance explanations.',
    features: [
      {
        title: 'Earned Value (EVM) Cockpit',
        description: 'Tracks PV, EV, AC, CPI, and SPI across WBS packages with automated threshold alerts when cost performance drifts.',
      },
      {
        title: 'EAC & Cashflow Forecasting',
        description: 'Simulates Estimate at Completion scenarios using historical burn-rate trends and pending variation orders.',
      },
      {
        title: 'Cost Trend & Variance Attribution',
        description: 'Pinpoints whether cost overruns originate from labor productivity, material escalation, or subcontractor claims.',
      },
      {
        title: 'Executive Audit Briefs',
        description: 'Generates structured monthly cost review summaries ready for steering committee sign-off.',
      },
    ],
    inputs: ['BOQ & Control Budget CSV', 'ERP Actual Cost Ledger', 'Monthly Progress & Change Order Log'],
    outputs: ['WBS-Level CPI / EAC Forecast', 'Cost Variance Root-Cause Report', 'Executive Cashflow Summary'],
    users: ['Cost Engineers', 'Project Control', 'Management'],
    appUrl: 'https://cost-control-six.vercel.app/',
  },
  {
    slug: 'epc-delay-predictor',
    name: 'EPC Delay Predictor',
    category: 'Project Control',
    status: 'Beta',
    availability: 'Live Demo',
    screenshot: '/products/epc-delay-predictor/dashboard.webp',
    demoUrl: 'https://epc-delay-predictor-web.vercel.app/',
    summary: 'Predict schedule delay risk and identify activities that may threaten project milestones.',
    problem: 'Traditional schedule reviews are reactive and often detect slippage only after float has been consumed and critical milestones are impacted.',
    resolution: 'Analyzes baseline vs. actual progress velocity, float erosion, and predecessor dependencies to flag critical-path slippage weeks before baseline rupture.',
    features: [
      {
        title: 'Activity Delay Risk Scoring',
        description: 'Scores every WBS activity by float burn-rate, historical contractor velocity, and predecessor chain sensitivity.',
      },
      {
        title: 'S-Curve Slippage Trajectory',
        description: 'Projects realistic completion dates against baseline S-curves using rolling field productivity actuals.',
      },
      {
        title: 'Milestone Threat Alerts',
        description: 'Triggers early warnings when non-critical paths begin eroding into near-critical milestone buffers.',
      },
      {
        title: 'Explainable Delay Drivers',
        description: 'Lists the exact bottleneck activities and subcontractor packages driving projected schedule variance.',
      },
    ],
    inputs: ['Primavera P6 (.xer) / MS Project (.mpp)', 'Weekly Field Progress CSV', 'Subcontractor Lookahead Logs'],
    outputs: ['Critical Path Slippage Forecast', 'Milestone Risk Heatmap', 'Crew Rebalancing Recommendations'],
    users: ['Schedulers', 'Project Controls', 'Project Managers'],
    appUrl: 'https://epc-delay-predictor-web.vercel.app/',
  },
  {
    slug: 'qaqc-intelligence',
    name: 'QualiCore AI',
    category: 'QA/QC & Assurance',
    status: 'Beta',
    availability: 'Live Demo',
    screenshot: '/products/qaqc-intelligence/dashboard.webp',
    demoUrl: 'https://quali-core-ai.vercel.app/',
    summary: 'Quality intelligence for NCR, inspection, vendor quality, rework risk, and project assurance.',
    problem: 'Quality data is fragmented across field inspections, NCRs, vendor dossiers, and punch lists, making early systemic intervention difficult.',
    resolution: 'QualiCore AI correlates inspection logs, material test certificates, and NCR histories to surface recurring contractor defect clusters before handover.',
    features: [
      {
        title: 'NCR Pattern Clustering',
        description: 'Groups recurring non-conformance reports by weld procedure, material lot, discipline, and subcontractor.',
      },
      {
        title: 'Inspection & ITP Analytics',
        description: 'Monitors Inspection & Test Plan hold-point pass rates and highlights bottlenecks delaying mechanical completion.',
      },
      {
        title: 'Vendor Quality Scorecards',
        description: 'Benchmarks supplier and fabricator defect rates across packages to inform procurement and surveillance.',
      },
      {
        title: 'Predictive Rework Risk',
        description: 'Estimates rework exposure hours and flags high-risk turnover packages ahead of commissioning.',
      },
    ],
    inputs: ['NCR & Punch List Registers', 'ITP / Field Inspection Logs (CSV/PDF)', 'Vendor Material Test Certificates'],
    outputs: ['Subcontractor Defect Cluster Map', 'Vendor Quality Index Scorecard', 'Turnover Readiness & Rework Alert'],
    users: ['QA/QC Engineers', 'Project Assurance', 'Construction Teams'],
    appUrl: 'https://quali-core-ai.vercel.app/',
  },
  {
    slug: 'controlcheck-ai',
    name: 'ControlCheck AI',
    category: 'Project Control',
    status: 'Featured',
    availability: 'Private Beta',
    screenshot: '/products/controlcheck-ai/dashboard.webp',
    demoUrl: '',
    summary: 'AI assistant for project control validation, progress review, variance checks, and actionable project insights.',
    problem: 'Project controllers spend excessive hours manually cross-checking fragmented schedules, progress claims, costs, and reporting signals every cycle.',
    resolution: 'Automates cross-document consistency checks between contractor progress claims, P6 schedules, and cost baselines with human-in-the-loop sign-off.',
    features: [
      {
        title: 'Progress & Claim Validation',
        description: 'Cross-verifies subcontractor physical progress claims against installed quantities and inspection sign-offs.',
      },
      {
        title: 'Cross-Baseline Variance Checks',
        description: 'Detects discrepancies between schedule percent-complete, earned value, and cost accrual reports.',
      },
      {
        title: 'Automated Cycle Review',
        description: 'Compiles weekly/monthly project control audit checklists with traceable source line references.',
      },
      {
        title: 'Decision-Ready Briefings',
        description: 'Synthesizes key variances, open risks, and recommended corrective actions for Project Directors.',
      },
    ],
    inputs: ['Weekly Contractor Progress Reports', 'Primavera P6 Schedule Exports', 'Cost & Earned Value Summaries'],
    outputs: ['Validated Progress Audit Trail', 'Schedule-Cost Discrepancy Log', 'Director Cycle Briefing'],
    users: ['Project Controllers', 'Project Managers', 'PMO Teams'],
    appUrl: '#',
  },
  {
    slug: 'manpower-mobility-management',
    name: 'Manpower Mobility Management',
    category: 'Workforce Operations',
    status: 'Beta',
    availability: 'Private Beta',
    screenshot: '/products/manpower-mobility-management/dashboard.webp',
    demoUrl: '',
    summary: 'AI-powered industrial workforce readiness, crew mobilization, craft allocation, and multi-site roster intelligence for EPC megaprojects.',
    problem: 'Workforce demand, gate clearances, and mobilization data are fragmented across subcontractors and disconnected spreadsheets, causing critical path delays.',
    resolution: 'Synchronizes trade crew demand curves, HSE gate clearances, and rotation schedules across onshore yards and site workfronts.',
    features: [
      {
        title: 'Manpower S-Curve & Histograms',
        description: 'Compares planned craft mobilization histograms against actual badged site headcount by trade.',
      },
      {
        title: 'Gate Clearance & HSE Readiness',
        description: 'Tracks medical, safety induction, and trade certification expiries before crews reach site gates.',
      },
      {
        title: 'Multi-Site Crew Rostering',
        description: 'Balances rotational shift rosters and fatigue limits across fabrication yards and field installation.',
      },
      {
        title: 'Craft Shortage Early Warnings',
        description: 'Flags upcoming welder, fitter, or E&I technician deficits weeks ahead of peak workfront demand.',
      },
    ],
    inputs: ['Subcontractor Roster & Trade CSV', 'Gate Access / Badging Logs', 'HSE & Certification Matrix'],
    outputs: ['Planned vs. Actual Manpower Histogram', 'Mobilization Readiness Scorecard', 'Craft Reallocation Plan'],
    users: ['Workforce Planners', 'Site Directors', 'Operations Teams', 'Project Managers'],
    appUrl: '#',
  },
  {
    slug: 'risk-analyst-pro',
    name: 'Risk Analyst Pro',
    category: 'Risk Management',
    status: 'Beta',
    availability: 'In Development',
    screenshot: '/products/risk-analyst-pro/dashboard.webp',
    demoUrl: '',
    summary: 'Structure project risks, simulate scenarios, and turn risk registers into practical actions.',
    problem: 'Risk registers frequently become static compliance spreadsheets instead of active decision tools linked to schedule and cost.',
    resolution: 'Links qualitative risk registers to quantitative cost (EAC) and schedule float impacts so teams can prioritize mitigations by ROI.',
    features: [
      {
        title: 'Structured Risk Register Intelligence',
        description: 'Normalizes duplicate risk entries and maps causes, triggers, and owners across EPC packages.',
      },
      {
        title: 'Scenario & Sensitivity Modeling',
        description: 'Evaluates P50/P80 schedule and contingency exposure under compounding vendor or weather delays.',
      },
      {
        title: 'EAC & Contingency Impact',
        description: 'Quantifies expected monetary value (EMV) against remaining management reserve and contingency.',
      },
      {
        title: 'Mitigation Action Tracking',
        description: 'Converts high-exposure risks into time-bound owner actions with residual risk scoring.',
      },
    ],
    inputs: ['Project Risk Register (Excel/CSV)', 'Schedule Milestone Float Data', 'Cost Contingency Ledger'],
    outputs: ['Quantified Risk Exposure Matrix', 'P50/P80 Contingency Forecast', 'Prioritized Mitigation Plan'],
    users: ['Risk Engineers', 'Project Managers', 'PMO'],
    appUrl: '#',
  },
  {
    slug: 'epc-schedule-optimizer',
    name: 'EPC Schedule Optimizer',
    category: 'Project Control',
    status: 'Beta',
    availability: 'In Development',
    screenshot: '/products/epc-schedule-optimizer/dashboard.webp',
    demoUrl: '',
    summary: 'Analyze schedule logic, critical path, and sequencing opportunities for EPC execution.',
    problem: 'Complex EPC schedules with thousands of activities are difficult to audit consistently for logic gaps, open ends, and sequencing bottlenecks.',
    resolution: 'Audits schedule network integrity (DCMA-style checks) and identifies safe fast-tracking or out-of-sequence recovery paths.',
    features: [
      {
        title: 'Network Logic & DCMA Audit',
        description: 'Automatically flags missing predecessors/successors, hard constraints, excessive lags, and high-float anomalies.',
      },
      {
        title: 'Critical & Near-Critical Path Tracing',
        description: 'Isolates driving logic chains across engineering, procurement, and construction interfaces.',
      },
      {
        title: 'Sequencing & Fast-Track Discovery',
        description: 'Surfaces parallel execution opportunities where engineering deliverables or material arrivals allow overlap.',
      },
      {
        title: 'Interactive Gantt Diagnostics',
        description: 'Visualizes logic breaks and compression options for planner review before baseline updates.',
      },
    ],
    inputs: ['Primavera P6 (.xer) Network', 'Schedule Logic & Constraint Tables'],
    outputs: ['Schedule Health & Logic Audit Report', 'Critical Path Driver Chain', 'Compression & Sequencing Options'],
    users: ['Schedulers', 'Planning Engineers', 'Project Controls'],
    appUrl: '#',
  },
]
