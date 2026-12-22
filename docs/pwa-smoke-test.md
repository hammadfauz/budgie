# PWA browser smoke test

Run `npm run verify:pwa` first. It creates a production build and verifies the
manifest, icons, service worker, offline navigation fallback, and static-only
cache policy.

Serve the generated build with `npm run preview`, then open the printed URL in
a Chromium-based browser and check:

1. In the address bar, install Budgie. The installed window opens in standalone
   mode at `/budgie/`.
2. Open DevTools > Application > Manifest and confirm the Budgie name, scope,
   start URL, standalone display mode, and 192px/512px icons.
3. In DevTools > Application > Service Workers, confirm `sw.js` is activated.
4. Visit the demo view once, enable the demo data, then select **Offline** in
   DevTools > Network and reload. The cached Budgie shell and demo view remain
   available.
5. While offline, confirm the Gmail synchronization panel says “Online
   connection required to sync Gmail.” and has no active sync action.
6. Switch the network back to **Online**, reload, and confirm the panel says
   “Gmail sync only runs while online.”

The automated component tests cover the online/offline state changes and sync
callback gating. The service worker intentionally caches only generated shell
assets; Gmail credentials and API responses are not part of the PWA cache.
