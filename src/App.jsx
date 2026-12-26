import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import useReveal from './hooks/useReveal.js'
import { Link } from './nav.js'
import {
  APPROACH,
  CLIENTS,
  CONTACT,
  DOCUMENTS,
  GOALS,
  LOGO_WHITE,
  PHOTOS,
  PROJECTS,
  SERVICES,
} from './data.js'
import HeroParallax from './components/HeroParallax.jsx'
import BeforeAfter from './components/BeforeAfter.jsx'
import ImageAccordion from './components/ImageAccordion.jsx'
import ExplodedView from './components/ExplodedView.jsx'
import LiquidDistortion from './components/LiquidDistortion.jsx'
import SpiralGallery from './components/SpiralGallery.jsx'
import ParticlePortrait from './components/ParticlePortrait.jsx'
import AsciiAnimation from './components/AsciiAnimation.jsx'
import DitherExplosion from './components/DitherExplosion.jsx'
import VenomButton from './components/VenomButton.jsx'
import Stats from './components/Stats.jsx'
import { PrivacyPage, TermsPage } from './components/LegalPages.jsx'

const YEAR = new Date().getFullYear()

const NAV = [
  ['Home', '/'],
  ['Projects', '/projects'],
  ['Services', '/services'],
  ['About us', '/about'],
  ['Downloads', '/downloads'],
]

const META = {
  '/': [
    'Akinsub Nigeria Limited — Engineering Solutions Built Around You',
    'Akinsub Nigeria Limited, Ibadan: pipe fitting and welding, metal fabrication, industrial installation, HVAC and duct work, and fire protection for industrial and commercial projects.',
  ],
  '/projects': [
    'Projects — Akinsub Nigeria Limited',
    'Akinsub Nigeria Limited project photographs: industrial installation, fabrication and pipework delivered for clients in Nigeria and Togo.',
  ],
  '/services': [
    'Services — Akinsub Nigeria Limited',
    'Pipe fitting and welding, metal fabrication, industrial installation, fabrication and installation, HVAC and duct work, and fire protection services from Akinsub Nigeria Limited.',
  ],
  '/about': [
    'About us — Akinsub Nigeria Limited',
    'About Akinsub Nigeria Ltd.: people, precision and practical engineering. Trusted by Olam Grains, Ilorin and BB Lomé SA, Togo.',
  ],
  '/downloads': [
    'Downloads — Akinsub Nigeria Limited',
    'Akinsub Nigeria Limited company documentation: work manual, health and safety, quality assurance and company policy.',
  ],
  '/terms': [
    'Terms of use — Akinsub Nigeria Limited',
    'Terms of use for the Akinsub Nigeria Limited website: guidance for using the website, its content and our services.',
  ],
  '/privacy': [
    'Privacy policy — Akinsub Nigeria Limited',
    'Privacy policy for Akinsub Nigeria Limited: how enquiry and personal information is collected, used and protected.',
  ],
  '/get-in-touch': [
    'Get in touch — Akinsub Nigeria Limited',
    'Contact Akinsub Nigeria Limited, No 12 Akinlolu Street, Abiola Way, Ring-road, Ibadan. Email akinsubnigeria@gmail.com or call 08039103016.',
  ],
}

/** Lock page scroll while an overlay is open; restore prior values on close/unmount. */
function useScrollLock(locked) {
  useEffect(() => {
    if (!locked) return undefined
    const html = document.documentElement
    const body = document.body
    const prev = {
      htmlOverflow: html.style.overflow,
      bodyOverflow: body.style.overflow,
      htmlOverscroll: html.style.overscrollBehavior,
      bodyOverscroll: body.style.overscrollBehavior,
      bodyPaddingRight: body.style.paddingRight,
    }
    const scrollbar = window.innerWidth - html.clientWidth
    html.style.overflow = 'hidden'
    body.style.overflow = 'hidden'
    html.style.overscrollBehavior = 'none'
    body.style.overscrollBehavior = 'none'
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`
    return () => {
      html.style.overflow = prev.htmlOverflow
      body.style.overflow = prev.bodyOverflow
      html.style.overscrollBehavior = prev.htmlOverscroll
      body.style.overscrollBehavior = prev.bodyOverscroll
      body.style.paddingRight = prev.bodyPaddingRight
    }
  }, [locked])
}

function Nav({ route }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useScrollLock(open)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const onResize = () => window.innerWidth > 720 && setOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])
  const solid = scrolled || route !== '/'
  return (
    <nav className={`nav${solid ? ' scrolled' : ''}`}>
      <Link className="nav-logo" to="/" onClick={() => setOpen(false)} aria-label="Akinsub Nigeria Limited, home">
        <img src={LOGO_WHITE} alt="Akinsub Nigeria Limited" />
      </Link>
      <button
        className="nav-burger"
        aria-label="Toggle menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span /><span /><span />
      </button>
      <div className={`nav-links${open ? ' open' : ''}`}>
        {NAV.map(([label, href]) => (
          <Link
            key={href}
            to={href}
            className={route === href ? 'active' : undefined}
            onClick={() => setOpen(false)}
          >
            {label}
          </Link>
        ))}
        <Link className="nav-cta" to="/get-in-touch" onClick={() => setOpen(false)}>
          Get in touch
        </Link>
      </div>
    </nav>
  )
}

function Marquee() {
  const items = SERVICES.map((s) => s.title)
  const row = [...items, ...items]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row.map((t, i) => (
          <span key={i}>{t} <i>◆</i></span>
        ))}
      </div>
    </div>
  )
}

function Clients() {
  return (
    <section className="clients" aria-label="Trusted by">
      <div className="wrap clients-inner reveal">
        <p className="clients-label">Trusted by</p>
        <ul className="clients-list">
          {CLIENTS.map((c) => (
            <li key={c.name}>
              <img src={c.logo} alt={`${c.name} logo`} loading="lazy" />
              <span>{c.detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Approach() {
  return (
    <section className="section approach-section" id="approach">
      <div className="wrap">
        <p className="eyebrow reveal">Our approach</p>
        <h2 className="section-title reveal">
          Good work starts with <em>the right priorities</em>
        </h2>
        <div className="approach-grid">
          {APPROACH.map((a, i) => (
            <article className="approach-card reveal" key={a.title}>
              <span className="approach-num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </article>
          ))}
        </div>
        <div className="approach-photos reveal">
          <img src={PHOTOS.harness} alt="Akinsub technician in a safety harness working at a plant" loading="lazy" />
          <img src={PHOTOS.piping} alt="Akinsub technician working on industrial piping" loading="lazy" />
        </div>
      </div>
    </section>
  )
}

function Downloads({ compact = false, hideHeading = false }) {
  return (
    <section className="section downloads-section" id="downloads">
      <div className="wrap">
        {!hideHeading && (
          <>
            <p className="eyebrow reveal">Our standards, documented</p>
            <h2 className="section-title reveal">
              The standards <em>behind our work</em>
            </h2>
          </>
        )}
        <p className="section-lede reveal">
          Explore our work manual, health and safety, quality assurance
          and company policy documentation.
          {!compact &&
            ' Document files and approved versions are awaiting upload, contact us for a current copy.'}
        </p>
        <div className="downloads-grid">
          {DOCUMENTS.map((doc) => (
            <article className="download-card reveal" key={doc.title}>
              <h3>{doc.title}</h3>
              <p>{doc.text}</p>
              {doc.url ? (
                <a className="download-btn" href={doc.url} target="_blank" rel="noopener noreferrer" download>
                  Download PDF ↓
                </a>
              ) : (
                <>
                  <span className="download-status">Coming soon</span>
                  <button type="button" className="download-btn is-disabled" disabled aria-disabled="true">
                    Download PDF ↓
                  </button>
                </>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ContactCta() {
  return (
    <section className="section contact-section" id="contact">
      <div className="wrap contact-inner">
        <p className="eyebrow reveal">Start a project</p>
        <h2 className="section-title reveal">
          Have a project <em>in mind?</em>
        </h2>
        <p className="section-lede reveal">
          Tell us what you need, and our team will discuss the right
          approach, scope and next steps for your project.
        </p>
        <div className="reveal">
          <VenomButton href="/get-in-touch">Get in touch</VenomButton>
        </div>
        <p className="contact-meta reveal">
          {CONTACT.address} · {CONTACT.phones.map((p) => p.display).join(' · ')} ·{' '}
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        </p>
      </div>
    </section>
  )
}

function Home() {
  return (
    <>
      <HeroParallax />
      <Marquee />
      <Clients />
      <BeforeAfter />
      <ImageAccordion />
      <Stats />
      <ExplodedView />
      <LiquidDistortion />
      <ParticlePortrait />
      <SpiralGallery />
      <Approach />
      <AsciiAnimation />
      <DitherExplosion />
      <Downloads compact />
      <ContactCta />
    </>
  )
}

function PageHero({ eyebrow, title, lede }) {
  return (
    <header className="page-hero">
      <div className="wrap">
        <p className="eyebrow eyebrow-light reveal">{eyebrow}</p>
        <h1 className="reveal">{title}</h1>
        {lede && <p className="page-hero-lede reveal">{lede}</p>}
      </div>
    </header>
  )
}

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industrial engineering services / Contractor"
        title={<>Technical expertise, <em>practical solutions</em></>}
        lede="Engineering and technical services for your industrial and commercial projects."
      />
      <section className="section">
        <div className="wrap service-rows">
          {SERVICES.map((s, i) => (
            <article className={`service-row reveal${i % 2 ? ' flip' : ''}`} key={s.title}>
              <img src={s.img} alt={s.alt} loading="lazy" />
              <div>
                <p className="eyebrow">{s.n} · {s.title}</p>
                <h2>{s.headline}</h2>
                <p className="body-copy">{s.text}</p>
                <ul className="point-list">
                  {s.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <Link className="btn btn-gold" to="/get-in-touch">Get in touch</Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <ContactCta />
    </>
  )
}

function ProjectsPage() {
  const [selected, setSelected] = useState(null)
  useScrollLock(Boolean(selected))
  useEffect(() => {
    if (!selected) return undefined
    const onKey = (e) => e.key === 'Escape' && setSelected(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selected])
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title={<>Our work <em>in pictures</em></>}
        lede="See our work in action, from fabrication and fit-up to finished installation."
      />
      <section className="section">
        <div className="wrap project-grid">
          {PROJECTS.map((p) => (
            <figure className="project-card reveal" key={p.n}>
              <button type="button" onClick={() => setSelected(p)} aria-label={`Enlarge ${p.title} photograph`}>
                <img src={p.img} alt={p.alt} loading="lazy" />
              </button>
              <figcaption>
                <span>{p.n}</span> {p.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      {selected &&
        createPortal(
          <div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`${selected.title} photograph`}
            onClick={(e) => e.target === e.currentTarget && setSelected(null)}
          >
            <button
              type="button"
              className="lightbox-close"
              aria-label="Close photograph"
              autoFocus
              onClick={() => setSelected(null)}
            >
              ×
            </button>
            <img src={selected.img} alt={selected.alt} />
            <span>{selected.title} — click outside to close</span>
          </div>,
          document.body,
        )}
      <ContactCta />
    </>
  )
}

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Akinsub Nigeria Ltd."
        title={<>People. Precision. <em>Practical engineering.</em></>}
        lede="Your reliable partner for comprehensive engineering and technical solutions."
      />
      <section className="section">
        <div className="wrap about-grid">
          <img
            className="about-photo reveal"
            src={PHOTOS.team}
            alt="Akinsub engineers inspecting equipment on site"
          />
          <div className="reveal">
            <h2 className="section-title">A reliable partner, <em>from plan to delivery</em></h2>
            <p className="body-copy">
              Welcome to Akinsub Nigeria Ltd., your reliable partner for
              comprehensive engineering and technical solutions. We are a
              team of experienced and dedicated professionals committed to
              delivering practical, high-quality results across a wide
              range of industrial and commercial projects.
            </p>
            <p className="body-copy">
              At Akinsub Nigeria Ltd., we focus on efficiency, safety, and
              total customer satisfaction. Our team works closely with
              every client to understand their goals, ensuring that each
              project is tailored to their needs and completed on time and
              within budget.
            </p>
          </div>
        </div>
        <div className="wrap">
          <h2 className="section-title reveal">Your goals <em>guide our work</em></h2>
          <div className="approach-grid">
            {GOALS.map((g, i) => (
              <article className="approach-card reveal" key={g.title}>
                <span className="approach-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{g.title}</h3>
                <p>{g.text}</p>
              </article>
            ))}
          </div>
          <h2 className="section-title reveal" style={{ marginTop: 72 }}>
            Stronger together, <em>focused on quality</em>
          </h2>
          <p className="section-lede reveal">
            With a strong emphasis on teamwork, modern tools, and strict
            safety standards, we pride ourselves on consistently meeting
            and exceeding expectations.
          </p>
          <div className="approach-photos reveal">
            <img src={PHOTOS.harness} alt="Technician in a safety harness working at a plant" loading="lazy" />
            <img src={PHOTOS.piping} alt="Akinsub technician working on industrial piping" loading="lazy" />
          </div>
        </div>
      </section>
      <Clients />
      <ContactCta />
    </>
  )
}

function DownloadsPage() {
  return (
    <>
      <PageHero
        eyebrow="Downloads"
        title={<>The standards <em>behind our work</em></>}
        lede="Access our work manual, safety, quality assurance and company policy documentation."
      />
      <Downloads hideHeading />
      <ContactCta />
    </>
  )
}

function ContactPage() {
  const [sent, setSent] = useState(false)
  const onSubmit = (e) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const subject = encodeURIComponent(
      `Website enquiry${data.get('service') ? ` — ${data.get('service')}` : ''}`,
    )
    const body = encodeURIComponent(
      [
        `Name: ${data.get('name')}`,
        `Email: ${data.get('email')}`,
        `Phone: ${data.get('phone') || '-'}`,
        `Company: ${data.get('company') || '-'}`,
        `Service of interest: ${data.get('service') || '-'}`,
        '',
        data.get('message'),
      ].join('\n'),
    )
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`
    setSent(true)
  }
  return (
    <>
      <PageHero
        eyebrow="Get in touch"
        title={<>Let’s talk about <em>your next project</em></>}
        lede="Tell us what you’re planning, our team is ready to help."
      />
      <section className="section">
        <div className="wrap contact-grid">
          <div className="reveal">
            <h2 className="section-title">Get <em>in touch</em></h2>
            <p className="contact-label">Email</p>
            <a className="contact-value" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <p className="contact-label">Call us</p>
            <p className="contact-value">
              {CONTACT.phones.map((p) => (
                <span key={p.href}>
                  <a href={p.href}>{p.display}</a>
                  <br />
                </span>
              ))}
            </p>
            <p className="contact-label">Visit our head office</p>
            <address className="contact-value">{CONTACT.address}</address>
            <ol className="steps-list">
              <li>Share your requirements</li>
              <li>Discuss the scope</li>
              <li>Plan the next steps</li>
            </ol>
          </div>
          <form className="contact-form reveal" onSubmit={onSubmit}>
            <h2>Send us a message</h2>
            <p className="form-note">Fields marked * are required. Submitting opens your email app with the message ready to send to our team.</p>
            <label>
              <span>Full name *</span>
              <input name="name" required autoComplete="name" placeholder="Enter your full name" />
            </label>
            <label>
              <span>Email address *</span>
              <input name="email" type="email" required autoComplete="email" placeholder="you@company.com" />
            </label>
            <label>
              <span>Phone number</span>
              <input name="phone" type="tel" autoComplete="tel" placeholder="Your phone number" />
            </label>
            <label>
              <span>Company / organisation</span>
              <input name="company" autoComplete="organization" placeholder="Your company name" />
            </label>
            <label>
              <span>Service of interest</span>
              <select name="service" defaultValue="">
                <option value="" disabled>Select a service</option>
                {SERVICES.map((s) => (
                  <option key={s.title} value={s.title}>{s.title}</option>
                ))}
                <option value="Other">Other</option>
              </select>
            </label>
            <label>
              <span>Message *</span>
              <textarea name="message" rows="5" required placeholder="Tell us about your project, location and requirements…" />
            </label>
            <label className="consent">
              <input type="checkbox" required />
              <span>
                I agree to be contacted about my enquiry and have read the{' '}
                <Link to="/privacy">Privacy Policy</Link>.
              </span>
            </label>
            <button type="submit" className="btn btn-gold form-submit">Send message</button>
            {sent && (
              <p className="form-status" role="status">
                Your email app should now be open with the message ready. If
                nothing happened, email us directly at {CONTACT.email}.
              </p>
            )}
          </form>
        </div>
      </section>
    </>
  )
}

function NotFound() {
  return (
    <>
      <PageHero
        eyebrow="404"
        title={<>This page <em>is not on the drawing</em></>}
        lede="The page you are looking for does not exist. Head back home or talk to the team."
      />
      <section className="section" style={{ textAlign: 'center' }}>
        <Link className="btn btn-gold" to="/">Back to home</Link>{' '}
        <Link className="btn btn-ghost btn-ghost-dark" to="/get-in-touch">Get in touch</Link>
      </section>
    </>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-cta">
        <h2>Let’s bring your next<br />project to life.</h2>
        <Link className="btn btn-gold" to="/get-in-touch">Get in touch</Link>
      </div>
      <div className="wrap footer-grid">
        <div>
          <img className="footer-logo-img" src={LOGO_WHITE} alt="Akinsub Nigeria Limited" />
          <p className="footer-note">
            Practical engineering.
            <br />
            Quality you can rely on.
          </p>
        </div>
        <div>
          <h4>Explore</h4>
          <ul>
            {NAV.map(([label, href]) => (
              <li key={href}><Link to={href}>{label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Downloads</h4>
          <ul>
            {DOCUMENTS.map((d) => (
              <li key={d.title}><Link to="/downloads">{d.title}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Get in touch</h4>
          <ul>
            <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
            {CONTACT.phones.map((p) => (
              <li key={p.href}><a href={p.href}>{p.display}</a></li>
            ))}
            <li>{CONTACT.address}</li>
          </ul>
        </div>
      </div>
      <div className="wrap footer-base">
        <span>© {YEAR} Akinsub Nigeria Ltd. All rights reserved.</span>
        <span className="footer-legal">
          <Link to="/terms">Terms of use</Link>
          <Link to="/privacy">Privacy policy</Link>
        </span>
        <span>Pipe fitting · Fabrication · Installation</span>
      </div>
    </footer>
  )
}

const ROUTES = {
  '/': Home,
  '/projects': ProjectsPage,
  '/services': ServicesPage,
  '/about': AboutPage,
  '/downloads': DownloadsPage,
  '/get-in-touch': ContactPage,
  '/terms': TermsPage,
  '/privacy': PrivacyPage,
}

export default function App() {
  const [route, setRoute] = useState(() => window.location.pathname.replace(/\/$/, '') || '/')
  const ref = useReveal(route)

  useEffect(() => {
    const onPop = () =>
      setRoute(window.location.pathname.replace(/\/$/, '') || '/')
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  useEffect(() => {
    const [title, description] = META[route] || [
      'Page not found — Akinsub Nigeria Limited',
      META['/'][1],
    ]
    document.title = title
    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute('content', description)
  }, [route])

  const Page = ROUTES[route] || NotFound
  return (
    <div id="top" ref={ref}>
      <Nav route={route} />
      <main key={route}>
        <Page />
      </main>
      <Footer />
    </div>
  )
}
