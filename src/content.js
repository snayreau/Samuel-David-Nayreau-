// ─────────────────────────────────────────────────────────────
// All site copy lives here. Edit this file to change any text —
// no need to touch the components.
// Facts sourced from Sam's resume + LinkedIn profile export.
// ─────────────────────────────────────────────────────────────

export const IDENTITY = {
  name: 'Samuel-David Nayreau',
  firstName: 'Samuel-David',
  initials: 'SDN',
  role: 'Innovation & Transformation Leader',
  value:
    'I help organizations and communities grow through technology, innovation, and strategic capacity building — and I put AI and data to work on Africa’s hardest development challenges.',
  email: 'snayreau@gmail.com',
  linkedin: 'https://www.linkedin.com/in/samuel-david-nayreau-26845919b',
  location: 'Monrovia, Liberia',
  portrait: '/portrait.jpg',
  openTo:
    'Currently open to consulting mandates, growth assignments, and leadership roles in digital transformation, business strategy, and social entrepreneurship.',
}

// Contact form delivery (Web3Forms).
// Paste the access key from your Web3Forms dashboard below and the form
// starts delivering straight to your inbox. While it's empty the form
// falls back to opening the visitor's own email client.
// The access key is public by design — it only permits sending to the
// address you verified. Never put an email password or API secret here.
export const FORM_ACCESS_KEY = '8d1ac798-3e43-48ae-ad8d-4a36cae4d068'
export const FORM_ENDPOINT = 'https://api.web3forms.com/submit'

// Verified brand colors (Orange #FF7900 and AIESEC #037EF3 confirmed
// against published brand palettes; WEF blue #0074C7; TED red #EB0028).
export const BRANDS = {
  orange: '#FF7900',
  tedx: '#EB0028',
  aiesec: '#037EF3',
  wef: '#0074C7',
  carter: '#2E7DD1',
  psi: '#0072CE',
  google: '#4285F4',
  mckinsey: '#2251FF',
  katalyst: '#ffb547',
  opensource: '#a78bfa',
  aquaguard: '#38e1ff',
  eco: '#3fbf7f',
  sns: '#93a1b8',
}

// Personal, collated numbers — no single organization owns a spot.
export const STATS = [
  { value: '7+', label: 'years of experience' },
  { value: '10,000+', label: 'people reached through my initiatives' },
  { value: '30+', label: 'startups & SMEs supported' },
  { value: '3', label: 'ventures founded' },
]

// Organizations I have actually WORKED with (no cert programs here).
// Drop a real logo at public/logos/<slug>.png and it replaces the wordmark.
export const EMPLOYERS = [
  { slug: 'odc', name: 'Orange Digital Center', color: BRANDS.orange },
  { slug: 'tedx', name: 'TEDxSinkor', color: BRANDS.tedx },
  { slug: 'shapers', name: 'Global Shapers', color: BRANDS.wef },
  { slug: 'aiesec', name: 'AIESEC', color: BRANDS.aiesec },
  { slug: 'carter', name: 'The Carter Center', color: BRANDS.carter },
  { slug: 'psi', name: 'PSI', color: BRANDS.psi },
  { slug: 'ecovironment', name: 'Ecovironment', color: BRANDS.eco },
  { slug: 'sns', name: 'SNS Company', color: BRANDS.sns },
]

// Globe: home + the headquarters of organizations I've actually worked with.
export const HOME_POINT = { lat: 6.31, lon: -10.8, name: 'Monrovia' }

export const ARCS = [
  { name: 'Orange — Paris', to: [48.86, 2.35], color: BRANDS.orange },
  { name: 'WEF — Geneva', to: [46.2, 6.14], color: BRANDS.wef },
  { name: 'TED — Vancouver', to: [49.28, -123.12], color: BRANDS.tedx },
  { name: 'AIESEC — Rotterdam', to: [51.92, 4.48], color: BRANDS.aiesec },
  { name: 'Carter Center — Atlanta', to: [33.75, -84.39], color: BRANDS.carter },
  { name: 'PSI — Washington DC', to: [38.9, -77.04], color: BRANDS.psi },
  { name: 'Ecovironment — Freetown', to: [8.47, -13.23], color: BRANDS.eco },
]

export const GLOBE_COPY = {
  kicker: 'Rooted in Monrovia. Connected to the world.',
  heading: 'One home base. A global ecosystem.',
  text: 'Every line starts in Monrovia — and lands at the headquarters of an organization I’ve worked with: Orange in Paris, the World Economic Forum in Geneva, TED in Vancouver, AIESEC in Rotterdam, The Carter Center in Atlanta, PSI in Washington, DC, and Ecovironment in Freetown. Drag the globe.',
}

// Services — what I actually do for clients and partners.
export const SERVICES = [
  {
    num: '01',
    title: 'Innovation Program Design & Delivery',
    text: 'I build and run the machinery of innovation — accelerators, bootcamps, national competitions — from concept, budget, and KPIs through delivery and impact reporting.',
    deliverables: [
      'Accelerator & incubator program design',
      'National competition management, end to end',
      'Cohort curriculum & mentorship structures',
      'Impact measurement & stakeholder reporting',
    ],
    proof: 'Recent programming reached 3,000+ people in a single year.',
  },
  {
    num: '02',
    title: 'Business Strategy & Digital Transformation',
    text: 'Through Katalyst Consulting I help SMEs and social enterprises grow: growth strategy, operational optimization, financial modeling, and the digital tools to match.',
    deliverables: [
      'Business-growth strategy & market expansion',
      'Operational & financial modeling',
      'Digital workflow & cloud tool adoption',
      'Data-driven performance reporting',
    ],
    proof: 'Client efficiency and lead generation lifted by 30% across 20+ engagements.',
  },
  {
    num: '03',
    title: 'Project Management & Delivery',
    text: 'Years of running complex, multi-stakeholder projects — national campaigns, forums, and events — with agile teams, tight budgets, and measurable outcomes.',
    deliverables: [
      'End-to-end project planning & execution',
      'Agile team leadership & resource allocation',
      'Budgeting, logistics & risk management',
      'Monitoring, evaluation & lessons-learned reporting',
    ],
    proof: 'Led Global Money Week nationally (5,000+ reached), served as deputy lead on the National YouthSpeak Forum, and delivered 20+ programs and events.',
  },
  {
    num: '04',
    title: 'Partnerships & Ecosystem Development',
    text: 'I connect corporates, UN agencies, governments, and communities into working coalitions — and turn stakeholder maps into signed collaborations.',
    deliverables: [
      'Partnership strategy & institutional engagement',
      'Sponsorship & resource mobilization',
      'Coalition building & governance',
      'Stakeholder communication & reporting',
    ],
    proof: 'Partnerships driven with UNDP, UN Women, JA Africa, She-CAN, UNIPOD, the International Bank of Liberia, and ECOWAS Radio.',
  },
  {
    num: '05',
    title: 'Technology Services',
    text: 'A certified cloud architect who still ships: websites, cloud infrastructure, and open-source prototypes that solve real problems.',
    deliverables: [
      'Web development & website operations',
      'Cloud architecture (Google Cloud certified)',
      'Open-source & embedded-IoT prototyping',
      'Technical support & systems administration',
    ],
    proof: 'Google Cloud Professional Cloud Architect; 3 open-source proofs of concept shipped through OpenSource Team Liberia.',
  },
  {
    num: '06',
    title: 'Training, Mentorship & Facilitation',
    text: 'Workshops, founder mentorship, and capacity building that stick — for startups, students, and teams.',
    deliverables: [
      'Founder & startup mentorship',
      'Workshop design & facilitation',
      'Team capacity building & leadership development',
      'Digital skills & financial literacy training',
    ],
    proof: '5,000+ learners served; 40+ volunteers mentored into Liberia’s next generation of tech leaders.',
  },
  {
    num: '07',
    title: 'Organizational Development & Governance',
    text: 'Helping organizations strengthen their structures, governance systems, operational processes, policies, performance frameworks, and institutional capacity.',
    deliverables: [
      'Governance systems & compliance frameworks',
      'Operational process & policy design',
      'Performance frameworks & internal controls',
      'Institutional capacity & sustainability planning',
    ],
    proof: 'National governance experience as AIESEC’s Country Internal Auditor (ECB Chair) — audits, compliance, and internal controls across every branch in Liberia.',
  },
  {
    num: '08',
    title: 'Research, Monitoring, Evaluation & Impact',
    text: 'Supporting organizations with research, data collection, M&E frameworks, impact measurement, program evaluation, reporting, and learning documentation.',
    deliverables: [
      'Research design & field data collection',
      'M&E frameworks & impact measurement',
      'Program evaluation & quality control',
      'Reporting & learning documentation',
    ],
    proof: 'Nationwide sustainability research in Sierra Leone; M&E for national campaigns with PSI; impact reporting across programs reaching 3,000+ people a year.',
  },
  {
    num: '09',
    title: 'Communications, Engagement & Advocacy',
    text: 'Developing strategic communications, stakeholder and community engagement, outreach campaigns, advocacy initiatives, and digital engagement strategies.',
    deliverables: [
      'Strategic communications & campaign design',
      'Stakeholder & community engagement',
      'Advocacy initiatives & coalition building',
      'Digital engagement & social media strategy',
    ],
    proof: 'Digital engagement across three TEDx events; social campaigns for the Global Shapers; youth mental-health advocacy with The Carter Center; national radio outreach with ECOWAS Radio.',
  },
]

// Professional experience — with growth tracks where I rose through roles.
export const WORK = [
  {
    org: 'Orange Digital Center Liberia',
    period: '2023 — Present',
    color: BRANDS.orange,
    track: [
      { role: 'Programs Associate', period: 'Mar 2023 — Jun 2025' },
      { role: 'Orange Fab Associate', period: 'Jul 2025 — Present' },
    ],
    photo: '/photos/work-odc.jpg',
    context:
      'Liberia’s flagship digital hub: a startup accelerator (Orange Fab), a free coding school, and a digital fabrication lab under one roof. I started on programs and operations — and grew into leading startup support in the accelerator.',
    points: [
      'Serve as Principal Deputy of the center — holding full operational continuity across ODC and its Clubs during leadership transitions, with primary accountability.',
      'Coordinate personalized mentorship and business-development workshops for 10+ early-stage startups, from business models to investment readiness.',
      'Facilitate founder access to Orange Group partners, investors, and ecosystem resources.',
      'Help run national programming end to end — including the Orange Summer Challenge, where 2025 drew a record 408 applications.',
      'Support digital training programs that have served 5,000+ learners and entrepreneurs.',
    ],
    impact:
      'Impact: 3,035 people reached through 2025 programming, with female participation climbing from 33.5% to 39.6%.',
  },
  {
    org: 'Population Services International',
    period: '2024',
    color: BRANDS.psi,
    track: [{ role: 'Partnership Assistant', period: 'Jul — Dec 2024' }],
    context:
      'A joint PSI × Orange Digital Center push to improve sanitation and public health through youth-led innovation.',
    points: [
      'Coordinated the Marketing Campaign Ideas Competition and Makerthon — planning, logistics, and cross-sector stakeholder engagement.',
      'Monitored and evaluated impact to strengthen future programming.',
    ],
    impact:
      'Impact: 2 national innovation events that drew 300+ submissions and engaged youth, startups, and SMEs nationwide.',
  },
  {
    org: 'Ecovironment',
    period: '2024 · Sierra Leone',
    color: BRANDS.eco,
    track: [{ role: 'Sustainability Consultant', period: 'Jan — Mar 2024' }],
    context:
      'A green startup reimagining plastic recycling for Sierra Leone’s circular economy. I supported data-driven environmental research for a nationwide recycling initiative.',
    points: [
      'Supervised the sustainable survey team’s daily field execution and ethics compliance.',
      'Implemented quality-control systems that validated national sustainability data.',
    ],
    impact: 'Impact: field insights translated into actionable policy recommendations.',
  },
  {
    org: 'SNS Company',
    period: '2022',
    color: BRANDS.sns,
    track: [{ role: 'IT Intern', period: 'Jun — Nov 2022' }],
    context:
      'An e-commerce and money-remittance firm — my first commercial proving ground in databases, web operations, and sales.',
    points: [
      'Managed inventory databases and led a database conversion to JSON, speeding up site updates.',
    ],
    impact: 'Impact: data-driven optimizations that helped increase online sales by 40%.',
  },
]

// Leadership & community — same growth-track treatment.
export const COMMUNITY = [
  {
    org: 'WEF Global Shapers — Monrovia Hub',
    period: '2023 — Present',
    color: BRANDS.wef,
    photo: '/photos/work-shapers.jpg',
    track: [
      { role: 'Impact Officer', period: 'Oct 2023 — May 2024' },
      { role: 'Vice Curator', period: 'Jun 2024 — Jun 2025' },
      { role: 'Curator', period: 'Jul 2025 — Present' },
    ],
    context:
      'Three years, three roles, one hub. I joined as a volunteer, was trusted with the deputy seat within a year, and now lead the Monrovia Hub of the World Economic Forum’s Global Shapers Community.',
    points: [
      'Spearhead the Hub’s annual strategic plan and impact agenda across the WEF’s youth impact areas.',
      'Lead and mentor 10+ young professionals, fostering collaboration and accountability.',
      'Oversee project implementation and partnerships that scale youth-led initiatives.',
    ],
    impact: 'Impact: a strategy-led hub connecting public, private, and civil-society stakeholders.',
  },
  {
    org: 'AIESEC in Liberia',
    period: '2020 — 2025',
    color: BRANDS.aiesec,
    track: [
      { role: 'Expansion Manager', period: 'Sep 2020 — Jan 2022' },
      { role: 'Founding Branch Manager, Airfield', period: 'Jan 2022 — Feb 2024' },
      { role: 'Country Internal Auditor · ECB Chair', period: 'Sep 2024 — Sep 2025' },
    ],
    context:
      'Five years from expansion strategist to national governance: I established a new university branch, ran it as founding manager, then audited and strengthened operations across every branch in the country.',
    points: [
      'Led the national expansion that established AIESEC in BlueCrest (now Airfield).',
      'Recruited and trained the branch’s core team; facilitated 25+ regional exchanges.',
      'As ECB Chair, ensured compliance with global standards through audits and performance reviews.',
    ],
    impact: 'Impact: a durable institution — and national-level governance experience across an entire country entity.',
  },
  {
    org: 'TEDxSinkor (TED Conferences)',
    period: '2022 — Present',
    color: BRANDS.tedx,
    photo: '/photos/work-tedx.jpg',
    track: [{ role: 'Business Development & Partnerships Manager', period: 'Aug 2022 — Present' }],
    context:
      'An independently organized TED initiative spreading ideas worth acting on in Liberia.',
    points: [
      'Designed partnership and sales strategies across three TEDxSinkor events.',
      'Managed four teams and curated experiences for 40+ TED enthusiasts.',
    ],
    impact: 'Impact: a thriving community of 50+ active members.',
  },
  {
    org: 'The Carter Center — Youth Mental Health Secretariat',
    period: '2023 — 2025',
    color: BRANDS.carter,
    track: [{ role: 'Coordinator', period: 'Oct 2023 — Jul 2025' }],
    context:
      'A coalition of youth organizations advancing mental-health advocacy across Liberia.',
    points: [
      'Represented AIESEC in Liberia and led coalition coordination.',
      'Managed stakeholder engagement across participating organizations.',
    ],
    impact: 'Impact: youth-led advocacy with national reach.',
  },
]

// Ventures — the things I own and build.
export const VENTURES = [
  {
    name: 'AquaGuard LLC',
    photo: '/photos/venture-aquaguard.jpg',
    role: 'Managing Partner',
    period: 'Nov 2024 — Present',
    color: BRANDS.aquaguard,
    badge: 'Winner — Orange Summer Challenge, Tech-for-Impact 2024',
    featured: true,
    text: 'AquaGuard started as a water-quality prototype blending open-source tech with sustainable practices — and won the national Tech-for-Impact title with $1,000 in seed funding. Today it’s a company: an OpenSource Team Liberia subsidiary with a volunteer team and one mission — sustainable water solutions for the people who need them most.',
    points: [
      'Designed and led the team behind the winning proof-of-concept.',
      'Secured $1,000 in seed funding at the Tech-for-Impact competition.',
      'Recruited and onboarded a volunteer team to scale the venture.',
    ],
  },
  {
    name: 'Katalyst Consulting Services LLC',
    photo: '/photos/venture-katalyst.jpg',
    role: 'Managing Partner & Founder · Senior Principal',
    period: 'Aug 2024 — Present',
    color: BRANDS.katalyst,
    badge: 'Strategy for the underserved',
    text: 'Liberian SMEs and social enterprises rarely get access to serious strategy work — Katalyst exists to change that. Advisory, digital transformation, and business-growth solutions with measurable results.',
    points: [
      'Growth strategies across finance, HR, and technology for 20+ engagements.',
      'Digital tools and cloud solutions that streamline client operations.',
      'Intern mentorship building Liberia’s advisory talent pipeline.',
    ],
  },
  {
    name: 'OpenSource Team Liberia',
    photo: '/photos/venture-opensource.jpg',
    role: 'Founder & Chief Empowerment Officer',
    period: 'Jun 2023 — Present',
    color: BRANDS.opensource,
    badge: 'Open source for the digital divide',
    text: 'A community-driven platform empowering local tech talent to build impact-driven solutions. Open tools, open knowledge, open doors.',
    points: [
      '3 open-source proofs of concept: health, water, and accessibility for visually impaired youth.',
      '40+ volunteers recruited and mentored into a tech-leadership pipeline.',
      'Collaborations with TEDx, AIESEC, and Orange Digital Center — reach up 30%.',
    ],
  },
]

// First-person journey — each year hands off to the next.
export const TIMELINE = [
  {
    year: '2020',
    text: 'I join AIESEC and lead national expansion — establishing AIESEC in BlueCrest and discovering I’d rather build institutions than join them.',
  },
  {
    year: '2022',
    text: 'I earn my Professional Diploma in Information Technology, take over as founding Branch Manager, join TEDxSinkor, help lift online sales 40% at SNS — and lead a financial-literacy campaign that reaches 5,000+ people.',
  },
  {
    year: '2023',
    text: 'I go all-in on ecosystems: founding OpenSource Team Liberia, joining Orange Digital Center, becoming a Google Cloud certified Professional Cloud Architect, and joining the Global Shapers.',
  },
  {
    year: '2024',
    text: 'The founder year. I launch Katalyst Consulting, win Tech-for-Impact with AquaGuard and incorporate it as an LLC, run national health-innovation campaigns with PSI, and consult on circular economy in Sierra Leone.',
  },
  {
    year: '2025',
    text: 'The ecosystem trusts me with more: Curator of the WEF Global Shapers Monrovia Hub, Orange Fab Associate driving a record 408-application Orange Summer Challenge.',
  },
  {
    year: '2026',
    text: 'I’m studying Business Analytics & AI (MBA) — aiming AI and data at Africa’s hardest development problems.',
  },
]

export const STORY = [
  'I began as a youth leader who believed change comes through action — establishing AIESEC branches, leading community programs, and managing national partnerships with TEDx, Orange Digital Center, and the Global Shapers Community.',
  'Today I’m a social entrepreneur and consultant helping organizations and communities across Liberia grow through technology, innovation, and strategic capacity building. My work blends advisory experience with open-source innovation and sustainable development.',
  'Across initiatives, I’ve led projects that engaged 10,000+ youth and professionals and supported 30+ startups and SMEs — with measurable outcomes in economic inclusion, social impact, and digital literacy. Guided by excellence, diversity, sustainability, and collaboration, I’m building resilient ecosystems that connect people, purpose, and progress.',
]

export const EDUCATION = [
  {
    name: 'MBA — Business Analytics & Artificial Intelligence',
    org: 'Rushford Business School',
    note: 'in progress',
  },
  {
    name: 'Professional Diploma — Information Technology',
    org: 'BlueCrest University College',
    note: '2019 — 2022',
  },
]

export const CERTIFICATIONS = [
  { name: 'Professional Cloud Architect', org: 'Google Cloud Certified', note: '2023', color: BRANDS.google },
  { name: 'McKinsey Forward Program', org: 'McKinsey & Company', note: '2023', color: BRANDS.mckinsey },
  { name: 'Green Digital Skills', org: 'INCO Academy', note: '2023', color: BRANDS.eco },
  { name: 'Soft Skills Training', org: 'Jobberman', note: '2021', color: BRANDS.sns },
]
