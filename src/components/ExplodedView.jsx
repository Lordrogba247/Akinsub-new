import { useEffect, useRef, useState } from 'react'

/**
 * 1. EXPLODED VIEW
 * Akinsub's project delivery process as a layered engineering drawing.
 * Scroll progress (or the slider) separates the layers in 3D, driven
 * by one --explode variable (0 = assembled, 1 = fully exploded).
 * Stack geometry is fluid (see index.css) so it never overflows a
 * phone screen.
 */
const LAYERS = [
  { name: 'Handover & Support', detail: 'Documentation, standards, aftercare', color: '#3ecf6e' },
  { name: 'Installation & Commissioning', detail: 'Positioning, integration, testing', color: '#1a7f3c' },
  { name: 'Fabrication', detail: 'Workshop metalwork to specification', color: '#2f8be6' },
  { name: 'Planning & Measurement', detail: 'Site survey, dimensions, coordination', color: '#0d3a82' },
  { name: 'Consultation & Scope', detail: 'Goals, timeline, budget', color: '#002868' },
]

export default function ExplodedView() {
  const [explode, setExplode] = useState(0)
  const [auto, setAuto] = useState(true)
  const ref = useRef(null)

  useEffect(() => {
    if (!auto) return
    let raf = null
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = null
        const el = ref.current
        if (!el) return
        const r = el.getBoundingClientRect()
        const vh = window.innerHeight
        const progress = (vh - r.top) / (vh + r.height)
        setExplode(Math.min(1, Math.max(0, (progress - 0.25) / 0.5)))
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [auto])

  return (
    <section className="section exploded-section" id="process" ref={ref}>
      <div className="wrap exploded-grid">
        <div>
          <p className="eyebrow reveal">01 · Exploded View</p>
          <h2 className="section-title reveal">
            How a project <em>comes together</em>
          </h2>
          <p className="section-lede reveal">
            Every Akinsub project is a stack of layers, from consultation
            to handover. Scroll to pull the stack apart, or take manual
            control with the slider.
          </p>
          <label className="explode-control reveal">
            <span>Assembled</span>
            <input
              type="range"
              min="0"
              max="100"
              value={Math.round(explode * 100)}
              onChange={(e) => {
                setAuto(false)
                setExplode(e.target.value / 100)
              }}
              aria-label="Explode the project delivery layers"
            />
            <span>Exploded</span>
          </label>
          {!auto && (
            <button className="text-btn" onClick={() => setAuto(true)}>
              ↺ Back to scroll control
            </button>
          )}
          <ul className="layer-legend reveal">
            {LAYERS.map((l, i) => (
              <li key={l.name} style={{ opacity: 0.35 + explode * 0.65 }}>
                <i style={{ background: l.color }} />
                <strong>{l.name}</strong> — {l.detail}
                <span>{String(LAYERS.length - i).padStart(2, '0')}</span>
              </li>
            ))}
          </ul>
        </div>

        <div
          className="exploded-stage reveal"
          style={{ '--explode': explode }}
          aria-hidden="true"
        >
          <div className="exploded-stack">
            {LAYERS.map((l, i) => (
              <div
                key={l.name}
                className="exploded-layer"
                style={{
                  '--i': i,
                  '--mid': (LAYERS.length - 1) / 2,
                  background: `linear-gradient(135deg, ${l.color}, ${l.color}cc)`,
                }}
              >
                <span>{l.name}</span>
                <small>{l.detail}</small>
              </div>
            ))}
            <div className="exploded-axis" />
          </div>
        </div>
      </div>
    </section>
  )
}
