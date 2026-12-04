const tones = ['#7858ae', '#9675d0', '#b794ed', '#dabcf9', '#f3e8ff']
const cameraDistance = 3.25

function drawVisor(context, points, width, height, progress) {
  const yaw = progress * .68
  const pitch = progress * .19
  const cosYaw = Math.cos(yaw), sinYaw = Math.sin(yaw)
  const cosPitch = Math.cos(pitch), sinPitch = Math.sin(pitch)
  const scale = Math.min(width * .54, height * .72)
  const dot = Math.max(.48, Math.min(width, height) * .0038)
  const paths = tones.map(() => new Path2D())

  for (let index = 0; index < points.length; index += 6) {
    const x = points[index] / 32767, y = points[index + 1] / 32767, z = points[index + 2] / 32767
    const nx = points[index + 3] / 32767, ny = points[index + 4] / 32767, nz = points[index + 5] / 32767
    const facing = (nx * sinYaw + nz * cosYaw) * cosPitch + ny * sinPitch
    if (facing <= .02) continue

    const horizontal = x * cosYaw - z * sinYaw
    const depth = x * sinYaw + z * cosYaw
    const vertical = y * cosPitch - depth * sinPitch
    const perspective = cameraDistance / (cameraDistance - (depth * cosPitch + y * sinPitch))
    const cx = width / 2 + horizontal * scale * perspective
    const cy = height / 2 - vertical * scale * perspective
    const shade = Math.min(4, Math.floor(facing * 3.4 + (index % 23) * .06))
    paths[shade].moveTo(cx + dot, cy)
    paths[shade].arc(cx, cy, dot, 0, Math.PI * 2)
  }
  context.clearRect(0, 0, width, height)
  paths.forEach((path, index) => {
    context.fillStyle = tones[index]
    context.fill(path)
  })
}

export async function showHeadsetStory(panel, section, header) {
  const steps = [...section.querySelectorAll('.how-steps li')]
  const action = section.querySelector('.how-action')
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('2d')
  if (!context) return
  canvas.setAttribute('aria-hidden', 'true')

  const response = await fetch(`${import.meta.env.BASE_URL}modelos/visor-pontos.bin`)
  if (!response.ok) throw new Error('Não foi possível carregar o visor pontilhado')
  const points = new Int16Array(await response.arrayBuffer())
  if (points.length < 6 || points.length % 6) throw new Error('Geometria inválida')
  panel.append(canvas)

  let frame
  let lastProgress
  let lastWidth, lastHeight, lastRatio

  function update() {
    frame = undefined
    const viewport = window.innerHeight
    const heading = section.getBoundingClientRect()
    const bounds = steps.map(step => step.getBoundingClientRect())
    const line = Math.max(header.offsetHeight + 28, viewport * .68)
    const start = heading.top
    const actionBounds = action.getBoundingClientRect()
    const end = actionBounds.bottom
    const travel = (line - start) / Math.max(1, end - start)
    const progress = Math.min(1, Math.max(0, travel))
    const active = bounds.findLastIndex(bound => bound.top <= line)
    steps.forEach((step, index) => step.toggleAttribute('data-current', index === active))
    action.toggleAttribute('data-revealed', actionBounds.top <= viewport - 16)

    const width = panel.clientWidth
    const height = panel.clientHeight
    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    if (!width || !height) return
    if (width !== lastWidth || height !== lastHeight || ratio !== lastRatio) {
      lastWidth = width
      lastHeight = height
      lastRatio = ratio
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      lastProgress = undefined
    }
    if (progress === lastProgress) return
    lastProgress = progress
    drawVisor(context, points, width, height, progress)
  }

  function schedule() {
    frame ??= requestAnimationFrame(update)
  }

  const resize = new ResizeObserver(schedule)
  resize.observe(panel)
  resize.observe(section)
  resize.observe(header)
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', schedule)
  update()
  section.setAttribute('data-tracking', '')
  panel.classList.add('is-rotating')
}

