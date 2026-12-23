import { useEffect, useRef } from 'react'

/**
 * 6. PARTICLE PORTRAIT
 * Thousands of canvas particles sampled from a real Akinsub site
 * photograph (engineers welding pipework, AKINSUB vest visible).
 * Each particle keeps the colour of the pixel it came from. The
 * cursor repels particles; they spring back home when it leaves.
 * If the photo cannot load (or the canvas is tainted), it falls back
 * to a drawn engineer silhouette so the section never sits blank.
 * The raw GitHub image CDN serves CORS *, so the canvas stays clean.
 */
import { PHOTOS } from '../data.js'

const PHOTO_URL = PHOTOS.welding

export default function ParticlePortrait() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const W = 560
    const H = 560
    canvas.width = W
    canvas.height = H

    let particles = []
    let dotSize = 2.4
    let disposed = false

    const scatter = (hx, hy, color) => ({
      hx,
      hy,
      x: Math.random() * W,
      y: Math.random() * H,
      vx: 0,
      vy: 0,
      color,
    })

    // --- fallback: drawn silhouette, sampled like the original ---
    const buildSilhouette = () => {
      const off = document.createElement('canvas')
      off.width = W
      off.height = H
      const o = off.getContext('2d')
      o.fillStyle = '#fff'
      // head
      o.beginPath()
      o.arc(W / 2, 185, 88, 0, Math.PI * 2)
      o.fill()
      // hair sweep
      o.beginPath()
      o.ellipse(W / 2 - 8, 118, 92, 52, -0.15, Math.PI, Math.PI * 2)
      o.fill()
      // neck + shoulders / suit
      o.beginPath()
      o.moveTo(W / 2 - 34, 252)
      o.lineTo(W / 2 + 34, 252)
      o.lineTo(W / 2 + 44, 300)
      o.bezierCurveTo(W / 2 + 150, 322, W / 2 + 190, 392, W / 2 + 198, H)
      o.lineTo(W / 2 - 198, H)
      o.bezierCurveTo(W / 2 - 190, 392, W / 2 - 150, 322, W / 2 - 44, 300)
      o.closePath()
      o.fill()
      // carve the shirt V + tie out of the suit
      o.globalCompositeOperation = 'destination-out'
      o.beginPath()
      o.moveTo(W / 2 - 52, 298)
      o.lineTo(W / 2 + 52, 298)
      o.lineTo(W / 2, 452)
      o.closePath()
      o.fill()
      o.globalCompositeOperation = 'source-over'
      // tie
      o.beginPath()
      o.moveTo(W / 2 - 13, 306)
      o.lineTo(W / 2 + 13, 306)
      o.lineTo(W / 2 + 7, 430)
      o.lineTo(W / 2, 452)
      o.lineTo(W / 2 - 7, 430)
      o.closePath()
      o.fill()

      const data = o.getImageData(0, 0, W, H).data
      const gap = 5
      const next = []
      for (let y = 0; y < H; y += gap) {
        for (let x = 0; x < W; x += gap) {
          if (data[(y * W + x) * 4 + 3] > 128) {
            next.push(scatter(x, y, Math.random() < 0.14 ? '#3ecf6e' : '#d9e2f2'))
          }
        }
      }
      dotSize = 2.4
      particles = next
    }

    // --- real photo: sample her portrait pixel by pixel ---
    const buildFromPhoto = (img) => {
      const off = document.createElement('canvas')
      off.width = W
      off.height = H
      const o = off.getContext('2d', { willReadFrequently: true })
      // Square crop of the landscape site photo, shifted right so the
      // welder, the pipework and the AKINSUB hi-vis vest all fit.
      const side = Math.min(img.naturalWidth, img.naturalHeight)
      const sx = (img.naturalWidth - side) * 0.72
      const sy = (img.naturalHeight - side) / 2
      o.drawImage(img, sx, sy, side, side, 0, 0, W, H)
      // Throws if the canvas is tainted; caller keeps the silhouette.
      const data = o.getImageData(0, 0, W, H).data

      // Studio backdrop colour, averaged from the corners. Backdrop
      // particles are blended toward navy so the frame melts into the
      // section while her silhouette stays readable against it.
      const corners = [
        [6, 6],
        [W - 7, 6],
        [6, 110],
        [W - 7, 110],
      ]
      const bg = [0, 0, 0]
      for (const [cx, cy] of corners) {
        const i = (cy * W + cx) * 4
        bg[0] += data[i] / corners.length
        bg[1] += data[i + 1] / corners.length
        bg[2] += data[i + 2] / corners.length
      }

      const gap = 5
      const next = []
      for (let y = 0; y < H; y += gap) {
        for (let x = 0; x < W; x += gap) {
          const i = (y * W + x) * 4
          let r = data[i]
          let g = data[i + 1]
          let b = data[i + 2]
          const dist = Math.hypot(r - bg[0], g - bg[1], b - bg[2])
          if (dist < 46) {
            // backdrop: keep a whisper of its tone, mostly navy
            r = r * 0.38
            g = g * 0.38 + 26 * 0.62
            b = b * 0.38 + 69 * 0.62
          } else {
            // lift shadows so dark hair/blazer read on navy, add saturation
            r = 255 * Math.pow(r / 255, 0.8)
            g = 255 * Math.pow(g / 255, 0.8)
            b = 255 * Math.pow(b / 255, 0.8)
            const m = (r + g + b) / 3
            r = m + (r - m) * 1.18
            g = m + (g - m) * 1.18
            b = m + (b - m) * 1.18
          }
          // Quantise to a 16-step palette so the render loop can batch
          // fillStyle changes instead of setting it 12,000 times a frame.
          const q = (v) => Math.min(255, Math.round(v / 16) * 16)
          next.push(scatter(x, y, `rgb(${q(r)},${q(g)},${q(b)})`))
        }
      }
      // Group same-colour particles together for batched drawing.
      next.sort((a, b2) => (a.color < b2.color ? -1 : a.color > b2.color ? 1 : 0))
      dotSize = 3.4
      particles = next
    }

    // Silhouette first so the frame is never blank; the real portrait
    // replaces it the moment the photo arrives.
    buildSilhouette()
    const img = new Image()
    img.crossOrigin = 'anonymous' // raw GitHub CDN serves CORS *, canvas stays clean
    img.onload = () => {
      if (disposed) return
      try {
        buildFromPhoto(img)
      } catch {
        // Tainted canvas or decode issue: keep the silhouette.
      }
    }
    img.onerror = () => {
      // Photo unreachable: silhouette already in place.
    }
    img.src = PHOTO_URL

    const mouse = { x: -9999, y: -9999 }
    let raf
    let running = true

    const tick = () => {
      if (!running) return
      ctx.clearRect(0, 0, W, H)
      let lastColor = null
      for (const p of particles) {
        const dx = p.x - mouse.x
        const dy = p.y - mouse.y
        const d2 = dx * dx + dy * dy
        if (d2 < 8100) {
          const d = Math.sqrt(d2) || 1
          const f = ((90 - d) / 90) * 2.4
          p.vx += (dx / d) * f
          p.vy += (dy / d) * f
        }
        p.vx += (p.hx - p.x) * 0.045
        p.vy += (p.hy - p.y) * 0.045
        p.vx *= 0.82
        p.vy *= 0.82
        p.x += p.vx
        p.y += p.vy
        if (p.color !== lastColor) {
          ctx.fillStyle = p.color
          lastColor = p.color
        }
        ctx.fillRect(p.x, p.y, dotSize, dotSize)
      }
      raf = requestAnimationFrame(tick)
    }

    // Only animate while on screen.
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !running) {
          running = true
          tick()
        } else if (!e.isIntersecting) {
          running = false
          cancelAnimationFrame(raf)
        }
      },
      { threshold: 0.1 },
    )
    io.observe(canvas)
    tick()

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect()
      mouse.x = ((e.clientX - r.left) / r.width) * W
      mouse.y = ((e.clientY - r.top) / r.height) * H
    }
    const onLeave = () => {
      mouse.x = -9999
      mouse.y = -9999
    }
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerleave', onLeave)
    return () => {
      disposed = true
      running = false
      cancelAnimationFrame(raf)
      io.disconnect()
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <section className="section particle-section" id="about">
      <div className="wrap particle-grid">
        <div className="particle-frame reveal">
          <canvas ref={canvasRef} aria-label="Particle rendering of Akinsub engineers welding pipework, sampled from a site photograph. Move your cursor through it." />
          <span className="particle-caption">On site, rendered in particles</span>
        </div>
        <div>
          <p className="eyebrow eyebrow-light reveal">06 · Particle Portrait</p>
          <h2 className="section-title light reveal">
            People. Precision. <em>Practical engineering.</em>
          </h2>
          <p className="section-lede light reveal">
            Welcome to Akinsub Nigeria Ltd., your reliable partner for
            comprehensive engineering and technical solutions.
          </p>
          <p className="body-copy light reveal">
            We are a team of experienced and dedicated professionals
            committed to delivering practical, high-quality results
            across a wide range of industrial and commercial projects.
            This is our crew at work, sampled from a real site photograph
            into more than twelve thousand particles. Disturb them with
            your cursor and watch the team pull itself back together.
          </p>
          <ul className="tick-list reveal">
            <li>Efficiency that respects your time and budget</li>
            <li>Strict safety standards on every project</li>
            <li>Close collaboration, from plan to delivery</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
