import { useCallback, useEffect, useRef, useState } from 'react'
import {
  Activity,
  CircleDot,
  Download,
  Pause,
  Play,
  RefreshCw,
  Sparkles,
  Waves,
  Wind,
} from 'lucide-react'
import Header from '../components/Header.jsx'
import { useLanguage } from '../components/LanguageContext.jsx'
import '../styles/motion-lab.css'

const palettes = {
  candy: ['#FF5C8A', '#8B5CF6', '#4C83FF', '#FFBD4A'],
  ocean: ['#21C9B7', '#4C83FF', '#8B5CF6', '#A5E9E3'],
  sunset: ['#FF5C8A', '#FFBD4A', '#F97316', '#8B5CF6'],
  mono: ['#25243A', '#77758B', '#B8B5C8', '#8B5CF6'],
}

const labels = {
  es: {
    eyebrow: 'EXPERIMENTÁ CON EL MOVIMIENTO',
    title: 'Motion Lab',
    description: 'Dale vida a tus ideas. Explorá movimiento, ritmo y formas en tiempo real.',
    particles: 'Partículas',
    waves: 'Ondas',
    flow: 'Flujo',
    controls: 'Controles',
    palette: 'Paleta de color',
    speed: 'Velocidad',
    amount: 'Cantidad',
    size: 'Tamaño',
    play: 'Reproducir',
    pause: 'Pausar',
    random: 'Aleatorizar',
    reset: 'Reiniciar',
    export: 'Exportar imagen',
    live: 'ANIMACIÓN EN VIVO',
    paused: 'ANIMACIÓN PAUSADA',
    hint: 'Experimentá con los controles y encontrá tu propio ritmo visual.',
  },
  en: {
    eyebrow: 'EXPERIMENT WITH MOTION',
    title: 'Motion Lab',
    description: 'Bring your ideas to life. Explore motion, rhythm and shapes in real time.',
    particles: 'Particles',
    waves: 'Waves',
    flow: 'Flow',
    controls: 'Controls',
    palette: 'Color palette',
    speed: 'Speed',
    amount: 'Amount',
    size: 'Size',
    play: 'Play',
    pause: 'Pause',
    random: 'Randomize',
    reset: 'Reset',
    export: 'Export image',
    live: 'LIVE ANIMATION',
    paused: 'ANIMATION PAUSED',
    hint: 'Experiment with the controls and find your own visual rhythm.',
  },
}

function makeRandom(seed) {
  let value = seed >>> 0
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0
    return value / 4294967296
  }
}

function MotionLab() {
  const { language } = useLanguage()
  const copy = labels[language] || labels.es
  const canvasRef = useRef(null)
  const frameRef = useRef(0)
  const drawFrameRef = useRef(null)
  const [mode, setMode] = useState('particles')
  const [palette, setPalette] = useState('candy')
  const [speed, setSpeed] = useState(50)
  const [amount, setAmount] = useState(55)
  const [size, setSize] = useState(50)
  const [playing, setPlaying] = useState(true)
  const [seed, setSeed] = useState(17)

  const randomize = useCallback(() => {
    setSeed((current) => current + 7919)
  }, [])

  const reset = () => {
    setMode('particles')
    setPalette('candy')
    setSpeed(50)
    setAmount(55)
    setSize(50)
    setSeed(17)
    setPlaying(true)
  }

  const exportImage = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    // Redraw synchronously before capture so paused/resized canvases are never blank.
    drawFrameRef.current?.(performance.now())
    const link = document.createElement('a')
    link.download = `blackpixel-motion-${mode}.png`
    link.href = canvas.toDataURL('image/png')
    link.click()
  }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const context = canvas.getContext('2d')
    if (!context) return undefined

    let animationId
    let width = 1000
    let height = 650
    let tick = 0
    const colors = palettes[palette]
    const random = makeRandom(seed)
    // A denser, organic nebula inspired by the EchoPulse intro.
    // Keep the nebula visually dense without creating thousands of costly draw calls.
    const count = Math.round(420 + amount * 7)
    const particles = Array.from({ length: count }, () => {
      const x = random() * width
      const wave = Math.sin((x / width) * Math.PI * 2.15 + random() * 1.2)
      const centerY = height * 0.5 + wave * height * 0.13
      const spread = height * (0.12 + random() * 0.27)
      return {
        x,
        y: centerY + (random() - 0.5) * spread * 2,
        originY: centerY,
        vx: (random() - 0.5) * 0.42,
        vy: (random() - 0.5) * 0.32,
        phase: random() * Math.PI * 2,
        drift: 4 + random() * 15,
        radius: 0.65 + random() * (1.5 + size / 55),
        alpha: 0.22 + random() * 0.63,
        color: colors[Math.floor(random() * colors.length)],
        glow: random() > 0.9,
      }
    })

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      // A 1.5x backing store is a good quality/performance balance.
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
    }

    const drawBackground = () => {
      context.globalCompositeOperation = 'source-over'
      context.globalAlpha = 1

      if (mode !== 'particles') {
        context.fillStyle = '#FBFAFE'
        context.fillRect(0, 0, width, height)
        const glow = context.createRadialGradient(width * 0.5, height * 0.5, 10, width * 0.5, height * 0.5, Math.max(width, height) * 0.7)
        glow.addColorStop(0, 'rgba(139,92,246,0.055)')
        glow.addColorStop(1, 'rgba(139,92,246,0)')
        context.fillStyle = glow
        context.fillRect(0, 0, width, height)
        return
      }

      context.fillStyle = '#020309'
      context.fillRect(0, 0, width, height)
      const haze = context.createRadialGradient(width * 0.5, height * 0.5, 8, width * 0.5, height * 0.5, Math.max(width, height) * 0.72)
      haze.addColorStop(0, 'rgba(35, 30, 75, 0.34)')
      haze.addColorStop(0.48, 'rgba(14, 18, 43, 0.17)')
      haze.addColorStop(1, 'rgba(2, 3, 9, 0)')
      context.fillStyle = haze
      context.fillRect(0, 0, width, height)
    }

    const drawParticles = (time) => {
      const motion = 0.3 + speed / 75
      context.save()
      context.globalCompositeOperation = 'lighter'

      particles.forEach((particle) => {
        particle.x += particle.vx * motion
        particle.y += particle.vy * motion
        const organicY = Math.sin(time * 0.00034 + particle.phase) * particle.drift
        const drawY = particle.y + organicY

        if (particle.x < -5) particle.x = width + 5
        if (particle.x > width + 5) particle.x = -5
        if (particle.y < -height * 0.15) particle.y = height * 1.05
        if (particle.y > height * 1.15) particle.y = -height * 0.05

        const twinkle = 0.72 + (Math.sin(time * 0.0011 + particle.phase) + 1) * 0.14
        const radius = particle.radius * (0.88 + twinkle * 0.24)

        if (particle.glow && radius > 1.25) {
          context.beginPath()
          context.arc(particle.x, drawY, radius * (2.4 + size / 80), 0, Math.PI * 2)
          context.fillStyle = particle.color
          context.globalAlpha = particle.alpha * 0.12 * twinkle
          context.shadowColor = particle.color
          context.shadowBlur = 6 + size * 0.045
          context.fill()
          context.shadowBlur = 0
        }

        context.beginPath()
        context.arc(particle.x, drawY, radius, 0, Math.PI * 2)
        context.fillStyle = particle.color
        context.globalAlpha = particle.alpha * twinkle
        context.fill()
      })

      context.restore()
      context.globalAlpha = 1
      context.globalCompositeOperation = 'source-over'
    }

    const drawWaves = (time) => {
      const lines = Math.round(5 + amount / 7)
      for (let line = 0; line < lines; line += 1) {
        const baseline = height * (0.18 + (line / Math.max(1, lines - 1)) * 0.64)
        const amplitude = 12 + size * 0.62 + line * 1.1
        context.beginPath()
        for (let x = 0; x <= width; x += 4) {
          const progress = x / width
          const wave = Math.sin(progress * (5 + line * 0.16) + time * 0.001 * (0.3 + speed / 35) + line * 0.52)
            + Math.sin(progress * 11 - time * 0.0008 + line) * 0.28
          const y = baseline + wave * amplitude * (0.45 + progress * 0.55)
          if (x === 0) context.moveTo(x, y)
          else context.lineTo(x, y)
        }
        context.strokeStyle = colors[line % colors.length]
        context.globalAlpha = 0.45 + (line % 4) * 0.12
        context.lineWidth = 1.5 + size / 45
        context.stroke()
        context.globalAlpha = 1
      }
      const center = context.createRadialGradient(width / 2, height / 2, 2, width / 2, height / 2, width * 0.42)
      center.addColorStop(0, 'rgba(255,255,255,0)')
      center.addColorStop(1, 'rgba(139,92,246,0.045)')
      context.fillStyle = center
      context.fillRect(0, 0, width, height)
    }

    const drawFlow = (time) => {
      const columns = Math.round(15 + amount / 2.8)
      const rows = Math.round(9 + amount / 5)
      const spacingX = width / (columns + 1)
      const spacingY = height / (rows + 1)
      const phase = time * 0.00035 * (0.3 + speed / 30)
      for (let row = 0; row < rows; row += 1) {
        for (let column = 0; column < columns; column += 1) {
          const x = (column + 1) * spacingX
          const y = (row + 1) * spacingY
          const field = Math.sin(x * 0.008 + phase) + Math.cos(y * 0.012 - phase * 1.3)
          const angle = field * 1.45 + Math.sin((x + y) * 0.003 + phase) * 0.8
          const length = 7 + size * 0.24
          const endX = x + Math.cos(angle) * length
          const endY = y + Math.sin(angle) * length
          context.beginPath()
          context.moveTo(x, y)
          context.lineTo(endX, endY)
          context.strokeStyle = colors[(row + column) % colors.length]
          context.globalAlpha = 0.42 + (Math.sin(field + phase) + 1) * 0.22
          context.lineWidth = 1 + size / 70
          context.lineCap = 'round'
          context.stroke()
          context.globalAlpha = 1
        }
      }
    }

    const drawScene = (time = 0) => {
      drawBackground()
      if (mode === 'particles') drawParticles(time)
      if (mode === 'waves') drawWaves(time)
      if (mode === 'flow') drawFlow(time)
    }

    // Export always asks for a fresh frame, even when the animation is paused.
    drawFrameRef.current = drawScene

    const targetFrameInterval = amount >= 85 ? 1000 / 40 : 1000 / 45
    let lastRenderedAt = 0

    const render = (time) => {
      if (!playing) return

      // Skip excess display refreshes to reduce CPU/GPU load, especially at high density.
      if (time - lastRenderedAt >= targetFrameInterval) {
        drawScene(time)
        lastRenderedAt = time
      }

      animationId = window.requestAnimationFrame(render)
    }

    resize()
    const observer = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(() => {
          resize()
          if (!playing) drawScene(0)
        })
      : null
    observer?.observe(canvas)

    if (playing) animationId = window.requestAnimationFrame(render)
    else drawScene(0)

    frameRef.current = animationId || 0
    return () => {
      window.cancelAnimationFrame(animationId)
      observer?.disconnect()
      if (drawFrameRef.current === drawScene) drawFrameRef.current = null
    }
  }, [mode, palette, speed, amount, size, playing, seed])

  return (
    <main className="motion-page">
      <Header />
      <div className="motion-content">
        <div className="motion-heading">
          <div>
            <span className="motion-eyebrow"><Sparkles size={14} /> {copy.eyebrow}</span>
            <h1>{copy.title}</h1>
            <p>{copy.description}</p>
          </div>
          <div className="motion-heading-mark" aria-hidden="true">
            <span /><span /><span /><span /><span />
          </div>
        </div>

        <div className="motion-workspace">
          <aside className="motion-controls">
            <div className="motion-panel-title">
              <Activity size={17} />
              <h2>{copy.controls}</h2>
            </div>

            <div className="motion-control-group">
              <span className="motion-label">{language === 'en' ? 'Experience' : 'Experiencia'}</span>
              <div className="motion-mode-list">
                <button className={mode === 'particles' ? 'active' : ''} onClick={() => setMode('particles')} type="button">
                  <CircleDot size={17} /> {copy.particles}
                </button>
                <button className={mode === 'waves' ? 'active' : ''} onClick={() => setMode('waves')} type="button">
                  <Waves size={17} /> {copy.waves}
                </button>
                <button className={mode === 'flow' ? 'active' : ''} onClick={() => setMode('flow')} type="button">
                  <Wind size={17} /> {copy.flow}
                </button>
              </div>
            </div>

            <div className="motion-control-group">
              <span className="motion-label">{copy.palette}</span>
              <div className="motion-palettes">
                {Object.entries(palettes).map(([name, colors]) => (
                  <button
                    key={name}
                    type="button"
                    className={palette === name ? 'active' : ''}
                    onClick={() => setPalette(name)}
                    aria-label={name}
                    aria-pressed={palette === name}
                  >
                    {colors.map((color) => <span key={color} style={{ backgroundColor: color }} />)}
                  </button>
                ))}
              </div>
            </div>

            <div className="motion-control-group motion-sliders">
              <label htmlFor="motion-speed">{copy.speed}<strong>{speed}%</strong></label>
              <input id="motion-speed" type="range" min="5" max="100" value={speed} onChange={(event) => setSpeed(Number(event.target.value))} />
              <label htmlFor="motion-amount">{copy.amount}<strong>{amount}%</strong></label>
              <input id="motion-amount" type="range" min="10" max="100" value={amount} onChange={(event) => setAmount(Number(event.target.value))} />
              <label htmlFor="motion-size">{copy.size}<strong>{size}%</strong></label>
              <input id="motion-size" type="range" min="10" max="100" value={size} onChange={(event) => setSize(Number(event.target.value))} />
            </div>

            <div className="motion-actions">
              <button type="button" className="motion-random" onClick={randomize}><RefreshCw size={16} /> {copy.random}</button>
              <button type="button" className="motion-reset" onClick={reset}>{copy.reset}</button>
            </div>
          </aside>

          <section className="motion-stage">
            <div className="motion-stage-top">
              <span className="motion-live"><i className={playing ? 'is-playing' : ''} /> {playing ? copy.live : copy.paused}</span>
              <div className="motion-stage-actions">
                <button type="button" onClick={exportImage} title={copy.export} aria-label={copy.export}><Download size={17} /></button>
              </div>
            </div>
            <div className="motion-canvas-wrap">
              <canvas ref={canvasRef} className="motion-canvas" />
              {!playing && <div className="motion-paused-overlay"><span><Pause size={18} /> {copy.paused}</span></div>}
            </div>
            <div className="motion-stage-bottom">
              <p>{copy.hint}</p>
              <button type="button" className="motion-play-button" onClick={() => setPlaying((current) => !current)}>
                {playing ? <Pause size={17} /> : <Play size={17} />}
                {playing ? copy.pause : copy.play}
              </button>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}

export default MotionLab
