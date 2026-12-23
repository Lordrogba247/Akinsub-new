import { useEffect, useRef } from 'react'
import { LOGO_WHITE } from '../data.js'

/**
 * 10. DITHER EXPLOSION
 * A dithered (ordered-dot) rendering of the real Akinsub logo.
 * Click / tap and every dot explodes outward with gravity and drag,
 * then the logo reassembles itself. Dot size encodes brightness,
 * halftone-style. Falls back to a drawn "A" if the logo cannot load.
 */
export default function DitherExplosion() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const W = 720
    const H = 480
    canvas.width = W
    canvas.height = H

    let dots = []
    let raf
    let running = true
    let explodedAt = 0
    let disposed = false

    const buildDots = (drawSource) => {
      const off = document.createElement('canvas')
      off.width = W
      off.height = H
      const o = off.getContext('2d', { willReadFrequently: true })
      const grad = o.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, 420)
      grad.addColorStop(0, '#0d3a82')
      grad.addColorStop(0.55, '#002868')
      grad.addColorStop(1, '#001233')
      o.fillStyle = grad
      o.fillRect(0, 0, W, H)
      drawSource(o)
      const data = o.getImageData(0, 0, W, H).data
      const GAP = 7
      const next = []
      for (let y = GAP / 2; y < H; y += GAP) {
        for (let x = GAP / 2; x < W; x += GAP) {
          const i = (Math.floor(y) * W + Math.floor(x)) * 4
          const a = data[i + 3] / 255
          if (a < 0.04) continue
          const lum = (data[i] * 0.3 + data[i + 1] * 0.59 + data[i + 2] * 0.11) / 255
          next.push({
            hx: x, hy: y, x, y, vx: 0, vy: 0,
            r: 0.7 + lum * 2.6,
            color: `rgb(${data[i]},${data[i + 1]},${data[i + 2]})`,
          })
        }
      }
      dots = next
    }

    const drawFallback = (o) => {
      o.fillStyle = '#3ecf6e'
      o.font = '900 300px Outfit, sans-serif'
      o.textAlign = 'center'
      o.textBaseline = 'middle'
      o.fillText('A', W / 2, H / 2 - 30)
      o.fillStyle = '#f7faf7'
      o.font = '700 34px Outfit, sans-serif'
      o.fillText('AKINSUB', W / 2, H - 78)
    }

    // Fallback first so the frame is never blank, then the real logo.
    buildDots(drawFallback)
    const img = new Image()
    img.crossOrigin = 'anonymous' // raw GitHub CDN serves CORS *
    img.onload = () => {
      if (disposed) return
      try {
        buildDots((o) => {
          // White logo (164x68) centred, scaled up, green house mark
          // and lettering read as bright dots on the navy field.
          const w = 560
          const h = (w * img.naturalHeight) / img.naturalWidth
          o.drawImage(img, (W - w) / 2, (H - h) / 2, w, h)
        })
      } catch {
        // Tainted canvas: keep the fallback.
      }
    }
    img.src = LOGO_WHITE

    const frame = (now) => {
      if (!running) return
      ctx.fillStyle = '#001a45'
      ctx.fillRect(0, 0, W, H)
      const reassembling = now - explodedAt > 900
      for (const d of dots) {
        if (reassembling) {
          d.vx += (d.hx - d.x) * 0.035
          d.vy += (d.hy - d.y) * 0.035
        } else {
          d.vy += 0.12 // gravity while exploded
        }
        d.vx *= 0.92
        d.vy *= 0.92
        d.x += d.vx
        d.y += d.vy
        ctx.fillStyle = d.color
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
        ctx.fill()
      }
      raf = requestAnimationFrame(frame)
    }

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !running) {
          running = true
          raf = requestAnimationFrame(frame)
        } else if (!e.isIntersecting) {
          running = false
          cancelAnimationFrame(raf)
        }
      },
      { threshold: 0.1 },
    )
    io.observe(canvas)
    raf = requestAnimationFrame(frame)

    const explode = (e) => {
      const r = canvas.getBoundingClientRect()
      const cx = ((e.clientX - r.left) / r.width) * W
      const cy = ((e.clientY - r.top) / r.height) * H
      explodedAt = performance.now()
      for (const d of dots) {
        const dx = d.x - cx
        const dy = d.y - cy
        const dist = Math.sqrt(dx * dx + dy * dy) || 1
        const force = Math.max(0, 1 - dist / 520) * (7 + Math.random() * 9)
        d.vx += (dx / dist) * force + (Math.random() - 0.5) * 3
        d.vy += (dy / dist) * force - Math.random() * 4
      }
    }
    canvas.addEventListener('pointerdown', explode)
    return () => {
      disposed = true
      running = false
      cancelAnimationFrame(raf)
      io.disconnect()
      canvas.removeEventListener('pointerdown', explode)
    }
  }, [])

  return (
    <section className="section dither-section" id="crest">
      <div className="wrap">
        <p className="eyebrow eyebrow-light reveal">10 · Dither Explosion</p>
        <h2 className="section-title light reveal">
          Our logo, <em>detonated</em>
        </h2>
        <p className="section-lede light reveal">
          A halftone dither rendering of the Akinsub logo. Click it. It
          can take it, it always reassembles, rather like our pipework.
        </p>
        <div className="dither-frame reveal">
          <canvas ref={canvasRef} aria-label="Dithered Akinsub logo. Click to explode it." />
          <span className="liquid-hint">Click to explode</span>
        </div>
      </div>
    </section>
  )
}
