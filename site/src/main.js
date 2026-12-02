import { content } from './content.js'
import { english, labHeading, tourProgress } from './translations.js'

const escape = (value = '') => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char])
const media = (item, priority = false) => {
  if (!item?.src) return ''
  const url = escape(import.meta.env.BASE_URL + item.src.replace(/^\//, ''))
  const track = (src, lang, label) => src ? `<track kind="captions" srclang="${lang}" label="${label}" src="${escape(import.meta.env.BASE_URL + src.replace(/^\//, ''))}">` : ''
  const poster = item.poster ? ` poster="${escape(import.meta.env.BASE_URL + item.poster.replace(/^\//, ''))}"` : ''
  return item.type === 'video'
    ? `<video controls playsinline preload="metadata" aria-label="${escape(item.alt)}" src="${url}"${poster}>${track(item.captions, 'pt-BR', 'Português do Brasil')}${track(item.captionsEn, 'en-US', 'English (United States)')}</video>`
    : `<img src="${url}" alt="${escape(item.alt)}" loading="${priority ? 'eager' : 'lazy'}">`
}
const copy = item => escape(item.description)
const hasGalleryMedia = item => Boolean(item.final?.src || item.mesh?.src || item.vr?.src)
const hasMedia = item => Boolean(item?.src)
const galleryCard = item => {
  const stages = [
    ['mesh', 'Malha', item.mesh],
    ['final', 'Modelo final', item.final],
    ['vr', 'Cena em VR', item.vr],
  ].filter(([, , asset]) => hasMedia(asset))
  const multiple = stages.length > 1
  const pair = stages.length === 2 && stages[0][0] === 'mesh' && stages[1][0] === 'final'
  return `<article class="gallery-card">
    ${stages.length ? `<div class="gallery-art">
      ${multiple ? stages.map(([stage, , asset], index) => `<div class="gallery-stage" data-stage="${stage}" aria-hidden="${Boolean(index)}" ${index ? 'inert' : ''}>${media(asset)}</div>`).join('') : media(stages[0][2])}
    </div>` : ''}
    <div class="gallery-caption"><small>${escape(item.category)}</small><h3>${escape(item.title)}</h3>
    ${item.description ? `<p>${copy(item)}</p>` : ''}
    ${pair ? '<button type="button" class="quiet compare" aria-pressed="false"><span>Malha</span><span aria-hidden="true"> / </span><span>Modelo final</span></button>'
      : multiple ? `<div class="gallery-options" role="group" aria-label="Etapas da peça">${stages.map(([stage, label], index) => `<button type="button" class="quiet" data-gallery-choice="${stage}" aria-pressed="${!index}">${label}</button>`).join('')}</div>` : ''}</div>
  </article>`
}
const activityCaptions = content.activity.captions.filter(item => item.description.trim())
const recentWork = content.recentWork.filter(hasGalleryMedia)
const brand = `<img class="brand-icon" src="${import.meta.env.BASE_URL}marca/icone.png" width="740" height="585" alt=""> <span>Educa<em>Tech VR</em></span>`
const stations = content.stations
const stationButtons = stations.map((item, i) => `<button type="button" data-station="${i}" aria-pressed="false"><span>${String(i + 1).padStart(2,'0')}</span>${escape(item.title)}</button>`).join('')

const visor = document.querySelector('#visor-template').innerHTML

document.querySelector('#app').innerHTML = `
<a class="skip" href="#conteudo">Ir para o conteúdo</a>
<header class="site-header"><div class="wrap header-inner">
  <a class="brand" href="#inicio" aria-label="Educatech VR, início">${brand}</a>
  <nav aria-label="Navegação principal"><a href="#laboratorio">Laboratório</a><a href="#projeto">Projeto</a><a href="#desenvolvimento">Desenvolvimento</a><a href="#equipe">Equipe</a></nav>
  <span class="event-tag">BTX <span>/</span> BAHIA TECH EXPERIENCE</span>
  <div class="language-picker" role="group" aria-label="Idioma">
    <button type="button" data-language="pt-BR" aria-label="Português do Brasil" lang="pt-BR" aria-pressed="true">
      <svg aria-hidden="true" viewBox="0 0 28 20"><rect width="28" height="20" fill="#009c3b"/><path d="m14 2.5 11 7.5-11 7.5L3 10Z" fill="#ffdf00"/><circle cx="14" cy="10" r="4.7" fill="#002776"/><path d="M9.7 8.3a10 10 0 0 1 8.7 3.4" fill="none" stroke="#fff"/></svg> PT
    </button>
    <button type="button" data-language="en-US" aria-label="English (United States)" lang="en-US" aria-pressed="false">
      <svg aria-hidden="true" viewBox="0 0 30 20"><rect width="30" height="20" fill="#fff"/><path d="M0 0h30v1.54H0zm0 3.08h30v1.54H0zm0 3.08h30v1.54H0zm0 3.08h30v1.54H0zm0 3.08h30v1.54H0zm0 3.08h30v1.54H0zm0 3.08h30V20H0z" fill="#b22234"/><rect width="13" height="10.77" fill="#3c3b6e"/><path d="M2 2h9M2 4.25h9M2 6.5h9M2 8.75h9" fill="none" stroke="#fff" stroke-width=".9" stroke-linecap="round" stroke-dasharray=".1 1.65"/></svg> EN
    </button>
  </div>
</div></header>
<main id="conteudo">
<section id="inicio" class="hero"><div class="wrap hero-inner">
  <div class="hero-copy">
    <p class="eyebrow"><span></span> ${escape(content.school)}</p>
    <h1 class="hero-enter">${escape(content.hero.title)}</h1>
    <p class="hero-desc hero-enter">${escape(content.hero.subtitle)}</p>
    <div class="hero-actions hero-enter">
      <a class="button primary" href="#laboratorio">Explorar o laboratório</a>
      <a class="button outline" href="#projeto">Ver o projeto em ação</a>
    </div>
  </div>
  <div class="hero-visual">${visor}</div>
  ${hasMedia(content.hero.media) ? `<div class="hero-media">${media(content.hero.media)}</div>` : ''}
</div></section>
<section id="laboratorio" class="wrap section lab">
  <div class="section-heading"><div><p class="eyebrow"><span></span> Experiência interativa</p><h2 id="lab-title">${labHeading['pt-BR']}</h2><p>${escape(content.lab.description)}</p></div>
  <button id="start-tour" type="button" class="button outline"><span aria-hidden="true">▷</span> Visita guiada</button></div>
  <div class="viewer" id="viewer" role="region" aria-labelledby="lab-title" tabindex="-1" data-scene-state="idle">
    <div class="canvas-slot" id="canvas-slot"></div>
    <p class="scene-label">${escape(content.lab.label)}</p>
    <button class="visor-toggle" id="open-visor" type="button" aria-haspopup="dialog" hidden>Abrir visor VR</button>
    <div id="markers" class="markers" hidden>${stations.map((item,i) => `<button type="button" data-station="${i}" aria-label="${escape(item.title)}" aria-pressed="false"><span>${i+1}</span></button>`).join('')}</div>
    <div class="view-tools" id="view-tools" hidden>
      <button type="button" data-view="left" aria-label="Girar à esquerda">↶</button><button type="button" data-view="right" aria-label="Girar à direita">↷</button>
      <button type="button" data-view="in" aria-label="Aproximar">+</button><button type="button" data-view="out" aria-label="Afastar">−</button><button type="button" data-view="reset" aria-label="Restaurar vista inicial" title="Restaurar vista inicial">⌂</button>
    </div>
    <div class="experience-loader" id="experience-loader">
      <div class="experience-emblem" aria-hidden="true">
        <div class="experience-ring"></div>
        ${visor}
      </div>
      <p class="experience-title">Laboratório 3D</p>
      <p id="scene-status" class="experience-status" role="status">Preparando o ambiente virtual…</p>
      <span id="experience-progress" class="experience-progress" role="progressbar" aria-label="Download do modelo 3D" hidden></span>
      <button class="button primary" id="experience-retry" type="button" hidden>Tentar novamente</button>
    </div>
  </div>
  <dialog class="visor-dialog" id="visor-dialog" aria-label="Visor VR">
    <div class="visor-screen" id="visor-screen">
      <button class="visor-toggle" id="close-visor" type="button" autofocus>Sair do visor</button>
      <p class="visor-orientation">Vire o celular na horizontal</p>
    </div>
  </dialog>
  <div class="station-buttons" aria-label="Pavimentos do laboratório">${stationButtons}</div>
  <div id="station-details" class="station-details" hidden>
    <section aria-labelledby="station-title"><p class="eyebrow" id="station-kicker"></p><h3 tabindex="-1" id="station-title"></h3><p id="station-copy"></p><div id="station-media"></div></section>
    <div id="tour-controls" hidden><button type="button" class="quiet" id="tour-prev">Voltar</button><button type="button" class="button primary" id="tour-next">Avançar</button><button type="button" class="quiet" id="tour-exit">Sair da visita</button></div>
    <button type="button" class="quiet" id="station-close">Fechar ficha</button>
  </div>
</section>
<section class="band" id="projeto"><div class="wrap section"><h2>Projeto em ação</h2>
  ${hasMedia(content.activity.media) ? `<figure class="activity-media">${media(content.activity.media)}${content.activity.media.caption ? `<figcaption>${escape(content.activity.media.caption)}</figcaption>` : ''}</figure>` : ''}
  ${activityCaptions.length ? `<dl class="activity-captions">${activityCaptions.map(item => `<div class="activity-caption"><dt>${escape(item.title)}</dt><dd>${copy(item)}</dd></div>`).join('')}</dl>` : ''}
  ${!hasMedia(content.activity.media) && !activityCaptions.length ? '<p class="activity-intro">O projeto de realidade virtual do CEEINFOR Mãe Stella já está em funcionamento. Você pode explorar o modelo do Unity no <a href="#laboratorio">Laboratório 3D</a>.</p>' : ''}
</div></section>
<section id="desenvolvimento" class="wrap section"><p class="eyebrow"><span></span> Modelagem 3D</p><h2>Desenvolvimento</h2>
  <div class="gallery-grid">${content.gallery.map(galleryCard).join('')}</div>
  ${recentWork.length ? `<section class="recent-work"><h3>Trabalhos recentes</h3><div class="gallery-grid">${recentWork.map(galleryCard).join('')}</div></section>` : ''}
</section>
<section id="equipe" class="band"><div class="wrap section"><p class="eyebrow"><span></span> ${escape(content.school)}</p><h2>Equipe</h2>
  <div class="team-list">${content.team.map(item => `<article>${media(item.media) || `<span class="initials" aria-hidden="true">${escape(item.name.split(' ').map(word => word[0]).join(''))}</span>`}<h3>${escape(item.name)}</h3>${item.description ? `<p>${copy(item)}</p>` : ''}</article>`).join('')}</div>
</div></section></main>
<footer><div class="wrap footer-inner"><a class="brand" href="#inicio">${brand}</a><span>${escape(content.school)} · ${escape(content.event)}</span></div></footer>`

const $ = selector => document.querySelector(selector)
const details = $('#station-details')
const title = $('#station-title')
const tourControls = $('#tour-controls')
let scene
let selected = -1
let touring = false
let trigger
let language = 'pt-BR'
const originalText = new WeakMap()
const originalAttributes = new WeakMap()
const translate = text => language === 'en-US' && Object.hasOwn(english, text) ? english[text] : text

// Update text and labels in place so the canvas, controls and media retain their state.
function translateContent(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) {
    const node = walker.currentNode
    if (node.parentElement.closest('#lab-title')) continue
    const original = originalText.get(node) ?? node.data
    const source = original.trim()
    if (!Object.hasOwn(english, source)) continue
    originalText.set(node, original)
    const next = original.replace(source, () => translate(source))
    if (node.data !== next) node.data = next
  }
  for (const element of root.querySelectorAll('[alt], [aria-label], [title]')) {
    const attributes = originalAttributes.get(element) ?? {}
    for (const name of ['alt', 'aria-label', 'title']) {
      if (!element.hasAttribute(name)) continue
      const source = attributes[name] ?? element.getAttribute(name)
      if (!Object.hasOwn(english, source)) continue
      attributes[name] = source
      element.setAttribute(name, translate(source))
    }
    originalAttributes.set(element, attributes)
  }
  for (const video of root.querySelectorAll('video')) {
    for (const track of video.textTracks) track.mode = track.language === language ? 'showing' : 'disabled'
  }
}

function updateTourProgress() {
  if (selected >= 0 && touring) $('#station-kicker').textContent = tourProgress[language](selected + 1, stations.length)
}

function changeLanguage(next) {
  const scrollPosition = window.scrollY
  language = next
  document.documentElement.lang = language
  translateContent($('#app'))
  $('#lab-title').innerHTML = labHeading[language]
  updateTourProgress()
  const description = $('meta[name="description"]')
  description.content = translate(description.dataset.original)
  document.querySelectorAll('[data-language]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.language === language))
  })
  window.scrollTo({ top: scrollPosition, behavior: 'instant' })
  window.dispatchEvent(new Event('educatech:language'))
}

$('meta[name="description"]').dataset.original = $('meta[name="description"]').content
try {
  if (localStorage.getItem('educatech-language') === 'en-US') changeLanguage('en-US')
  else changeLanguage('pt-BR')
} catch {
  changeLanguage('pt-BR')
}
document.querySelectorAll('[data-language]').forEach(button => button.addEventListener('click', () => {
  changeLanguage(button.dataset.language)
  try { localStorage.setItem('educatech-language', language) } catch { /* Language still applies to this visit. */ }
}))

function openStation(index, focus = true) {
  selected = index
  const station = stations[index]
  details.hidden = false
  $('#station-kicker').textContent = content.lab.label
  title.textContent = station.title
  $('#station-copy').textContent = station.description
  $('#station-media').innerHTML = media(station.media)
  tourControls.hidden = !touring
  $('#station-close').hidden = touring
  $('#tour-prev').disabled = index === 0
  $('#tour-next').textContent = index === stations.length - 1 ? 'Concluir' : 'Avançar'
  translateContent(details)
  updateTourProgress()
  document.querySelectorAll('[data-station]').forEach(button => {
    button.setAttribute('aria-pressed', Number(button.dataset.station) === index)
  })
  scene?.focus(index)
  if (focus) {
    title.focus({ preventScroll: true })
    details.scrollIntoView({ block: 'nearest' })
  }
}

function closeStation() {
  touring = false
  selected = -1
  details.hidden = true
  $('#station-media').replaceChildren()
  document.querySelectorAll('[data-station]').forEach(button => button.setAttribute('aria-pressed', 'false'))
  scene?.reset()
  trigger?.focus()
}
document.querySelectorAll('[data-station]').forEach(button => button.addEventListener('click', () => {
  if (!touring) trigger = button
  openStation(Number(button.dataset.station))
}))
$('#start-tour').addEventListener('click', event => {
  trigger = event.currentTarget
  touring = true
  openStation(0)
})
$('#tour-prev').addEventListener('click', () => openStation(selected - 1))
$('#tour-next').addEventListener('click', () => selected < stations.length - 1 ? openStation(selected + 1) : closeStation())
$('#tour-exit').addEventListener('click', closeStation)
$('#station-close').addEventListener('click', closeStation)
document.querySelectorAll('[data-view]').forEach(button => button.addEventListener('click', () => scene?.command(button.dataset.view)))
function showGalleryStage(card, stage) {
  for (const layer of card.querySelectorAll('[data-stage]')) {
    const visible = layer.dataset.stage === stage
    layer.inert = !visible
    layer.setAttribute('aria-hidden', String(!visible))
    if (!visible) layer.querySelector('video')?.pause()
  }
  for (const choice of card.querySelectorAll('[data-gallery-choice]')) {
    choice.setAttribute('aria-pressed', String(choice.dataset.galleryChoice === stage))
  }
}
document.querySelectorAll('.compare').forEach(button => button.addEventListener('click', () => {
  const enabled = button.getAttribute('aria-pressed') !== 'true'
  showGalleryStage(button.closest('.gallery-card'), enabled ? 'final' : 'mesh')
  button.setAttribute('aria-pressed', enabled)
}))
document.querySelectorAll('[data-gallery-choice]').forEach(button => button.addEventListener('click', () => {
  showGalleryStage(button.closest('.gallery-card'), button.dataset.galleryChoice)
}))

const minimumLoadingTime = 1800
const viewer = $('#viewer')
const slot = $('#canvas-slot')
const loader = $('#experience-loader')
const status = $('#scene-status')
const progress = $('#experience-progress')
const retry = $('#experience-retry')
const markers = $('#markers')
const viewTools = $('#view-tools')
const openVisor = $('#open-visor')
const visorDialog = $('#visor-dialog')
const visorScreen = $('#visor-screen')

openVisor.addEventListener('click', () => {
  if (!scene || visorDialog.open) return
  visorScreen.prepend(viewer)
  visorDialog.showModal()
  scene.setStereo(true)
  visorScreen.requestFullscreen?.().catch(() => {
    // The dialog also fills the browser viewport on devices without fullscreen support.
  })
})

$('#close-visor').addEventListener('click', () => visorDialog.close())
visorDialog.addEventListener('fullscreenchange', () => {
  if (document.fullscreenElement !== visorScreen && visorDialog.open) visorDialog.close()
})
visorDialog.addEventListener('close', () => {
  if (document.fullscreenElement === visorScreen) document.exitFullscreen().catch(() => {})
  visorDialog.before(viewer)
  scene?.setStereo(false)
  const returnFocus = scene ? openVisor : retry
  returnFocus.focus({ preventScroll: true })
})

function showSceneState(state) {
  viewer.dataset.sceneState = state
  slot.setAttribute('aria-busy', String(state === 'loading'))
  retry.hidden = state !== 'error'
  progress.hidden = true
  loader.classList.remove('has-progress')
  loader.style.removeProperty('--download-progress')
  markers.hidden = viewTools.hidden = openVisor.hidden = state !== 'ready'
  status.textContent = {
    loading: 'Preparando o ambiente virtual…',
    error: 'Não foi possível carregar a experiência',
  }[state] ?? ''
  translateContent(status)
  loader.inert = state === 'ready'
}

function showProgress({ lengthComputable, loaded, total }) {
  if (!lengthComputable || total <= 0) return
  const value = Math.min(100, Math.floor(loaded * 100 / total))
  loader.classList.add('has-progress')
  loader.style.setProperty('--download-progress', value + '%')
  progress.hidden = false
  progress.setAttribute('aria-valuenow', value)
  progress.textContent = value + '%'
}

function showFallback() {
  const hadFocus = markers.contains(document.activeElement) || viewTools.contains(document.activeElement)
  scene = undefined
  showSceneState('error')
  if (visorDialog.open) visorDialog.close()
  if (hadFocus) retry.focus({ preventScroll: true })
}

async function loadScene() {
  if (scene || viewer.dataset.sceneState === 'loading') return
  if (document.activeElement === retry) viewer.focus({ preventScroll: true })
  showSceneState('loading')
  const startedAt = performance.now()
  try {
    const { createScene } = await import('./scene.js')
    const loadedScene = await createScene(slot, [...markers.children], showFallback, showProgress, selected)
    scene = loadedScene
    const remainingTime = minimumLoadingTime - (performance.now() - startedAt)
    if (remainingTime > 0) await new Promise(resolve => setTimeout(resolve, remainingTime))
    if (scene !== loadedScene) return
    showSceneState('ready')
    loadedScene.focus(selected, true)
  } catch {
    showFallback()
  }
}

retry.addEventListener('click', loadScene)
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      observer.disconnect()
      loadScene()
    }
  })
  observer.observe(viewer)
  const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed')
      reveal.unobserve(entry.target)
    }
  }), { threshold: 0.08 })
  const decorations = '#projeto, #desenvolvimento, #equipe, footer, .activity-media, .hero-media'
  document.querySelectorAll(`.section h2, .activity-caption, .gallery-card, .team-list article, ${decorations}`).forEach(element => reveal.observe(element))
  document.documentElement.classList.add('has-scroll-reveal')
} else loadScene()

const header = $('.site-header')
const navigation = header.querySelector('nav')
const links = [...navigation.querySelectorAll('a')]
const sections = links.map(link => $(link.hash))
let navigationFrame
function updateNavigation() {
  navigationFrame = undefined
  const readingLine = Math.max(header.offsetHeight + 16, window.innerHeight * .3)
  const atBottom = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
  const active = atBottom ? sections.length - 1 : sections.findLastIndex(section => section.getBoundingClientRect().top <= readingLine)
  links.forEach((link, index) => {
    if (index === active) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  })
  navigation.classList.toggle('has-active', active >= 0)
  if (active >= 0) {
    const link = links[active]
    navigation.style.setProperty('--nav-offset', `${link.offsetLeft}px`)
    navigation.style.setProperty('--nav-width', `${link.offsetWidth}px`)
  }
}
function scheduleNavigation() {
  navigationFrame ??= requestAnimationFrame(updateNavigation)
}
function updateHeaderSize() {
  document.documentElement.style.setProperty('--header-height', `${header.offsetHeight}px`)
  scheduleNavigation()
}
new ResizeObserver(updateHeaderSize).observe(header)
window.addEventListener('scroll', scheduleNavigation, { passive: true })
window.addEventListener('resize', scheduleNavigation)
window.addEventListener('educatech:language', scheduleNavigation)
updateHeaderSize()

function revealHome() {
  const loader = $('#site-loader')
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  if (loader.hidden || window.scrollY > 0 || reducedMotion.matches) {
    loader.remove()
    return
  }

  const visor = loader.querySelector('.experience-visor')
  const target = $('.hero-visual .experience-visor')
  const from = visor.getBoundingClientRect()
  const to = target.getBoundingClientRect()
  if (!from.width || !to.width || typeof visor.animate !== 'function') {
    loader.remove()
    return
  }

  const dx = to.x + to.width / 2 - (from.x + from.width / 2)
  const dy = to.y + to.height / 2 - (from.y + from.height / 2)
  const intro = new AbortController()
  const { signal } = intro
  function finish() {
    intro.abort()
    document.documentElement.classList.remove('home-entering')
    loader.remove()
  }

  document.documentElement.classList.add('home-entering')
  loader.classList.add('is-leaving')
  loader.setAttribute('aria-hidden', 'true')
  const motion = visor.animate([
    { transform: 'none' },
    { transform: `translate(${dx}px, ${dy}px) scale(${to.width / from.width})` },
  ], { duration: 700, easing: 'cubic-bezier(.18,.76,.24,1)', fill: 'forwards' })
  motion.finished.then(finish, finish)

  window.addEventListener('resize', finish, { signal })
  window.addEventListener('scroll', finish, { signal, passive: true })
  window.addEventListener('hashchange', finish, { signal })
  reducedMotion.addEventListener('change', finish, { signal })
}

window.dispatchEvent(new Event('educatech:ready'))
revealHome()
