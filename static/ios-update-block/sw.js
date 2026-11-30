'use strict';

const PROFILE = 'update-block.mobileconfig';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  if (!url.pathname.endsWith('/' + PROFILE)) return;

  event.respondWith((async () => {
    const response = await fetch(event.request, { cache: 'no-store' });
    if (!response.ok) return response;

    const blob = await response.blob();
    return new Response(blob, {
      status: 200,
      headers: {
        'Content-Type': 'application/x-apple-aspen-config',
        'Content-Disposition': 'inline; filename="update-block.mobileconfig"',
        'Cache-Control': 'no-store'
      }
    });
  })());
});
