// ─────────────────────────────────────────────────────────────
//  ALL PORTFOLIO CONTENT LIVES HERE.

// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Nozipho Ncube',
  title: 'Project Manager',
  tagline:
    'I turn complex goals into delivered results: on scope, on budget and with teams that want to work together again.',
  location: 'Pretoria, South Africa',
  email: 'zii3ncube@gmail.com',
  phone: '+27 83 408 7853',
  linkedin: 'https://www.linkedin.com/in/your-profile',
  // Put a photo in /public (e.g. /public/photo.jpg) and set photo: './photo.jpg'
  photo: null,
}

export const currentStudy = {
  degree: 'MSc in Science of Project and Program Management',
  school: 'Cavendish University',
  period: '2025 – present',
}

export const about = {
  paragraphs: [
    'I am a project manager with experience leading cross-functional teams from kickoff to handover. I am comfortable owning the plan, the budget and the conversations with stakeholders that keep both on track.',
    'I am now completing an MSc in the Science of Project and Program Management, which sharpens how I think about governance, risk, benefits realisation and portfolio-level decisions, and I bring that research mindset to live projects.',
  ],
  principles: [
    {
      title: 'Plan in the open',
      text: 'Clear scope, visible schedules and honest status reports so nobody is surprised.',
    },
    {
      title: 'Manage risk early',
      text: 'Risks are named, owned and reviewed every week, not discovered at the deadline.',
    },
    {
      title: 'Lead through people',
      text: 'Delivery depends on trust, so I keep teams and stakeholders aligned and heard.',
    },
  ],
}

// Dates are "YYYY-MM". Leave `end` as null for a current role.
export const experience = [
  {
    role: 'Project Manager',
    company: 'UNHCR',
    start: '2021-02',
    end: '2026-12',
    summary: 'Lead end-to-end delivery of multi-stakeholder projects.',
    highlights: [
      'Manage a portfolio of projects with a combined budget of R/$ XX million.',
      'Introduced weekly risk and issue reviews that cut late escalations.',
      'Report progress to the steering committee using schedule, cost and benefit measures.',
    ],
  },
  {
    role: 'Assistant Project Manager',
    company: 'Company Name',
    start: '2018-06',
    end: '2021-01',
    summary: 'Supported planning, procurement and reporting across active projects.',
    highlights: [
      'Built and maintained project schedules, budgets and resource plans.',
      'Coordinated suppliers and contractors through procurement to delivery.',
      'Prepared monthly progress and variance reports for senior management.',
    ],
  },
  {
    role: 'Project Coordinator',
    company: 'Company Name',
    start: '2016-01',
    end: '2018-05',
    summary: 'Kept project documentation, meetings and deliverables on schedule.',
    highlights: [
      'Tracked deliverables, actions and decisions across several concurrent projects.',
      'Organised workshops and stakeholder meetings with clear follow-up.',
    ],
  },
]

export const projects = [
  {
    title: 'Project Title One',
    sector: 'Sector or industry',
    role: 'Project Manager',
    budget: 'R/$ X.X million',
    duration: '14 months',
    outcome:
      'Delivered on schedule and under budget, with measurable improvement for the client. Describe the result in one or two sentences.',
    tags: ['Stakeholder management', 'Risk management', 'Budgeting'],
  },
  {
    title: 'Project Title Two',
    sector: 'Sector or industry',
    role: 'Assistant Project Manager',
    budget: 'R/$ X.X million',
    duration: '9 months',
    outcome:
      'Coordinated multiple suppliers to launch on time. Describe what changed because the project was delivered.',
    tags: ['Procurement', 'Scheduling', 'Reporting'],
  },
  {
    title: 'Project Title Three',
    sector: 'Sector or industry',
    role: 'Project Coordinator',
    budget: 'R/$ X.X million',
    duration: '6 months',
    outcome:
      'Set up the project office and reporting rhythm that later teams reused. Describe the lasting impact.',
    tags: ['PMO setup', 'Documentation', 'Quality'],
  },
]

export const skills = [
  {
    group: 'Delivery',
    items: ['Scope and schedule planning', 'Budget control', 'Risk and issue management', 'Change control', 'Benefits tracking'],
  },
  {
    group: 'Leadership',
    items: ['Stakeholder engagement', 'Team leadership', 'Negotiation', 'Facilitation', 'Executive reporting'],
  },
  {
    group: 'Methods and tools',
    items: ['Agile and Scrum', 'Waterfall', 'Microsoft Project', 'Excel', 'Jira', 'Power BI'],
  },
]

export const education = [
  {
    title: currentStudy.degree,
    place: currentStudy.school,
    period: currentStudy.period,
    note: 'Research and coursework in governance, program delivery and project performance.',
  },
  {
    title: 'Bachelor’s degree title',
    place: 'University Name',
    period: '2012 – 2015',
    note: 'Add a line about focus area or honours.',
  },
]

export const certifications = [
  { name: 'Certification name', issuer: 'Issuing body', year: '2022' },
  { name: 'Certification name', issuer: 'Issuing body', year: '2020' },
  { name: 'Certification name', issuer: 'Issuing body', year: '2018' },
]
