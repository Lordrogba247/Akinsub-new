import { useState } from 'react'
import { SERVICES } from '../data.js'
import { Link } from '../nav.js'

/**
 * 7. IMAGE ACCORDION
 * The six real Akinsub services as expanding photo panels (hover /
 * focus / tap, flex-grow transitions). Photography is the actual
 * service imagery from the Akinsub repo, served via raw GitHub URLs.
 */
export default function ImageAccordion() {
  const [active, setActive] = useState(0)

  return (
    <section className="section" id="services">
      <div className="wrap">
        <p className="eyebrow reveal">Our services</p>
        <h2 className="section-title reveal">
          Expertise that keeps <em>industry moving</em>
        </h2>
        <p className="section-lede reveal">
          Six core services supporting industrial and commercial
          operations, from pipe fitting and fabrication to HVAC, duct
          work and fire protection.
        </p>

        <div className="accordion reveal" onMouseLeave={() => setActive(0)}>
          {SERVICES.map((a, i) => (
            <article
              key={a.title}
              className={`acc-panel${i === active ? ' open' : ''}`}
              style={{ background: a.hue }}
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
              onFocus={() => setActive(i)}
              tabIndex="0"
              aria-label={a.title}
            >
              <img className="acc-photo" src={a.img} alt={a.alt} loading="lazy" />
              <div className="acc-shade" aria-hidden="true" />
              <div className="acc-pattern" aria-hidden="true" />
              <span className="acc-vol">{a.n}</span>
              <div className="acc-body">
                <h3>{a.title}</h3>
                <p>{a.headline}. {a.points.join(' · ')}.</p>
                <Link className="acc-arrow" to="/services" aria-label={`Explore ${a.title}`}>
                  →
                </Link>
              </div>
              <span className="acc-spine" aria-hidden="true">{a.title}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
