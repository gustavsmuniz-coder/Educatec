import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { createWalker } from './first-person.js'

const modelUrl = `${import.meta.env.BASE_URL}modelos/laboratorio.glb`
const floorHeights = [1.26, 4.39, 7.56]
const overviewAngle = new THREE.Vector3(0.8, 0.65, 1).normalize()
const floorAngle = new THREE.Vector3(0.4, 1.25, 0.5).normalize()


export async function createScene(slot, markers, onFailure, onProgress, initialFloor) {
  const { scene: model } = await new GLTFLoader().loadAsync(modelUrl, onProgress)
  const building = new THREE.Box3().setFromObject(model)
  if (building.isEmpty()) throw new Error('Modelo do laboratório vazio')

  const renderer = new THREE.WebGLRenderer({ antialias: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.setClearColor(0x160e25)
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.25
  const canvas = renderer.domElement
  canvas.setAttribute('aria-hidden', 'true')
  slot.append(canvas)

  const scene = new THREE.Scene()
  scene.add(model, new THREE.HemisphereLight(0xfff9ef, 0xa9a3c7, 2.2))
  const key = new THREE.DirectionalLight(0xfff5e6, 2)
  key.position.set(15, 30, 15)
  scene.add(key)

  const camera = new THREE.PerspectiveCamera(38, 1, .1, 600)
  const controls = new OrbitControls(camera, canvas)
  controls.enablePan = false
  controls.enableZoom = false
  controls.minPolarAngle = .18
  controls.maxPolarAngle = Math.PI / 2 - .06
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const projected = new THREE.Vector3()
  const center = building.getCenter(new THREE.Vector3())
  const buildingRadius = building.getBoundingSphere(new THREE.Sphere()).radius
  const upperFloor = model.children.find(part => part.userData.level === 1)
  const rooms = upperFloor ? new THREE.Box3().setFromObject(upperFloor) : building
  const roomCenter = rooms.getCenter(new THREE.Vector3())
  const roomSize = rooms.getSize(new THREE.Vector3())
  const floorRadius = Math.hypot(roomSize.x, roomSize.z) / 2
  const movement = new THREE.Vector2()
  let walker
  let yaw, pitch, lastWalkTime, falling
  let floor = -1
  let savedView
  let animation, pending = false, visible = true, disposed = false, sized = false

  function render() {
    renderer.render(scene, camera)
    if (savedView) return
    markers.forEach((marker, index) => {
      projected.set(roomCenter.x + (index - 1) * roomSize.x * .28, floorHeights[index] + 1.8, rooms.max.z).project(camera)
      marker.style.left = `${(projected.x + 1) * 50}%`
      marker.style.top = `${(1 - projected.y) * 50}%`
      marker.hidden = (floor >= 0 && index !== floor) || Math.abs(projected.x) > .94 || Math.abs(projected.y) > .87 || Math.abs(projected.z) > 1
    })
  }

  function resetPlayer() {
    walker.reset()
    yaw = Math.PI / 2
    pitch = 0
    walker.eye(camera.position)
    camera.rotation.set(pitch, yaw, 0, 'YXZ')
    lastWalkTime = performance.now()
    falling = true
    schedule()
  }

  function tick(now) {
    pending = false
    if (disposed || !visible) return
    if (savedView) {
      const moving = movement.lengthSq() > 0
      const dt = THREE.MathUtils.clamp((now - lastWalkTime) / 1000, 0, .05)
      lastWalkTime = now
      if (dt > 0 && (moving || falling)) {
        const sin = Math.sin(yaw)
        const cos = Math.cos(yaw)
        falling = walker.update(movement.x * cos - movement.y * sin, -movement.x * sin - movement.y * cos, dt)
        walker.eye(camera.position)
      }
      render()
      if (moving || falling) schedule()
      return
    }
    if (animation) {
      const progress = Math.min((now - animation.start) / 650, 1)
      const eased = 1 - (1 - progress) ** 3
      camera.position.lerpVectors(animation.from, animation.position, eased)
      controls.target.lerpVectors(animation.targetFrom, animation.target, eased)
      controls.update()
      if (progress === 1) animation = null
    }
    render()
    if (animation) schedule()
  }

  function schedule() {
    if (!pending && !disposed && visible) {
      pending = true
      requestAnimationFrame(tick)
    }
  }

  function frame(position, target, instant = false) {
    if (instant || reduced.matches) {
      animation = null
      camera.position.copy(position)
      controls.target.copy(target)
      controls.update()
    } else {
      animation = { from: camera.position.clone(), targetFrom: controls.target.clone(), position, target, start: performance.now() }
    }
    schedule()
  }

  function fit(instant) {
    const target = floor < 0 ? center : roomCenter.clone().setY(floorHeights[floor] + .8)
    const verticalAngle = THREE.MathUtils.degToRad(camera.fov / 2)
    const horizontalAngle = Math.atan(Math.tan(verticalAngle) * camera.aspect)
    const radius = floor < 0 ? buildingRadius * .9 : floorRadius * 1.05
    const distance = radius / Math.sin(Math.min(verticalAngle, horizontalAngle))
    const angle = floor < 0 ? overviewAngle : floorAngle
    frame(target.clone().addScaledVector(angle, distance), target, instant)
  }

  function selectFloor(index, instant = false) {
    floor = index
    for (const part of model.children) {
      const { level, roof } = part.userData
      part.visible = floor < 0 || (level === floor && !roof)
    }
    if (!savedView) fit(instant)
  }

  function resizeCanvas() {
    const width = slot.clientWidth
    const height = slot.clientHeight
    if (!width || !height) return
    const aspect = width / height
    const reframing = !sized || Math.abs(camera.aspect - aspect) > .12
    sized = true
    camera.aspect = aspect
    camera.updateProjectionMatrix()
    renderer.setSize(width, height, false)
    if (reframing && !savedView) fit(true)
    schedule()
  }

  function dispose() {
    disposed = true
    resize.disconnect()
    observer?.disconnect()
    reduced.removeEventListener('change', syncMotion)
    controls.dispose()
    renderer.dispose()
    canvas.remove()
  }

  const resize = new ResizeObserver(resizeCanvas)
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    schedule()
  }) : null

  controls.addEventListener('start', () => { animation = null })
  controls.addEventListener('change', schedule)
  function syncMotion() {
    if (reduced.matches && animation) frame(animation.position, animation.target, true)
  }
  reduced.addEventListener('change', syncMotion)
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault()
    dispose()
    onFailure()
  }, { once: true })

  try {
    selectFloor(initialFloor, true)
    resizeCanvas()
    render()
  } catch (error) {
    dispose()
    throw error
  }
  resize.observe(slot)
  observer?.observe(slot)

  return {
    setVisor(open) {
      if (open) {
        if (savedView) return
        walker ??= createWalker(model)
        savedView = { floor, position: camera.position.clone(), target: controls.target.clone() }
        animation = null
        controls.enabled = false
        resizeCanvas()
        selectFloor(-1, true)
        resetPlayer()
      } else if (savedView) {
        const previous = savedView
        savedView = undefined
        movement.set(0, 0)
        controls.enabled = true
        resizeCanvas()
        selectFloor(previous.floor, true)
        frame(previous.position, previous.target, true)
      }
    },
    move(x, y) {
      if (!savedView) return
      if (!falling && movement.lengthSq() === 0) lastWalkTime = performance.now()
      movement.set(x, y)
      if (movement.lengthSq() > 0) schedule()
    },
    look(dx, dy) {
      if (!savedView) return
      yaw -= dx * .004
      pitch = THREE.MathUtils.clamp(pitch - dy * .004, -1.25, 1.25)
      camera.rotation.set(pitch, yaw, 0, 'YXZ')
      schedule()
    },
    resetPlayer,
    reset: () => selectFloor(-1),
    focus: (index, instant) => selectFloor(index, instant),
    command(action) {
      if (action === 'reset') return fit()
      const target = controls.target.clone()
      const offset = camera.position.clone().sub(target)
      if (action === 'left' || action === 'right') {
        offset.applyAxisAngle(new THREE.Vector3(0, 1, 0), action === 'left' ? -.3 : .3)
      } else {
        offset.setLength(THREE.MathUtils.clamp(offset.length() * (action === 'in' ? .8 : 1.25), 12, 400))
      }
      frame(target.clone().add(offset), target)
    },
  }
}

