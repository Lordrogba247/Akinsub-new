import { useRef } from 'react'
import { PHOTOS } from '../data.js'
import { Link } from '../nav.js'

/**
 * 9. 3D PARALLAX HERO
 * Mouse position is written to CSS variables; each layer translates and
 * tilts by a different amount (via calc() in CSS), giving real depth.
 * Background is a real Akinsub photograph: finished stainless pipework.
 * The hero has a solid navy background colour underneath, so there is
 * never a white-on-white flash while the photo loads.
 */
export default function HeroParallax() {
  const ref = useRef(null)
  const target = useRef({ x: 0, y: 0 })
  const current = useRef({ x: 0, y: 0 })
  const raf = useRef(null)

  const loop = () => {
    const el = ref.current
    if (!el) return
    current.current.x += (target.current.x - current.current.x) * 0.06
    current.current.y += (target.current.y - current.current.y) * 0.06
    el.style.setProperty('--mx', current.current.x.toFixed(4))
    el.style.setProperty('--my', current.current.y.toFixed(4))
    if (
      Math.abs(target.current.x - current.current.x) > 0.0005 ||
      Math.abs(target.current.y - current.current.y) > 0.0005
    ) {
      raf.current = requestAnimationFrame(loop)
    } else {
      raf.current = null
    }
  }

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    target.current.x = ((e.clientX - r.left) / r.width - 0.5) * 2
    target.current.y = ((e.clientY - r.top) / r.height - 0.5) * 2
    if (!raf.current) raf.current = requestAnimationFrame(loop)
  }

  const onLeave = () => {
    target.current = { x: 0, y: 0 }
    if (!raf.current) raf.current = requestAnimationFrame(loop)
  }

  return (
    <header className="hero" ref={ref} onMouseMove={onMove} onMouseLeave={onLeave}>
      {/* deepest layer: real Akinsub project photography, navy-graded */}
      <div className="hero-layer hero-photo" data-depth="photo" aria-hidden="true">
        <img src={PHOTOS.hero} alt="" fetchPriority="high" />
      </div>

      {/* far layer: industrial skyline silhouette */}
      <div className="hero-layer hero-skyline" data-depth="far" aria-hidden="true">
        <svg viewBox="0 0 1440 520" preserveAspectRatio="xMidYMax slice">
          <path
            d="M0 520 V400 h90 V300 h40 v-70 h18 v70 h52 V360 h80 V240 h26 v-90 h20 v90 h54 v120 h70 V310 h95 v-60 h60 v60 h45 V200 h24 v-80 h18 v80 h58 v160 h85 V330 h70 v-50 h55 v50 h60 V260 h90 v100 h55 V190 h22 v-70 h18 v70 h60 v170 h80 V340 h95 V520 Z"
            fill="currentColor"
          />
          {Array.from({ length: 70 }).map((_, i) => (
            <rect
              key={i}
              x={(i * 173) % 1420}
              y={230 + ((i * 89) % 250)}
              width="5"
              height="8"
              fill="#3ecf6e"
              opacity={0.2 + ((i * 37) % 55) / 100}
            />
          ))}
        </svg>
      </div>

      {/* mid layer: giant outlined wordmark */}
      <div className="hero-layer hero-wordmark" data-depth="mid" aria-hidden="true">
        AKINSUB
      </div>

      {/* floating service chips */}
      <div className="hero-layer hero-chips" data-depth="near" aria-hidden="true">
        <span className="chip chip-a">Pipe fitting &amp; welding</span>
        <span className="chip chip-b">Metal fabrication</span>
        <span className="chip chip-c">Industrial installation</span>
        <span className="chip chip-d">HVAC &amp; duct work</span>
      </div>

      {/* front layer: copy (exact hero copy from the Akinsub repo) */}
      <div className="hero-layer hero-copy" data-depth="front">
        <p className="eyebrow eyebrow-light">Akinsub Nigeria Limited · Ibadan</p>
        <h1>
          Engineering solutions
          <br />
          <em>Built around you</em>
        </h1>
        <p className="hero-sub">
          Your reliable partner for practical, high-quality industrial and
          commercial engineering.
        </p>
        <div className="hero-ctas">
          <Link className="btn btn-gold" to="/get-in-touch">Get in touch</Link>
          <Link className="btn btn-ghost" to="/projects">Our Projects</Link>
        </div>
        <p className="hero-tags">Pipe fitting · Fabrication · Installation</p>
      </div>

      <div className="hero-scroll" aria-hidden="true">
        <span /> Scroll
      </div>
    </header>
  )
}
