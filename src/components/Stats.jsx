import { useEffect, useRef, useState } from 'react'

/** Count-up strip. Figures are taken from the repo itself: six
 *  services, clients in two countries, three delivery priorities
 *  and four documented company standards. */
const STATS = [
  { value: 6, suffix: '', label: 'Core service lines' },
  { value: 2, suffix: '', label: 'Countries served' },
  { value: 3, suffix: '', label: 'Delivery priorities' },
  { value: 4, suffix: '', label: 'Documented standards' },
]

function Counter({ value, suffix, started }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!started) return
    let raf
    const t0 = performance.now()
    const dur = 1400
    const step = (now) => {
      const p = Math.min(1, (now - t0) / dur)
      const eased = 1 - Math.pow(1 - p, 3)
      setN(Math.round(value * eased))
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [started, value])
  return (
    <span className="stat-num">
      {n}
      {suffix}
    </span>
  )
}

export default function Stats() {
  const ref = useRef(null)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setStarted(true)
          io.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return (
    <section className="stats" ref={ref} aria-label="Akinsub at a glance">
      <div className="wrap stats-grid">
        <p className="eyebrow eyebrow-light stats-eyebrow">Akinsub at a glance</p>
        {STATS.map((s) => (
          <div className="stat" key={s.label}>
            <Counter value={s.value} suffix={s.suffix} started={started} />
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
