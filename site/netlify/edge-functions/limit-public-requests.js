export const config = {
  path: ['/', '/index.html', '/modelos/*', '/midias/visita-laboratorio.mp4'],
  rateLimit: {
    windowLimit: 300,
    windowSize: 60,
    aggregateBy: ['ip', 'domain'],
  },
}

export default function limitPublicRequests() {
  // Netlify applies the limit before this handler. Continue to the static file.
  return
}
