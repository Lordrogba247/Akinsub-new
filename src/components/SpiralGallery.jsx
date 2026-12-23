import { useEffect, useRef } from 'react'
import { PROJECTS } from '../data.js'

/**
 * 5. SPIRAL GALLERY
 * The 12 real Akinsub project photographs placed along a 3D spiral.
 * Scrolling (or dragging) winds the helix; cards counter-rotate to
 * stay readable. Radius scales down on mobile (see index.css).
 */
const HUES = [222, 145, 210, 160, 200, 130, 215, 150, 205, 140, 220, 155]

export default function SpiralGallery() {
  const stageRef = useRef(null)
  const rot = useRef(0)
  const target = useRef(0)
  const raf = useRef(null)
  const drag = useRef(null)

  const loop = () => {
    rot.current += (target.current - rot.current) * 0.07
    if (stageRef.current) {
      stageRef.current.style.setProperty('--rot', rot.current.toFixed(2))
    }
    if (Math.abs(target.current - rot.current) > 0.01) {
      raf.current = requestAnimationFrame(loop)
    } else {
      raf.current = null
    }
  }
  const kick = () => {
    if (!raf.current) raf.current = requestAnimationFrame(loop)
  }

  useEffect(() => {
    const onScroll = () => {
      const el = stageRef.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      if (r.bottom < 0 || r.top > vh) return
      const progress = (vh - r.top) / (vh + r.height)
      target.current = progress * 540 - 180
      kick()
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf.current) cancelAnimationFrame(raf.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <section className="section spiral-section" id="gallery">
      <div className="wrap">
        <p className="eyebrow eyebrow-light reveal">05 · Spiral Gallery</p>
        <h2 className="section-title light reveal">
          Our work <em>in pictures</em>
        </h2>
        <p className="section-lede light reveal">
          Twelve projects from site and workshop. Scroll to wind the
          spiral, or grab and drag it.
        </p>
      </div>

      <div
        className="spiral-stage"
        ref={stageRef}
        onPointerDown={(e) => {
          drag.current = { x: e.clientX, rot: target.current }
          e.currentTarget.setPointerCapture(e.pointerId)
        }}
        onPointerMove={(e) => {
          if (!drag.current) return
          target.current = drag.current.rot + (e.clientX - drag.current.x) * 0.45
          kick()
        }}
        onPointerUp={() => (drag.current = null)}
        aria-label="Spiral gallery of Akinsub project photographs. Drag to rotate."
      >
        <div className="spiral-axis" aria-hidden="true" />
        {PROJECTS.map((p, i) => (
          <figure
            key={p.n}
            className="spiral-card"
            style={{
              '--i': i,
              '--n': PROJECTS.length,
              background: `linear-gradient(155deg, hsl(${HUES[i]} 55% 34%), hsl(${HUES[i]} 65% 16%))`,
            }}
          >
            <img
              className="spiral-photo"
              src={p.img}
              alt={p.alt}
              loading="lazy"
              draggable="false"
            />
            <div className="spiral-shade" aria-hidden="true" />
            <span className="spiral-num">{p.n}</span>
            <figcaption>{p.title}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
