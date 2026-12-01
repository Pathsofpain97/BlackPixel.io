
import { useEffect, useRef, useState } from 'react'
import {Download,Shuffle,RotateCcw,SlidersHorizontal,Palette,Sparkles,Shapes,Waves,} from 'lucide-react'

import Header from '../components/Header.jsx'
import { useLanguage } from '../components/LanguageContext.jsx'
import '../styles/creative-studio.css'

const palettes = [
  {
    id: 'sunset',
    name: 'Sunset',
    colors: ['#FF5C8A', '#FFBD4A', '#8B5CF6', '#F7A6C8'],
  },
  {
    id: 'ocean',
    name: 'Ocean',
    colors: ['#21C9B7', '#4C83FF', '#25243A', '#8EDCE8'],
  },
  {
    id: 'candy',
    name: 'Candy',
    colors: ['#FF8ACB', '#8B5CF6', '#4C83FF', '#FFBD4A'],
  },
  {
    id: 'nature',
    name: 'Nature',
    colors: ['#21C9B7', '#7BAE7F', '#D5E8A5', '#FFBD4A'],
  },
]

const experiences = [
  {
    id: 'gradient',
    es: 'Gradient Art',
    en: 'Gradient Art',
    icon: Sparkles,
    presets: [
      { id: 'sunset', es: 'Sunset', en: 'Sunset' },
      { id: 'dream', es: 'Dream', en: 'Dream' },
      { id: 'fresh', es: 'Fresh', en: 'Fresh' },
      { id: 'glow', es: 'Glow', en: 'Glow' },
      { id: 'cosmic', es: 'Cosmic', en: 'Cosmic' },
      { id: 'ocean', es: 'Ocean', en: 'Ocean' },
    ],
  },
  {
    id: 'geometry',
    es: 'Geometry',
    en: 'Geometry',
    icon: Shapes,
    presets: [
      { id: 'circles', es: 'Circles', en: 'Circles' },
      { id: 'squares', es: 'Squares', en: 'Squares' },
      { id: 'triangles', es: 'Triangles', en: 'Triangles' },
      { id: 'lines', es: 'Lines', en: 'Lines' },
      { id: 'mix', es: 'Mix', en: 'Mix' },
      { id: 'orbit', es: 'Orbit', en: 'Orbit' },
    ],
  },
  {
    id: 'patterns',
    es: 'Patterns',
    en: 'Patterns',
    icon: Waves,
    presets: [
      { id: 'dots', es: 'Dots', en: 'Dots' },
      { id: 'lines', es: 'Lines', en: 'Lines' },
      { id: 'shapes', es: 'Shapes', en: 'Shapes' },
      { id: 'waves', es: 'Waves', en: 'Waves' },
      { id: 'grid', es: 'Grid', en: 'Grid' },
      { id: 'organic', es: 'Organic', en: 'Organic' },
    ],
  },
]

const initialColors = palettes[0].colors

function createRandom(seed) {
  let value = seed
  return () => {
    value = (value * 16807) % 2147483647
    return (value - 1) / 2147483646
  }
}

function drawBackground(ctx, colors, preset) {
  const gradient = ctx.createLinearGradient(0, 0, 1000, 1000)

  gradient.addColorStop(0, colors[0])
  gradient.addColorStop(0.48, colors[1])
  gradient.addColorStop(1, colors[2])

  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 1000, 1000)

  const glow = ctx.createRadialGradient(300, 250, 20, 300, 250, 750)
  glow.addColorStop(0, 'rgba(255,255,255,0.24)')
  glow.addColorStop(1, 'rgba(255,255,255,0)')

  ctx.fillStyle = glow
  ctx.fillRect(0, 0, 1000, 1000)

  if (preset === 'cosmic') {
    ctx.fillStyle = 'rgba(25, 20, 55, 0.22)'
    ctx.fillRect(0, 0, 1000, 1000)
  }
}

function drawGradientArt(ctx, colors, preset, amount, rotation, random) {
  drawBackground(ctx, colors, preset)

  const count = 5 + amount

  for (let i = 0; i < count; i++) {
    const x = random() * 1100 - 50
    const y = random() * 1100 - 50
    const radius = 100 + random() * 260

    const gradient = ctx.createRadialGradient(
      x - radius * 0.2,
      y - radius * 0.2,
      10,
      x,
      y,
      radius,
    )

    const color = colors[i % colors.length]
    gradient.addColorStop(0, color)
    gradient.addColorStop(0.65, `${color}CC`)
    gradient.addColorStop(1, `${color}00`)

    ctx.save()
    ctx.globalCompositeOperation = i % 2 ? 'screen' : 'multiply'
    ctx.fillStyle = gradient
    ctx.beginPath()
    ctx.arc(x, y, radius, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  }

  ctx.save()
  ctx.translate(500, 500)
  ctx.rotate((rotation * Math.PI) / 180)

  for (let i = 0; i < 5 + amount / 2; i++) {
    const size = 180 + i * 48

    ctx.beginPath()
    ctx.ellipse(0, 0, size, size * 0.55, i * 0.25, 0, Math.PI * 2)
    ctx.strokeStyle = `${colors[i % colors.length]}99`
    ctx.lineWidth = 18 + random() * 20
    ctx.stroke()
  }

  ctx.restore()

  for (let i = 0; i < amount * 9; i++) {
    const x = random() * 1000
    const y = random() * 1000
    const size = 3 + random() * 13

    ctx.fillStyle = 'rgba(255,255,255,0.45)'
    ctx.beginPath()
    ctx.arc(x, y, size, 0, Math.PI * 2)
    ctx.fill()
  }

  if (preset === 'dream' || preset === 'organic') {
    for (let i = 0; i < 7; i++) {
      const x = random() * 1000
      const y = random() * 1000

      ctx.beginPath()
      ctx.arc(x, y, 35 + random() * 90, 0, Math.PI * 2)
      ctx.fillStyle = `${colors[i % colors.length]}55`
      ctx.fill()
    }
  }
}

function drawGeometry(ctx, colors, preset, amount, rotation, random) {
  drawBackground(ctx, colors, preset)

  ctx.save()
  ctx.translate(500, 500)
  ctx.rotate((rotation * Math.PI) / 180)
  ctx.translate(-500, -500)

  const count = 12 + amount * 5

  if (preset === 'orbit') {
    for (let i = 0; i < 12; i++) {
      ctx.beginPath()
      ctx.ellipse(
        500,
        500,
        100 + i * 35,
        45 + i * 22,
        (i * Math.PI) / 12,
        0,
        Math.PI * 2,
      )
      ctx.strokeStyle = `${colors[i % colors.length]}99`
      ctx.lineWidth = 5 + random() * 8
      ctx.stroke()
    }
  }

  for (let i = 0; i < count; i++) {
    const x = 60 + random() * 880
    const y = 60 + random() * 880
    const size = 35 + random() * (preset === 'mix' ? 180 : 125)
    const color = colors[i % colors.length]
    const type =
      preset === 'circles' ? 0 :
      preset === 'squares' ? 1 :
      preset === 'triangles' ? 2 :
      preset === 'lines' ? 3 :
      Math.floor(random() * 4)

    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(random() * Math.PI * 2)

    ctx.shadowColor = 'rgba(30,20,70,0.2)'
    ctx.shadowBlur = 22

    if (type === 0) {
      ctx.beginPath()
      ctx.arc(0, 0, size / 2, 0, Math.PI * 2)
      ctx.fillStyle = `${color}CC`
      ctx.fill()

      ctx.beginPath()
      ctx.arc(0, 0, size / 3, 0, Math.PI * 2)
      ctx.strokeStyle = 'rgba(255,255,255,0.7)'
      ctx.lineWidth = 5
      ctx.stroke()
    }

    if (type === 1) {
      ctx.fillStyle = `${color}CC`
      ctx.fillRect(-size / 2, -size / 2, size, size)

      ctx.strokeStyle = 'rgba(255,255,255,0.65)'
      ctx.lineWidth = 5
      ctx.strokeRect(-size / 3, -size / 3, size * 0.66, size * 0.66)
    }

    if (type === 2) {
      ctx.beginPath()
      ctx.moveTo(0, -size / 2)
      ctx.lineTo(size / 2, size / 2)
      ctx.lineTo(-size / 2, size / 2)
      ctx.closePath()
      ctx.fillStyle = `${color}DD`
      ctx.fill()
    }

    if (type === 3) {
      ctx.beginPath()
      ctx.moveTo(-size, 0)
      ctx.lineTo(size, 0)
      ctx.strokeStyle = color
      ctx.lineWidth = 8 + random() * 12
      ctx.stroke()
    }

    ctx.restore()
  }

  ctx.restore()

  const overlay = ctx.createLinearGradient(0, 0, 1000, 1000)
  overlay.addColorStop(0, 'rgba(255,255,255,0.12)')
  overlay.addColorStop(1, 'rgba(255,255,255,0)')

  ctx.fillStyle = overlay
  ctx.fillRect(0, 0, 1000, 1000)
}

function drawPatterns(ctx, colors, preset, amount, rotation, random) {
  drawBackground(ctx, colors, preset)

  const spacing = Math.max(24, 100 - amount * 5)

  ctx.save()
  ctx.translate(500, 500)
  ctx.rotate((rotation * Math.PI) / 180)
  ctx.translate(-500, -500)

  if (preset === 'dots') {
    for (let x = -20; x < 1040; x += spacing) {
      for (let y = -20; y < 1040; y += spacing) {
        const size = 4 + random() * (8 + amount * 2)

        ctx.beginPath()
        ctx.arc(x, y, size, 0, Math.PI * 2)
        ctx.fillStyle = colors[Math.floor(random() * colors.length)]
        ctx.fill()
      }
    }
  } else if (preset === 'lines' || preset === 'grid') {
    ctx.strokeStyle = `${colors[3]}99`
    ctx.lineWidth = preset === 'grid' ? 3 : 7

    for (let x = 0; x <= 1000; x += spacing) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, 1000)
      ctx.stroke()
    }

    for (let y = 0; y <= 1000; y += spacing) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(1000, y)
      ctx.stroke()
    }
  } else if (preset === 'waves') {
    for (let i = 0; i < 28 + amount * 2; i++) {
      const y = i * (1000 / (28 + amount * 2))

      ctx.beginPath()
      ctx.moveTo(0, y)

      for (let x = 0; x <= 1000; x += 20) {
        const wave = Math.sin(x * 0.012 + i * 0.35) * (25 + amount * 4)
        ctx.lineTo(x, y + wave)
      }

      ctx.strokeStyle = colors[i % colors.length]
      ctx.globalAlpha = 0.65
      ctx.lineWidth = 4 + random() * 4
      ctx.stroke()
    }
  } else {
    for (let x = -50; x < 1050; x += spacing) {
      for (let y = -50; y < 1050; y += spacing) {
        const size = spacing * (0.25 + random() * 0.35)
        const color = colors[Math.floor(random() * colors.length)]

        ctx.save()
        ctx.translate(x + random() * 25, y + random() * 25)
        ctx.rotate(random() * Math.PI * 2)

        if (preset === 'organic') {
          ctx.beginPath()
          ctx.ellipse(0, 0, size, size * 0.55, 0, 0, Math.PI * 2)
        } else if (random() > 0.5) {
          ctx.beginPath()
          ctx.arc(0, 0, size, 0, Math.PI * 2)
        } else {
          ctx.beginPath()
          ctx.rect(-size, -size, size * 2, size * 2)
        }

        ctx.fillStyle = `${color}CC`
        ctx.fill()
        ctx.restore()
      }
    }
  }

  ctx.restore()
}

function renderArtwork(canvas, config) {
  if (!canvas) return

  const ctx = canvas.getContext('2d')
  const { experience, preset, colors, amount, rotation, seed } = config
  const random = createRandom(seed)

  ctx.clearRect(0, 0, 1000, 1000)

  if (experience === 'gradient') {
    drawGradientArt(ctx, colors, preset, amount, rotation, random)
  } else if (experience === 'geometry') {
    drawGeometry(ctx, colors, preset, amount, rotation, random)
  } else {
    drawPatterns(ctx, colors, preset, amount, rotation, random)
  }
}

function hexToHsv(hex) {
  const value = hex.replace('#', '')
  const r = parseInt(value.slice(0, 2), 16) / 255
  const g = parseInt(value.slice(2, 4), 16) / 255
  const b = parseInt(value.slice(4, 6), 16) / 255

  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const delta = max - min

  let h = 0
  const s = max === 0 ? 0 : delta / max
  const v = max

  if (delta !== 0) {
    if (max === r) h = ((g - b) / delta) % 6
    else if (max === g) h = (b - r) / delta + 2
    else h = (r - g) / delta + 4

    h *= 60
    if (h < 0) h += 360
  }

  return { h, s: s * 100, v: v * 100 }
}

function hsvToHex(h, s, v) {
  s /= 100
  v /= 100

  const c = v * s
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
  const m = v - c

  let r = 0
  let g = 0
  let b = 0

  if (h < 60) [r, g, b] = [c, x, 0]
  else if (h < 120) [r, g, b] = [x, c, 0]
  else if (h < 180) [r, g, b] = [0, c, x]
  else if (h < 240) [r, g, b] = [0, x, c]
  else if (h < 300) [r, g, b] = [x, 0, c]
  else [r, g, b] = [c, 0, x]

  const toHex = (number) =>
    Math.round((number + m) * 255)
      .toString(16)
      .padStart(2, '0')

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase()
}

function hexToRgb(hex) {
  const value = hex.replace('#', '')

  return {
    r: parseInt(value.slice(0, 2), 16),
    g: parseInt(value.slice(2, 4), 16),
    b: parseInt(value.slice(4, 6), 16),
  }
}

function CustomColorPicker({ color, index, changeColor }) {
  const initialColor = hexToHsv(color)

  const [isOpen, setIsOpen] = useState(false)
  const [hue, setHue] = useState(initialColor.h)
  const [saturation, setSaturation] = useState(initialColor.s)
  const [brightness, setBrightness] = useState(initialColor.v)
  const [hex, setHex] = useState(color.toUpperCase())

  const spectrumRef = useRef(null)
  const dragging = useRef(false)

  useEffect(() => {
    const hsv = hexToHsv(color)
    setHue(hsv.h)
    setSaturation(hsv.s)
    setBrightness(hsv.v)
    setHex(color.toUpperCase())
  }, [color])

  const applyColor = (nextHue, nextSaturation, nextBrightness) => {
    const nextColor = hsvToHex(nextHue, nextSaturation, nextBrightness)
    changeColor(index, nextColor)
    setHex(nextColor)
  }

  const updateSpectrum = (event) => {
    if (!spectrumRef.current) return

    const rect = spectrumRef.current.getBoundingClientRect()
    const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width))
    const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height))
    const nextSaturation = x * 100
    const nextBrightness = (1 - y) * 100

    setSaturation(nextSaturation)
    setBrightness(nextBrightness)
    applyColor(hue, nextSaturation, nextBrightness)
  }

  const handlePointerDown = (event) => {
    dragging.current = true
    event.currentTarget.setPointerCapture(event.pointerId)
    updateSpectrum(event)
  }

  const handlePointerMove = (event) => {
    if (dragging.current) updateSpectrum(event)
  }

  const handleHexChange = (event) => {
    const value = event.target.value.toUpperCase()
    setHex(value)

    if (/^#[0-9A-F]{6}$/.test(value)) {
      const hsv = hexToHsv(value)
      setHue(hsv.h)
      setSaturation(hsv.s)
      setBrightness(hsv.v)
      changeColor(index, value)
    }
  }

  const handleHexBlur = () => {
    if (!/^#[0-9A-F]{6}$/.test(hex)) {
      setHex(color.toUpperCase())
    }
  }

  const rgb = hexToRgb(color)

  return (
    <div className="custom-picker">
      <button
        type="button"
        className="custom-picker-trigger"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={`Editar color ${index + 1}`}
        aria-expanded={isOpen}
      >
        <span
          className="custom-picker-swatch"
          style={{ backgroundColor: color }}
        />
        <span className="custom-picker-value">{color.toUpperCase()}</span>
        <span className="custom-picker-arrow">{isOpen ? '⌃' : '⌄'}</span>
      </button>

      {isOpen && (
        <div className="custom-picker-panel">
          <div className="custom-picker-heading">
            <span>Color Studio</span>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Cerrar selector"
            >
              ×
            </button>
          </div>

          <div
            ref={spectrumRef}
            className="color-spectrum"
            style={{ backgroundColor: `hsl(${hue}, 100%, 50%)` }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={() => { dragging.current = false }}
            onPointerCancel={() => { dragging.current = false }}
            role="group"
            aria-label="Espectro de saturación y luminosidad"
          >
            <span
              className="color-spectrum-marker"
              style={{
                left: `${saturation}%`,
                top: `${100 - brightness}%`,
              }}
            />
          </div>

          <div className="color-picker-control">
            <label htmlFor={`hue-${index}`}>Tonalidad</label>
            <div className="hue-control">
              <input
                id={`hue-${index}`}
                type="range"
                min="0"
                max="360"
                value={hue}
                onChange={(event) => {
                  const nextHue = Number(event.target.value)
                  setHue(nextHue)
                  applyColor(nextHue, saturation, brightness)
                }}
                style={{ '--hue': hue }}
              />
            </div>
          </div>

          <div className="color-picker-values">
            <div className="color-picker-hex">
              <label htmlFor={`hex-${index}`}>HEX</label>
              <input
                id={`hex-${index}`}
                type="text"
                value={hex}
                maxLength={7}
                onChange={handleHexChange}
                onBlur={handleHexBlur}
                spellCheck="false"
                aria-label="Código hexadecimal"
              />
            </div>

            <div className="color-picker-rgb">
              <label>RGB</label>
              <span>{rgb.r}, {rgb.g}, {rgb.b}</span>
            </div>
          </div>

          <div className="color-picker-preview">
            <span>Color seleccionado</span>
            <div
              className="color-picker-preview-swatch"
              style={{ backgroundColor: color }}
            />
          </div>
        </div>
      )}
    </div>
  )
}


function CreativeStudio() {
  const { language } = useLanguage()
  const isEnglish = language === 'en'
  const canvasRef = useRef(null)

  const [experience, setExperience] = useState('gradient')
  const [preset, setPreset] = useState('sunset')
  const [palette, setPalette] = useState('sunset')
  const [colors, setColors] = useState(initialColors)
  const [amount, setAmount] = useState(5)
  const [rotation, setRotation] = useState(0)
  const [seed, setSeed] = useState(12345)

  const currentExperience = experiences.find(
    (item) => item.id === experience,
  )

  const currentPalette = palettes.find((item) => item.id === palette)

  const copy = isEnglish
    ? {
        eyebrow: 'YOUR CREATIVE WORKSPACE',
        title: 'Creative Studio',
        description: 'Create, experiment and make something unique.',
        presets: 'Presets',
        palettes: 'Color palettes',
        custom: 'Custom colors',
        amount: 'Complexity',
        rotation: 'Rotation',
        random: 'Randomize',
        reset: 'Reset',
        export: 'Export PNG',
        canvas: 'YOUR CANVAS',
        hint: 'Your creation updates as you experiment',
      }
    : {
        eyebrow: 'TU ESPACIO CREATIVO',
        title: 'Creative Studio',
        description: 'Creá, experimentá y diseñá algo único.',
        presets: 'Presets',
        palettes: 'Paletas de colores',
        custom: 'Colores personalizados',
        amount: 'Complejidad',
        rotation: 'Rotación',
        random: 'Aleatorizar',
        reset: 'Restablecer',
        export: 'Exportar PNG',
        canvas: 'TU CANVAS',
        hint: 'Tu creación cambia mientras experimentás',
      }

  useEffect(() => {
    renderArtwork(canvasRef.current, {
      experience,
      preset,
      colors,
      amount,
      rotation,
      seed,
    })
  }, [experience, preset, colors, amount, rotation, seed])

  function changeExperience(nextExperience) {
    const next = experiences.find((item) => item.id === nextExperience)
    if (!next) return

    setExperience(nextExperience)
    setPreset(next.presets[0].id)
  }

  function changePalette(nextPalette) {
    const selected = palettes.find((item) => item.id === nextPalette)
    if (!selected) return

    setPalette(nextPalette)
    setColors(selected.colors)
  }

  function changeColor(index, value) {
    setPalette('custom')
    setColors((previous) =>
      previous.map((color, i) => (i === index ? value : color)),
    )
  }

  function randomize() {
    setSeed(Math.floor(Math.random() * 1000000))
    setRotation(Math.floor(Math.random() * 360))
  }

  function reset() {
    setExperience('gradient')
    setPreset('sunset')
    setPalette('sunset')
    setColors(initialColors)
    setAmount(5)
    setRotation(0)
    setSeed(12345)
  }

  function exportPNG() {
    const canvas = canvasRef.current
    if (!canvas) return

    const link = document.createElement('a')
    link.download = `blackpixel-${experience}-${preset}.png`
    link.href = canvas.toDataURL('image/png')
    link.click()
  }

  return (
    <div className="studio-page">
      <Header />

      <main className="studio-content">
        <section className="studio-heading">
          <div>
            <span className="studio-eyebrow">
              <Sparkles size={14} />
              {copy.eyebrow}
            </span>
            <h1>{copy.title}</h1>
            <p>{copy.description}</p>
          </div>

          <div className="studio-heading-actions">
            <button className="studio-secondary-button" onClick={reset}>
              <RotateCcw size={16} />
              {copy.reset}
            </button>

            <button className="studio-export-button" onClick={exportPNG}>
              <Download size={17} />
              {copy.export}
            </button>
          </div>
        </section>

        <section className="studio-experience-tabs">
          {experiences.map((item) => {
            const Icon = item.icon

            return (
              <button
                key={item.id}
                className={`studio-tab ${experience === item.id ? 'active' : ''}`}
                onClick={() => changeExperience(item.id)}
              >
                <Icon size={18} />
                {isEnglish ? item.en : item.es}
              </button>
            )
          })}
        </section>

        <section className="studio-workspace">
          <aside className="studio-controls">
            <div className="controls-heading">
              <SlidersHorizontal size={17} />
              <h2>{isEnglish ? 'Controls' : 'Controles'}</h2>
            </div>

            <div className="control-section">
              <div className="control-title">
                <span>{copy.presets}</span>
                <span className="control-count">06</span>
              </div>

              <div className="preset-grid">
                {currentExperience.presets.map((item, index) => (
                  <button
                    key={item.id}
                    className={`preset-button ${preset === item.id ? 'selected' : ''}`}
                    onClick={() => setPreset(item.id)}
                  >
                    <span
                      className={`preset-preview preset-preview-${index + 1} preset-${experience}`}
                    />
                    <span>{isEnglish ? item.en : item.es}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="control-section">
              <div className="control-title">
                <span>{copy.palettes}</span>
                <Palette size={15} />
              </div>

              <div className="palette-list">
                {palettes.map((item) => (
                  <button
                    key={item.id}
                    className={`palette-button ${palette === item.id ? 'selected' : ''}`}
                    onClick={() => changePalette(item.id)}
                    aria-label={item.name}
                    title={item.name}
                  >
                    {item.colors.map((color) => (
                      <span key={color} style={{ background: color }} />
                    ))}
                  </button>
                ))}
              </div>

              <div className="custom-colors-title">{copy.custom}</div>
              <div className="custom-colors">
                {colors.map((color, index) => (
                  <CustomColorPicker
                  key={index}
                  color={color}
                  index={index}
                  changeColor={changeColor}
                  />
                  ))}
              </div>
            </div>

            <div className="control-section slider-section">
              <label className="slider-label">
                <span>{copy.amount}</span>
                <strong>{amount}</strong>
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={amount}
                onChange={(event) => setAmount(Number(event.target.value))}
              />

              <label className="slider-label">
                <span>{copy.rotation}</span>
                <strong>{rotation}°</strong>
              </label>
              <input
                type="range"
                min="0"
                max="360"
                value={rotation}
                onChange={(event) => setRotation(Number(event.target.value))}
              />
            </div>

            <button className="studio-random-button" onClick={randomize}>
              <Shuffle size={16} />
              {copy.random}
            </button>
          </aside>

          <div className="studio-canvas-area">
            <div className="canvas-topbar">
              <span>{copy.canvas}</span>
              <span className="canvas-format">1000 × 1000 PX</span>
            </div>

            <div className="canvas-frame">
              <canvas
                ref={canvasRef}
                width="1000"
                height="1000"
                aria-label={isEnglish ? 'Creative artwork preview' : 'Vista previa de la creación'}
              />
            </div>

            <div className="canvas-footer">
              <span>
                <span className="canvas-status-dot" />
                {copy.hint}
              </span>
              <span>BLACKPIXEL / 01</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default CreativeStudio
