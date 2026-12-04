(() => {
  const loader = document.getElementById('site-loader')
  const template = document.getElementById('visor-template')
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  const directSection = location.hash && location.hash !== '#inicio'
  const restoringHistory = performance.getEntriesByType('navigation')[0]?.type === 'back_forward'
  const failure = document.getElementById('startup-error')
  const retry = failure.querySelector('button')
  retry.addEventListener('click', () => location.reload())
  try {
    localStorage.removeItem('educatech-language')
    if (localStorage.getItem('educatech-language-remembered') === 'en-US') {
      document.documentElement.lang = 'en-US'
      document.querySelectorAll('#loading-message, #startup-error [data-en]').forEach(element => {
        element.textContent = element.dataset.en
      })
    }
  } catch { /* Portuguese remains the default. */ }

  if (!reduce && !directSection && !restoringHistory) {
    loader.querySelector('.experience-emblem').append(template.content.cloneNode(true))
    loader.hidden = false
  }

  const app = document.getElementById('app')
  function showStartupFailure() {
    loader.hidden = true
    app.hidden = true
    failure.hidden = false
  }

  const timeout = setTimeout(showStartupFailure, 6000)
  function onStartupError(event) {
    if (event instanceof ErrorEvent || event.target?.matches?.('script[type="module"]')) {
      clearTimeout(timeout)
      showStartupFailure()
    }
  }

  window.addEventListener('error', onStartupError, true)
  window.addEventListener('educatech:ready', () => {
    clearTimeout(timeout)
    window.removeEventListener('error', onStartupError, true)
    failure.hidden = true
    app.hidden = false
  }, { once: true })
})()
