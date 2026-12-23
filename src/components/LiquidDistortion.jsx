import { useEffect, useRef } from 'react'
import { PHOTOS } from '../data.js'

/**
 * 3. LIQUID DISTORTION
 * An SVG feTurbulence + feDisplacementMap filter whose scale eases up
 * on hover, rippling a real Akinsub site photograph like liquid glass.
 */
export default function LiquidDistortion() {
  const dispRef = useRef(null)
  const turbRef = useRef(null)
  const state = useRef({ scale: 0, target: 0, t: 0 })
  const raf = useRef(null)

  const loop = () => {
    const s = state.current
    s.t += 0.008
    s.scale += (s.target - s.scale) * 0.045
    if (dispRef.current) dispRef.current.setAttribute('scale', s.scale.toFixed(2))
    if (turbRef.current) {
      const fx = 0.008 + Math.sin(s.t) * 0.003
      const fy = 0.014 + Math.cos(s.t * 0.8) * 0.004
      turbRef.current.setAttribute('baseFrequency', `${fx.toFixed(4)} ${fy.toFixed(4)}`)
    }
    if (s.target > 0 || s.scale > 0.05) {
      raf.current = requestAnimationFrame(loop)
    } else {
      raf.current = null
    }
  }

  const start = (target) => {
    state.current.target = target
    if (!raf.current) raf.current = requestAnimationFrame(loop)
  }

  useEffect(() => () => raf.current && cancelAnimationFrame(raf.current), [])

  return (
    <section className="section liquid-section" id="showcase">
      <div className="wrap">
        <p className="eyebrow reveal">03 · Liquid Distortion</p>
        <h2 className="section-title reveal">
          Steel, <em>made fluid</em>
        </h2>
        <p className="section-lede reveal">
          Hover the photograph. Our pipework is rigid, precise and
          pressure-tested. This image, for a moment, is not.
        </p>

        <div
          className="liquid-frame reveal"
          onMouseEnter={() => start(46)}
          onMouseLeave={() => start(0)}
          onTouchStart={() => start(state.current.target ? 0 : 46)}
        >
          <svg
            className="liquid-art"
            viewBox="0 0 1200 560"
            role="img"
            aria-label="Akinsub engineers inspecting industrial equipment on site"
          >
            <defs>
              <filter id="liquid-filter" x="-5%" y="-5%" width="110%" height="110%">
                <feTurbulence
                  ref={turbRef}
                  type="fractalNoise"
                  baseFrequency="0.008 0.014"
                  numOctaves="2"
                  seed="7"
                  result="noise"
                />
                <feDisplacementMap ref={dispRef} in="SourceGraphic" in2="noise" scale="0" />
              </filter>
              <linearGradient id="liquid-shade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#001a45" stopOpacity="0.25" />
                <stop offset="0.55" stopColor="#001a45" stopOpacity="0" />
                <stop offset="1" stopColor="#001a45" stopOpacity="0.55" />
              </linearGradient>
            </defs>
            <g filter="url(#liquid-filter)">
              <rect width="1200" height="560" fill="#002868" />
              <image
                href={PHOTOS.team}
                x="0"
                y="-120"
                width="1200"
                height="800"
                preserveAspectRatio="xMidYMid slice"
              />
              <rect width="1200" height="560" fill="url(#liquid-shade)" />
              <text
                x="600"
                y="525"
                textAnchor="middle"
                fontFamily="Outfit, sans-serif"
                fontSize="19"
                fontWeight="700"
                letterSpacing="8"
                fill="#f7faf7"
              >
                AKINSUB NIGERIA LIMITED
              </text>
            </g>
          </svg>
          <span className="liquid-hint">Hover to melt</span>
        </div>
      </div>
    </section>
  )
}
