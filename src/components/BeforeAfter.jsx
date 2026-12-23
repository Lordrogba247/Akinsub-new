import { useRef, useState } from 'react'
import { PHOTOS } from '../data.js'

/**
 * 2. BEFORE / AFTER
 * A drag slider wipes between two real Akinsub photographs: engineers
 * welding and fitting pipework (before) and the finished stainless
 * steel installation (after). Pointer events + clip-path, keyboard
 * accessible.
 */
export default function BeforeAfter() {
  const [pos, setPos] = useState(55)
  const ref = useRef(null)
  const dragging = useRef(false)

  const update = (clientX) => {
    const r = ref.current.getBoundingClientRect()
    const pct = ((clientX - r.left) / r.width) * 100
    setPos(Math.min(96, Math.max(4, pct)))
  }

  return (
    <section className="section ba-section" id="transformation">
      <div className="wrap">
        <p className="eyebrow reveal">02 · Before / After</p>
        <h2 className="section-title reveal">
          From fit-up <em>to finished</em>
        </h2>
        <p className="section-lede reveal">
          Drag the handle. On the left, our engineers welding and fitting
          pipework on site. On the right, the finished stainless steel
          installation, ready for operation.
        </p>

        <div
          className="ba reveal"
          ref={ref}
          onPointerDown={(e) => {
            dragging.current = true
            e.currentTarget.setPointerCapture(e.pointerId)
            update(e.clientX)
          }}
          onPointerMove={(e) => dragging.current && update(e.clientX)}
          onPointerUp={() => (dragging.current = false)}
          role="slider"
          aria-label="Before and after comparison slider"
          aria-valuenow={Math.round(pos)}
          aria-valuemin="0"
          aria-valuemax="100"
          tabIndex="0"
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') setPos((p) => Math.max(4, p - 4))
            if (e.key === 'ArrowRight') setPos((p) => Math.min(96, p + 4))
          }}
        >
          {/* AFTER (base layer) */}
          <div className="ba-scene ba-photo-scene">
            <img
              className="ba-photo"
              src={PHOTOS.hero}
              alt="Finished stainless steel pipework installation by Akinsub"
              draggable="false"
            />
            <span className="ba-tag ba-tag-after">After — installed</span>
          </div>

          {/* BEFORE (clipped layer) */}
          <div
            className="ba-scene ba-photo-scene"
            style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          >
            <img
              className="ba-photo ba-photo-before"
              src={PHOTOS.welding}
              alt="Akinsub engineers welding pipework on site"
              draggable="false"
            />
            <span className="ba-tag ba-tag-before">Before — fit-up &amp; welding</span>
          </div>

          <div className="ba-handle" style={{ left: `${pos}%` }}>
            <span className="ba-knob">⇔</span>
          </div>
        </div>
      </div>
    </section>
  )
}
