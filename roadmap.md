# Roadmap — Android 1.3.0

## Current pass — 2026-11-30
- [ ] Remove intermediate native robot; retain steady 3-second home robot.
- [ ] Device gallery thumbnails in + without redesign; Android camera-only tile.
- [ ] Wake-up requests authorize scheduled calls with cancellation safeguards.
- [ ] Single call notification and policy-compliant full-screen ringing access.
- [ ] Center task entry and add native home-screen voice memo utility.
- [ ] Floating assistant independent of MainActivity; verify real audio ownership.
- [ ] Signed test APK, publish matching web changes, delivery and honest verification.

Done in first test build: version 1.3.0, animated robot splash, no long-press copy, "Ask Ceyo" text action, icon shortcuts.

- Done: Tools + Market widgets, robot splash, contacts/location permissions, app lock, PiP calls, in-app update/review, predictive back
- Splash: 2s minimum, home-page robot (owner request)

Done also: English notifications, Ceyo chime, reply/like actions.

Still open:
- Home widgets: tasks, voice memo, OCR scan, crypto/market
- Android system actions (alarm, Do Not Disturb), default assistant, PiP call, audio ducking, headset controls
- Biometric lock, offline reading + draft recovery, undo, custom notification sound and channels, inline reply + like
- Predictive back, edge-to-edge, Material You, foldables, download manager, open code files
- In-app updates, in-app review, Play subscriptions + 3-day trial check, AI content report button

## 1.3.0 round 3 (done, untested on device)
- Steady 3s robot splash, Android 12 system splash pinned to robot
- Floating call bubble + background call service, full-screen incoming calls
- Glass widgets with vector icons (Tools, Today checklist, Market, Robot)
- Assistant prompt knows phone features

## Open
- Offline reading and trash bin
- Do Not Disturb (needs special access)
- 3-day trial (needs Play Console setup)
