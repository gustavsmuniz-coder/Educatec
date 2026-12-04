import { Vector3 } from 'three'
import { Capsule } from 'three/addons/math/Capsule.js'
import { Octree } from 'three/addons/math/Octree.js'

const spawn = new Vector3(19, .055, 72.52)
const bodyRadius = .22
const eyeHeight = 1.58
const headCenterHeight = 1.47
const stepHeight = .36
const gravity = 18
const topSpeed = 3.25

class WalkOctree extends Octree {
  build() {
    this.calcBox()
    // Metre-scale cells avoid over-subdividing detailed railings and furniture.
    this.split(this.maxLevel - 6)
    return this
  }
}

export function createWalker(model) {
  const world = new WalkOctree().fromGraphNode(model)
  const body = new Capsule(new Vector3(), new Vector3(), bodyRadius)
  const previous = body.clone()
  const stepped = body.clone()
  const displacement = new Vector3()
  const correction = new Vector3()
  const lift = new Vector3(0, stepHeight, 0)
  let verticalSpeed = 0
  let grounded = false

  function reset() {
    body.start.copy(spawn).y += bodyRadius
    body.end.copy(spawn).y += headCenterHeight
    verticalSpeed = 0
    grounded = false
  }

  function resolve(capsule) {
    let touchedGround = false
    for (let pass = 0; pass < 3; pass++) {
      const hit = world.capsuleIntersect(capsule)
      if (!hit || hit.depth < 1e-5) break
      touchedGround ||= hit.normal.y > .55
      capsule.translate(correction.copy(hit.normal).multiplyScalar(hit.depth + 1e-4))
    }
    return touchedGround
  }

  function advance(x, z, dt) {
    const dx = x * topSpeed * dt
    const dz = z * topSpeed * dt
    const lengthSquared = dx * dx + dz * dz
    if (lengthSquared) {
      previous.copy(body)
      body.translate(displacement.set(dx, 0, dz))
      resolve(body)
      const progress = (body.start.x - previous.start.x) * dx + (body.start.z - previous.start.z) * dz

      // Retry a blocked horizontal step at tread height, then settle with gravity.
      if (grounded && progress < lengthSquared * .8) {
        stepped.copy(previous).translate(lift).translate(displacement)
        resolve(stepped)
        const raisedProgress = (stepped.start.x - previous.start.x) * dx + (stepped.start.z - previous.start.z) * dz
        if (raisedProgress >= lengthSquared * .9 && stepped.start.y > previous.start.y + .12) {
          body.copy(stepped)
        }
      }
    }

    verticalSpeed = Math.max(verticalSpeed - gravity * dt, -12)
    body.translate(displacement.set(0, verticalSpeed * dt, 0))
    grounded = resolve(body)
    if (grounded) verticalSpeed = 0
    if (body.start.y < -8) reset()
  }

  reset()
  return {
    reset,
    update(x, z, dt) {
      // Fixed-size substeps keep the capsule from crossing thin walls after a slow frame.
      const substeps = Math.max(1, Math.ceil(dt * 120))
      for (let i = 0; i < substeps; i++) advance(x, z, dt / substeps)
      return !grounded
    },
    eye(target) {
      target.copy(body.start)
      target.y += eyeHeight - bodyRadius
    },
  }
}

