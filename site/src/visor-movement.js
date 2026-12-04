export function bindVisorMovement(dialog, joystick, { move, view, look }) {
  const directions = {
    arrowup: [0, 1], w: [0, 1],
    arrowdown: [0, -1], s: [0, -1],
    arrowleft: [-1, 0], a: [-1, 0],
    arrowright: [1, 0], d: [1, 0],
  }
  const keys = new Set()
  let pointerId = null
  let pointerX = 0
  let pointerY = 0
  let lookPointer = null
  let lastX, lastY

  view.addEventListener('pointerdown', event => {
    if (!dialog.open || lookPointer !== null || event.button !== 0) return
    lookPointer = event.pointerId
    lastX = event.clientX
    lastY = event.clientY
    view.setPointerCapture(lookPointer)
  })
  view.addEventListener('pointermove', event => {
    if (event.pointerId !== lookPointer) return
    look(event.clientX - lastX, event.clientY - lastY)
    lastX = event.clientX
    lastY = event.clientY
  })
  for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    view.addEventListener(event, event => {
      if (event.pointerId === lookPointer) lookPointer = null
    })
  }

  function update() {
    let x = pointerX
    let y = pointerY
    if (pointerId === null) {
      for (const key of keys) {
        const [dx, dy] = directions[key]
        x += dx
        y += dy
      }
    }
    const length = Math.max(1, Math.hypot(x, y))
    x /= length
    y /= length
    joystick.style.setProperty('--joystick-x', x)
    joystick.style.setProperty('--joystick-y', -y)
    move(x, y)
  }

  function readPointer(event) {
    const { left, top, width, height } = joystick.getBoundingClientRect()
    const travel = width * .31
    const x = (event.clientX - left - width / 2) / travel
    const y = (top + height / 2 - event.clientY) / travel
    const distance = Math.hypot(x, y)
    const deadZone = .12
    const strength = Math.min(1, Math.max(0, (distance - deadZone) / (1 - deadZone)))
    pointerX = distance ? x / distance * strength : 0
    pointerY = distance ? y / distance * strength : 0
    update()
  }

  joystick.addEventListener('pointerdown', event => {
    if (!dialog.open || pointerId !== null || event.button !== 0) return
    pointerId = event.pointerId
    joystick.setPointerCapture(pointerId)
    readPointer(event)
  })
  joystick.addEventListener('pointermove', event => {
    if (event.pointerId === pointerId) readPointer(event)
  })

  function releasePointer(event) {
    if (event.pointerId !== pointerId) return
    pointerId = null
    pointerX = pointerY = 0
    update()
  }
  for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    joystick.addEventListener(event, releasePointer)
  }

  dialog.addEventListener('keydown', event => {
    const key = event.key.toLowerCase()
    if (!Object.hasOwn(directions, key) || event.altKey || event.ctrlKey || event.metaKey) return
    event.preventDefault()
    keys.add(key)
    update()
  })
  window.addEventListener('keyup', event => {
    if (keys.delete(event.key.toLowerCase())) update()
  })

  function stop() {
    const capturedPointer = pointerId
    pointerId = null
    if (capturedPointer !== null && joystick.hasPointerCapture(capturedPointer)) {
      joystick.releasePointerCapture(capturedPointer)
    }
    if (lookPointer !== null && view.hasPointerCapture(lookPointer)) {
      view.releasePointerCapture(lookPointer)
    }
    lookPointer = null
    pointerX = pointerY = 0
    keys.clear()
    update()
  }
  dialog.addEventListener('close', stop)
  window.addEventListener('blur', stop)
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop()
  })
}
