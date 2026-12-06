# Study Rhythm notifications

Cloudflare Worker and D1 send Apple Web Push notifications for the installed iPhone web app. The frontend remains on GitHub Pages at `/haulatik-portfolio/study/`.

Deploy with the locked dependencies, `wrangler d1 execute study-rhythm-reminders --remote --file=schema.sql`, and `wrangler deploy`. `wrangler.jsonc` declares the existing database and a once-per-minute Cron Trigger. Run `node test.mjs` before deployment.

The deployed Worker has three secrets: `PAIRING_CODE`, `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`. Preserve them. Never put them into Git or the browser bundle. Only the VAPID public key belongs in `study/notifications-config.js`. Rotating VAPID keys requires subscribing each phone again. Rotating the pairing code requires entering the new code on both phones.

The client uploads one shared schedule only on initial connection when no plan exists, or when the user explicitly updates it. All times use Europe/Moscow (UTC+03:00). The public API requires the pairing code for device and schedule operations; CORS allows only the two existing app origins. Only Apple Push endpoints are accepted. Notes and attached answer files stay on the device.

Successful Apple HTTP acceptance does not prove display on the phone. The user must install to Home Screen, grant permission, and check a real test notification on each iPhone. The server checks due reminders each minute, retries transient failures twice within a five-minute window, and removes expired subscriptions. Device network conditions, Apple delivery, and Focus settings can affect timing.

D1 stores device subscription keys and the shared reminder schedule. Do not copy production subscriptions into source, logs, or issue trackers. The authenticated diagnostics route checks encryption without making an Apple request. No Google account, Google Calendar, Firebase, or Google push service is used.
