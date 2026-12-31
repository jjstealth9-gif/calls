// Shows "… is calling" when this page is closed. GameTier encrypts the message for this browser and sends it itself.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()))
self.addEventListener('push', e => {
  let m = {}
  try { m = e.data.json() } catch {}
  const late = m.at && Date.now() / 1000 - m.at > 90
  e.waitUntil(self.registration.showNotification(late ? `Missed call from ${m.name ?? 'a friend'}` : `${m.name ?? 'A friend'} is calling`, {
    body: late ? 'Tap to call back.' : m.game ? `Playing ${m.game}. Tap to answer.` : 'Tap to answer.',
    icon: 'icon-192.png', tag: 'call', renotify: true, requireInteraction: !late, vibrate: [300, 200, 300], data: m.link }))
})
self.addEventListener('notificationclick', e => {
  e.notification.close()
  e.waitUntil((async () => {
    const open = await self.clients.matchAll({ type: 'window', includeUncontrolled: true })
    if (open[0]) return open[0].focus()
    return self.clients.openWindow('./' + (/^#[0-9a-f.]+$/.test(e.notification.data ?? '') ? e.notification.data : ''))
  })())
})
