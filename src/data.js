/**
 * Akinsub Nigeria Limited — content and photography.
 *
 * All copy and images come from the existing Akinsub repository
 * (github.com/Lordrogba247/Akinsub). Images are referenced from that
 * repo via raw GitHub URLs so this repo stays text-only and pushable
 * through text-only routes; every URL below was verified to return
 * 200 image/png with Access-Control-Allow-Origin: * (canvas-safe).
 */
const RAW = 'https://raw.githubusercontent.com/Lordrogba247/Akinsub/main'
const asset = (path) => `${RAW}/src/assets/${path}`

export const LOGO = asset('heroimg/logo1.png') // colour logo, for light surfaces
export const LOGO_WHITE = asset('heroimg/logo2.png') // white logo, for navy surfaces
export const FAVICON = `${RAW}/public/favicon.png`

export const PHOTOS = {
  hero: asset('heroimg/9.png'), // finished stainless steel pipework
  welding: asset('heroimg/8.png'), // engineers welding, AKINSUB vest visible
  team: asset('abimg/1.png'), // engineers inspecting equipment
  harness: asset('abimg/2.png'), // technician in safety harness
  piping: asset('abimg/3.png'), // technician on industrial piping
  heroBg: asset('heroimg/herobg.png'),
}

export const CLIENTS = [
  {
    name: 'Olam Agri',
    detail: 'OLAM GRAINS — Ilorin, Kwara State, Nigeria',
    logo: asset('heroimg/cl1.png'),
  },
  {
    name: 'BB Lomé SA',
    detail: 'BB LOME SA — Togo',
    logo: asset('heroimg/cl2.png'),
  },
]

/** Exact six services from the Akinsub repo (Services page copy). */
export const SERVICES = [
  {
    n: '01',
    title: 'Pipe fitting & welding',
    headline: 'Accurate connections, reliable performance',
    text: 'Pipe fitting and welding support for industrial and commercial systems, shaped around your project requirements. We bring careful planning and attention to detail to every connection.',
    points: ['Pipe routing and fit-up', 'Welding and joint preparation', 'On-site installation support'],
    img: asset('serimg/1.png'),
    alt: 'Akinsub pipe fitting and welding work on site',
    hue: 'linear-gradient(160deg,#0a2a5e,#002868 60%,#001a45)',
  },
  {
    n: '02',
    title: 'Metal fabrication',
    headline: 'Practical solutions, made to fit',
    text: 'Fabrication support for the metalwork your project needs. Our team works with you to understand the required dimensions, application and installation environment.',
    points: ['Project-specific metalwork', 'Fabricated supports and assemblies', 'Workshop and site coordination'],
    img: asset('serimg/2.png'),
    alt: 'Metal fabrication work by the Akinsub team',
    hue: 'linear-gradient(160deg,#14532d,#0e3d21 60%,#082a16)',
  },
  {
    n: '03',
    title: 'Industrial installation',
    headline: 'From equipment to operation',
    text: 'Coordinated installation services for industrial environments. We focus on safe working practices, efficient execution and close collaboration with your project team.',
    points: ['Equipment positioning and installation', 'System integration support', 'Installation planning and coordination'],
    img: asset('serimg/3.png'),
    alt: 'Industrial equipment installation in progress',
    hue: 'linear-gradient(160deg,#0d3a82,#0a2a5e 60%,#001a45)',
  },
  {
    n: '04',
    title: 'Fabrication & installation',
    headline: 'One coordinated approach',
    text: 'Bring fabrication and installation together with a team that understands your goals. We help translate your requirements into practical, high-quality results on site.',
    points: ['Fabrication to project requirements', 'Assembly and on-site fitting', 'Coordinated project delivery'],
    img: asset('serimg/4.png'),
    alt: 'Fabricated steelwork being fitted on site',
    hue: 'linear-gradient(160deg,#1a7f3c,#14532d 60%,#0b2e1a)',
  },
  {
    n: '05',
    title: 'HVAC & duct work',
    headline: 'Better environments, thoughtfully delivered',
    text: 'Fabrication and installation support for HVAC and duct work in commercial and industrial spaces, with careful consideration for your site and system requirements.',
    points: ['Duct fabrication and installation', 'HVAC installation support', 'Site measurement and coordination'],
    img: asset('serimg/5.png'),
    alt: 'HVAC duct work fabricated and installed by Akinsub',
    hue: 'linear-gradient(160deg,#123b7d,#0a2a5e 60%,#001233)',
  },
  {
    n: '06',
    title: 'Fire protection service',
    headline: 'Safety at the heart of your project',
    text: 'Fire protection installation support tailored to your facility’s requirements. We work closely with your project team to understand the scope and the applicable safety needs.',
    points: ['Fire protection pipework support', 'System installation coordination', 'Safety-focused site execution'],
    img: asset('serimg/6.png'),
    alt: 'Fire protection pipework installation',
    hue: 'linear-gradient(160deg,#7a2d12,#4a1c08 60%,#2c1004)',
  },
]

/** The 12 real project photographs from the repo (no captions existed there). */
export const PROJECTS = Array.from({ length: 12 }, (_, i) => ({
  n: String(i + 1).padStart(2, '0'),
  title: `Project ${String(i + 1).padStart(2, '0')}`,
  img: asset(`projimg/${i + 1}.png`),
  alt: `Akinsub industrial engineering project photograph ${i + 1}`,
}))

/**
 * Company documents. Links are intentionally empty for now: the owner
 * will add the approved document URLs later. Paste a URL into `url`
 * and the button becomes a live download automatically.
 */
export const DOCUMENTS = [
  {
    title: 'Work Manual',
    text: 'A guide to working methods, project procedures and day-to-day site practices.',
    url: '',
  },
  {
    title: 'Health and Safety',
    text: 'Our approach to safe working, risk awareness and site responsibilities.',
    url: '',
  },
  {
    title: 'Quality Assurance',
    text: 'A reference for quality processes, checks and project delivery standards.',
    url: '',
  },
  {
    title: 'Company Policy',
    text: 'Company principles, responsibilities and working policies.',
    url: '',
  },
]

export const CONTACT = {
  email: 'akinsubnigeria@gmail.com',
  phones: [
    { display: '08039103016', href: 'tel:+2348039103016' },
    { display: '08066413338', href: 'tel:+2348066413338' },
  ],
  address: 'No 12 Akinlolu Street, Abiola Way, Ring-road, Ibadan, Oyo State, Nigeria',
}

export const APPROACH = [
  { title: 'Safety first', text: 'Strict safety standards guide how we work.' },
  {
    title: 'Quality in every detail',
    text: 'Modern tools and teamwork support high-quality results.',
  },
  {
    title: 'Built around your goals',
    text: 'We work closely with you to understand your needs, timeline and budget.',
  },
]

export const GOALS = [
  { title: 'Efficiency', text: 'Practical solutions that respect your time and budget.' },
  { title: 'Safety', text: 'Strict standards and responsible work on every project.' },
  {
    title: 'Customer satisfaction',
    text: 'Close collaboration, from understanding your needs to delivery.',
  },
]
