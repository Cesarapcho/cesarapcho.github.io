import { useEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'

const turn = Math.PI * 2
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))
const mix = (from: number, to: number, amount: number) => from + (to - from) * amount

type Point = {
  angle: number
  radius: number
  depth: number
  scatter: number
  size: number
  glow: boolean
  starX: number
  starY: number
  offsetX: number
  offsetY: number
}

const colors = {
  dark: [
    ['#66d8e9', 'rgba(49,214,251,.58)', '#c5faff'],
    ['#729dfb', 'rgba(65,130,255,.59)', '#c5d6ff'],
    ['#d9f4ff', 'rgba(123,222,255,.65)', '#f7feff'],
  ],
  light: [
    ['#087b97', 'rgba(5,167,203,.31)', '#00607d'],
    ['#336db6', 'rgba(72,128,222,.35)', '#194f9f'],
    ['#4a9fba', 'rgba(24,150,199,.34)', '#166989'],
  ],
}

function createPoints(count: number) {
  // A fixed seed keeps the scene recognizable across reloads and theme changes.
  let seed = 7819
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }

  const ring: Point[][] = [[], [], []]
  const sky: Point[] = []
  const starCount = Math.round(count * .09)
  for (let index = 0; index < count - starCount; index += 1) {
    const cluster = index % 2 === 0 ? 1.62 : 4.63
    const angle = (index % 7 < 2 ? cluster + (random() + random() - 1) * 1.34 : random() * turn)
    const lane = index % 7
    const dust = random() < .19
    const cross = dust ? random() * turn : lane * turn / 7 + angle * .76 + Math.sin(angle * 2.4) * .49 + (random() - .5) * .32
    const tube = dust ? .29 + random() * .31 : .20 + (lane % 3) * .043 + random() * .061
    const strand = Math.sin(angle * 3 + .66) * .15 + Math.sin(angle * 2) * .055
    const size = dust ? random() * .44 : random()
    const family = random()
    const point = {
      angle,
      radius: 1.34 + Math.cos(cross) * tube + strand,
      depth: Math.sin(cross) * tube * 1.23 + Math.sin(angle * 2 + .75) * .14,
      scatter: random(),
      size,
      glow: size > .905,
      starX: 0,
      starY: 0,
      offsetX: 0,
      offsetY: 0,
    }
    ring[family < .51 ? 0 : family < .84 ? 1 : 2].push(point)
    sky.push(point)
  }

  // Space the destinations evenly, with seeded jitter so the sky has no visible grid.
  const columns = count > 1000 ? 51 : 25
  const rows = Math.ceil(sky.length / columns)
  const cellOrder = Array.from({ length: columns * rows }, (_, index) => index)
  for (let index = cellOrder.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(random() * (index + 1))
    const cell = cellOrder[index]
    cellOrder[index] = cellOrder[swap]
    cellOrder[swap] = cell
  }
  for (let index = 0; index < sky.length; index += 1) {
    const cell = cellOrder[index]
    sky[index].starX = (cell % columns + random()) / columns
    sky[index].starY = (Math.floor(cell / columns) + random()) / rows
  }

  const stars = Array.from({ length: starCount }, () => ({
    x: random(),
    y: random(),
    size: .45 + random() ** 2 * 1.1,
  }))
  return { ring, stars }
}

function createGlow(halo: string, core: string) {
  const sprite = document.createElement('canvas')
  sprite.width = sprite.height = 48
  const brush = sprite.getContext('2d')
  if (!brush) return sprite
  const glow = brush.createRadialGradient(24, 24, 0, 24, 24, 24)
  glow.addColorStop(0, halo)
  glow.addColorStop(.28, halo)
  glow.addColorStop(1, 'transparent')
  brush.fillStyle = glow
  brush.fillRect(0, 0, 48, 48)
  brush.fillStyle = core
  brush.beginPath()
  brush.arc(24, 24, 4, 0, turn)
  brush.fill()
  return sprite
}

function createScene(canvas: HTMLCanvasElement, onReady: (ready: boolean) => void) {
  const context = canvas.getContext('2d')
  if (!context) return
  const brush = context
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)')
  const compact = matchMedia('(max-width: 760px)')
  let palette = colors.dark
  let sprites: HTMLCanvasElement[] = []
  let points: ReturnType<typeof createPoints> | undefined
  let bounds: DOMRect
  let heroArea: HTMLElement | null = null
  let heroLayout: HTMLElement | null = null
  let heroBounds: DOMRect | undefined
  let width = 0
  let height = 0
  let pixelRatio = 1
  let sceneCompact = false
  let needsMeasure = true
  let needsPaint = true
  let ready = false
  let paused = true
  let lost = false
  let pointerX: number | undefined
  let pointerY = 0
  let opening = 0
  let targetOpening = 0
  let scrollRange = 1
  let elapsed = 0
  let lastFrame = 0
  let request: number | null = null

  function measure() {
    bounds = canvas.getBoundingClientRect()
    heroBounds = heroArea?.getBoundingClientRect()
    const w = Math.round(bounds.width)
    const h = Math.round(bounds.height)
    const isCompact = compact.matches
    needsMeasure = false
    if (!w || !h) return
    const ratio = Math.min(devicePixelRatio || 1, isCompact ? 1.4 : 1.5, Math.sqrt(2_500_000 / (w * h)))
    if (w !== width || h !== height || ratio !== pixelRatio) {
      width = w
      height = h
      pixelRatio = ratio
      canvas.width = Math.round(w * ratio)
      canvas.height = Math.round(h * ratio)
      brush.setTransform(ratio, 0, 0, ratio, 0, 0)
      needsPaint = true
    }
    if (!points || sceneCompact !== isCompact) {
      sceneCompact = isCompact
      points = createPoints(isCompact ? 680 : 1920)
      needsPaint = true
    }
    scrollRange = heroBounds ? Math.max(1, heroBounds.bottom + scrollY) : 1
    targetOpening = heroBounds ? clamp(scrollY / scrollRange, 0, 1) : 1
  }

  function draw(delta: number) {
    if (needsMeasure) measure()
    if (!points || !width || !height) return
    needsPaint = false
    brush.clearRect(0, 0, width, height)
    const mobile = sceneCompact
    const spread = opening * opening * (3 - 2 * opening)
    const heroWidth = heroBounds?.width ?? width
    const heroHeight = heroBounds?.height ?? height
    const heroLeft = (heroBounds?.left ?? bounds.left) - bounds.left
    const heroTop = (heroBounds?.top ?? bounds.top) - bounds.top
    const centerX = heroLeft + heroWidth * (mobile ? .5 : .709 - spread * .028)
    const centerY = heroTop + heroHeight * (mobile ? .47 + spread * .04 : .493 + spread * .074)
    const scale = mobile ? Math.min(heroWidth * .225, heroHeight * .27) : Math.min(heroWidth * .137, heroHeight * .285)
    const spin = -.27 + spread * .51 + Math.sin(elapsed * .22) * .052
    const pitch = .66 + spread * .37 + Math.sin(elapsed * .27) * .042
    const roll = -.25 - spread * .35
    const cosPitch = Math.cos(pitch)
    const sinPitch = Math.sin(pitch)
    const cosRoll = Math.cos(roll)
    const sinRoll = Math.sin(roll)
    const localX = pointerX === undefined ? -10_000 : pointerX - bounds.left
    const localY = pointerY - bounds.top
    const influence = Math.min(width * .28, mix(148, 114, spread))
    const maxPush = mix(44, 17, spread)
    const smooth = 1 - Math.exp(-delta * 10)
    const starDriftX = Math.sin(elapsed * .31) * 6
    const starDriftY = Math.sin(elapsed * .22) * 5

    brush.fillStyle = palette[1][0]
    brush.globalAlpha = mix(.31, .23, spread)
    brush.beginPath()
    for (const star of points.stars) {
      const x = star.x * width - starDriftX * .52
      const y = star.y * height - starDriftY * .69
      const size = star.size * (mobile || star.x > .4 ? 1 : .65)
      brush.rect(x, y, size, size)
    }
    brush.fill()

    for (let family = 0; family < points.ring.length; family += 1) {
      brush.fillStyle = palette[family][0]
      brush.globalAlpha = mix(.88, .58, spread)
      brush.beginPath()
      for (const point of points.ring[family]) {
        const drift = .22 + point.scatter * .78
        let baseX = point.starX * width + starDriftX * drift
        let baseY = point.starY * height + starDriftY * drift
        let size = .64 + point.size ** 2 * (mobile ? 1.05 : 1.42)
        if (spread < 1) {
          // As the ribbon opens, each point travels from its orbit to its place in the sky.
          const angle = point.angle + spin + spread * (.60 - point.angle / turn * .95)
          const radius = point.radius + spread * (.15 + .38 * point.scatter)
          const x = Math.cos(angle) * radius
          const y = Math.sin(angle) * radius
          const depth = point.depth + spread * (point.scatter - .5) * .92
          const tilt = y * cosPitch - depth * sinPitch
          const z = y * sinPitch + depth * cosPitch
          const perspective = 4.8 / (4.8 - z)
          baseX = mix(centerX + (x * cosRoll - tilt * sinRoll) * perspective * scale, baseX, spread)
          baseY = mix(centerY + (x * sinRoll + tilt * cosRoll) * perspective * scale, baseY, spread)
          size = mix((.71 + point.size ** 2 * (mobile ? 1.55 : 2.15)) * perspective, size, spread)
        }
        const dx = baseX - localX
        const dy = baseY - localY
        const distance = dx * dx + dy * dy
        let pushX = 0
        let pushY = 0
        if (distance < influence * influence) {
          const length = Math.sqrt(distance)
          const pressure = (1 - length / influence) ** 1.45 * maxPush
          // The soft center keeps the direction stable when a point crosses the pointer.
          const factor = pressure / Math.max(4, length)
          pushX = dx * factor
          pushY = dy * factor
        }
        point.offsetX += (pushX - point.offsetX) * smooth
        point.offsetY += (pushY - point.offsetY) * smooth
        const px = baseX + point.offsetX
        const py = baseY + point.offsetY
        if (point.glow) {
          const glowSize = size * mix(point.scatter > .84 ? 12.5 : 7.5, point.scatter > .78 ? 7 : 2.6, spread)
          brush.drawImage(sprites[family], px - glowSize / 2, py - glowSize / 2, glowSize, glowSize)
        } else {
          brush.rect(px - size / 2, py - size / 2, size, size)
        }
      }
      brush.fill()
    }
  }

  function setReady(value: boolean) {
    if (value === ready) return
    ready = value
    onReady(value)
  }

  function stop() {
    if (request !== null) cancelAnimationFrame(request)
    request = null
    lastFrame = 0
  }

  function canRun() {
    return !document.hidden && !reduced.matches && !lost
  }

  function tick(now: number) {
    request = null
    if (!canRun() || paused) return
    const interval = now - lastFrame
    if (!lastFrame || interval >= (sceneCompact || (opening === 1 && targetOpening === 1 && !needsMeasure) ? 30 : 14)) {
      const step = lastFrame ? Math.min(interval / 1000, .05) : 0
      if (needsMeasure) measure()
      opening += (targetOpening - opening) * (1 - Math.exp(-step * 11))
      if (Math.abs(targetOpening - opening) < .002) opening = targetOpening
      elapsed += step
      draw(step)
      lastFrame = now
    }
    request = requestAnimationFrame(tick)
  }

  function refresh() {
    if (reduced.matches || lost) setReady(false)
    if (!canRun()) {
      leave()
      stop()
      return
    }
    if (!ready || needsMeasure) measure()
    if (!width || !height) return
    if (paused) {
      stop()
    } else {
      if (!ready) opening = targetOpening
      if (!ready || needsPaint) draw(0)
      if (request === null) request = requestAnimationFrame(tick)
    }
    setReady(true)
  }

  function resize() {
    needsMeasure = true
    refresh()
  }

  function markScroll() {
    if (!paused && heroArea && (opening !== 1 || scrollY < scrollRange)) needsMeasure = true
  }

  function move(event: PointerEvent) {
    if (finePointer.matches && (event.pointerType === 'mouse' || event.pointerType === 'pen')) {
      pointerX = event.clientX
      pointerY = event.clientY
    }
  }

  function leave() {
    pointerX = undefined
  }

  function contextLost() {
    lost = true
    refresh()
  }

  function contextRestored() {
    lost = false
    brush.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    resize()
  }

  const dimensions = new ResizeObserver(resize)
  dimensions.observe(canvas)
  window.addEventListener('resize', resize, { passive: true })
  window.addEventListener('scroll', markScroll, { passive: true })
  document.addEventListener('visibilitychange', refresh)
  reduced.addEventListener('change', refresh)
  finePointer.addEventListener('change', leave)
  window.addEventListener('pointermove', move, { passive: true })
  window.addEventListener('pointercancel', leave, { passive: true })
  window.addEventListener('blur', leave)
  document.documentElement.addEventListener('pointerleave', leave)
  canvas.addEventListener('contextlost', contextLost)
  canvas.addEventListener('contextrestored', contextRestored)

  return {
    update(light: boolean, nextPaused: boolean, nextHeroArea: HTMLElement | null) {
      const layoutChanged = nextHeroArea !== heroArea
      if (layoutChanged) {
        if (heroLayout) dimensions.unobserve(heroLayout)
        heroArea = nextHeroArea
        heroLayout = nextHeroArea?.parentElement ?? null
        if (heroLayout) dimensions.observe(heroLayout)
      }
      if (layoutChanged || (paused && !nextPaused)) {
        measure()
        opening = targetOpening
        needsPaint = true
      }
      paused = nextPaused
      const nextPalette = light ? colors.light : colors.dark
      if (!sprites.length || palette !== nextPalette) {
        palette = nextPalette
        sprites = palette.map(([, halo, core]) => createGlow(halo, core))
        needsPaint = true
      }
      refresh()
    },
    dispose() {
      stop()
      dimensions.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', markScroll)
      document.removeEventListener('visibilitychange', refresh)
      reduced.removeEventListener('change', refresh)
      finePointer.removeEventListener('change', leave)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointercancel', leave)
      window.removeEventListener('blur', leave)
      document.documentElement.removeEventListener('pointerleave', leave)
      canvas.removeEventListener('contextlost', contextLost)
      canvas.removeEventListener('contextrestored', contextRestored)
    },
  }
}

export function usePortfolioParticles(
  hero: RefObject<HTMLDivElement | null>,
  canvas: RefObject<HTMLCanvasElement | null>,
  light: boolean,
  paused: boolean,
  recruiter: boolean,
) {
  const [ready, setReady] = useState(false)
  const scene = useRef<ReturnType<typeof createScene>>(undefined)

  useEffect(() => {
    if (!canvas.current || !window.ResizeObserver) return
    scene.current = createScene(canvas.current, setReady)
    return () => scene.current?.dispose()
  }, [canvas])

  useEffect(() => {
    scene.current?.update(light, paused, recruiter ? null : hero.current)
  }, [light, paused, recruiter, hero])

  return ready
}
