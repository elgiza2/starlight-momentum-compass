## Floating pages and quieter layouts — 2026-11-30
- [x] Remove visible top header bars across app screens; retain floating controls and readable titles.
- [x] Fit gift purchase/redeem to a phone screen with card artwork; move purchased cards to their own panel.
- [x] Reduce referrals to artwork, link, earnings and two results.
- [x] Float chat back, bot identity, calls, menu and composer independently over messages.
- [x] Unify transient app notices as compact top-center floating notifications without blocking controls.
- [x] Redesign connected integration account rows, retaining connection/disconnection behavior.
- [x] Separate group profile display from an edit screen with existing permission enforcement.
- [x] Verify responsive layouts and existing interaction tests; update handoff and commit.
- [ ] Live signed-in and physical Android verification: secure session minting refused by the user-managed backend; no phone available. Mock UI checks do not replace these.

## QA test list — 2026-11-30 (14 items)
- [x] 0 WIN page (/settings/referrals): owner rejected the standalone card design — rebuild it with the AgentHub home page's visual language.
- [ ] 1 Startup size: route-level lazy splitting (wallet/solana/EVM, voice, checkout, bot editor, people chat, settings, skills, memory); shell paints immediately; no await on FX quotes/permissions before first paint.
- [ ] 2 Logged-out /hub, /app, /bots must go to /auth?redirect=<path> (not /pricing); /pricing never forced on /auth, /login, /signup.
- [ ] 3 Landing at 390px: hamburger button that opens Bots, Groups, Routines, Pricing, Questions.
- [ ] 4 Sleeping-bot decoration: "z" nodes aria-hidden / CSS-only, never text content.
- [ ] 5 Light theme: replace hard-coded dark colors with theme tokens.
- [ ] 6 Persona textarea: sticky Save bar must not cover it with the keyboard open (visualViewport / dvh padding).
- [ ] 7 Voice preview with no voice configured: clear toast "Voice is not set up".
- [ ] 8 Microphone permission denied: fallback message, text input still usable.
- [ ] 9 Agent browser: recreate session + retry once on payment-required/stuck, show exact error, Browser Use key fallback; never tell the user to do it.
- [x] 10 Chat actions sheet: shared menu retains working Camera/Gallery/Add file only; location/contact removed per owner; no duplicate gallery; closes on outside tap and on pick; no pointerdown race.
- [x] 11 Integrations / Ceyo Pro / Win Pro menu items (Ceyo Pro reselected by owner): transparent, no background or extra borders.
- [ ] 12 Glass look on header buttons, bottom-bar buttons and chat input in both themes with solid fallback, matching across Hub, bot chat, bot profile, Skills, Memory, Settings.
- [ ] 13 Bot profile Skills: add/edit/toggle/delete; Memory: list/search/edit/delete; no console errors.
- [ ] 14 WelcomeTour and PermissionPromptQueue must not block clicks.
- [x] 15 Chat header bot identity (selected "My friend") must open the bot profile directly.
- [x] 16 Replace the HoldToRecord microphone icon with white audio-wave bars.
- [x] 17 Make the chat send icon white too.
- [x] 18 Hide Memory and Skills actions from the bot profile without deleting their pages/data.
- [x] 19 Remove the owner-selected button at ResourceList.tsx line 76.
- [x] 20 AI-created resource items must always be tidy: exactly 4 words in the name and exactly 6 words in the description.
- [x] 21 Selected library item: AI-saved file names are exactly 3 clear words with no technical prefixes.
- [x] 22 Replace primitive full-width dividers between bot-profile actions with clean spaced rows.
- [x] 23 Shared attachment menu: remove Share location and Share contact; file icon has no background.
- [x] 24 New Bot / New Group / New Message menu actions: no background or borders, including hover/light theme.
- [x] 25 Unify toast-alert visuals into one clean design; on phones they must appear at the bottom above the composer, never as an obstructive top banner.
- [x] 26 Back buttons must return to the actual previous page instead of forcing /settings, with a safe fallback when no history exists.
- [x] 27 Repair the owner-selected button/span in People.tsx new-group flow around line 166.
- [x] 28 Group information panel: clean up the design, combine Add person/Add bot into one add action, and improve action icons and ordering.
- [x] 29 Redesign the complete GroupDetails page with the AgentHub home visual language and clean sections.
- [x] 30 Audit every page type and unify page/card/text colors by category with the AgentHub home tokens in light and dark themes.
- [x] 31 New-group bot rows: keep each bot's name and description directly beside its avatar with clean alignment.
- [x] 32 Group members: render each bot's real BotAvatar instead of the generic Bot icon.
- [x] 33 Remove the Description label/textarea section from GroupDetails.
- [x] 34 Make the GroupDetails page background fixed and fully opaque so the chat underneath never shows through.
- [x] 35 Remove the people/bots count line beneath the group name.
- [x] 36 Replace Invite via link & QR with a Telegram-like public group username/link, preview and Join flow.
- [x] 37 Expand GroupDetails into Telegram-like management: owner/admins, member/bot removal, add-member permission, and approval-required public joins.
- [x] 38 Rebuild the GroupDetails layout again around the new Telegram-style controls rather than adding controls to the old layout.
- [x] 39 Add a clean gift-card page matching the uploaded references: secure gift subscription purchase, code redemption, plan activation, validation and tests.
- [x] 40 Add all available bots to a group in one action while clearly marking bots already present.
- [x] 41 Show GroupDetails Save only when group information or controls actually changed.
- [x] 42 Remove Telegram-style descriptive text and simplify the group permissions layout.
- [x] 43 Redesign the referral page in the home visual language with a prominent gift-card-style illustration.

## Speed, browser, + sheet, glass, skills/memory, WIN — 2026-11-30
- [x] Measured: opening a chat downloaded the bot's whole message history (all threads, unbounded); now latest 150 only.
- [x] Backend reads that hang on blocked networks switch to the relay after 6s instead of waiting minutes.
- [x] + sheet: outside-tap listener attaches after the opening tap (no race).
- [x] Glass composer and header/bottom buttons (glass-controls.css).
- [x] Skills page: custom skills (add/edit/toggle/delete, bot_skills table, used in the bot prompt); Memory page grouped by type with search/edit/delete.
- [x] WIN page: referral summary failed for new users (telegram_username NOT NULL) — default added.
- [ ] Bot browser: Browserbase account out of credit (HTTP 402) and no Browser Use key — owner must top up or add a key.
- [ ] Publish so the phone gets these changes; signed-in phone check.

## Chat + sheet and transparency — 2026-11-29
- [x] + button opens an iOS-style Actions bottom sheet: grab handle, Actions title with See gallery, horizontal strip (camera tile, recent photo thumbs, gallery tile), then Add file / Share location / Share contact rows with coloured icons; dark sheet, dimmed backdrop, swipe down to close.
- [x] Header strip and the area around the input stay transparent while the header buttons and the input pill get their solid background and border back; text shadow removed.
- [ ] Real-device check of the sheet on Android: camera capture, native gallery thumbs and geolocation need a phone.

## Android 1.2.9 release — 2026-11-27
- [x] Increment production versionName to 1.2.9 and default versionCode to 9; preserve package and app.ceyo.si.
- [x] Build and verify signed 1.2.9/code 9 AAB: bundletool, jarsigner, certificate match to 1.2.8, embedded app.ceyo.si, archive integrity, 20 JVM + 5 web tests; delivered with Arabic/English/Slovenian notes. No Play upload or physical-device check in this pass.

## Android domain readiness — 2026-11-27
- [x] Verify source, packaged Capacitor configuration and native bridge all target https://app.ceyo.si; no origin change is needed.
- [x] Inspect the existing release AAB directly and confirm its embedded origin and HTTPS-only setting.
- [x] Add a regression test protecting the Android domain across shell configurations and the native trust guard.
- [ ] Connect app.ceyo.si to this project and test it on a real Android device — owner deferred the connection; no domain move or deployment performed.

## Scheduler, agent reliability and routine UI — 2026-11-27
- [x] Review requested scheduler credential replacement without storing the chat-supplied value or weakening callback authentication.
- [x] Fresh published GET probe: unsigned and currently configured external credential both returned 401; no POST work replayed in this pass.
- [ ] Replace CRON_JOB_SECRET through the secure Generate form, then verify authenticated published GET after deployment synchronization.
- [x] Add an authenticated non-executing scheduler probe and remove execution from operator setup checks.
- [x] Preserve independent scheduler failures instead of silently returning success; report partial failure without automatic replay.
- [x] Keep scheduler-job heartbeats alive during quiet tool calls; stop timers on completion. Interactive start_long_task remains in the existing live chat loop.
- [x] Show overdue/running/paused routines, last result, refresh and prevent duplicate pause/resume submissions.
- [x] 135 files / 542 tests pass; isolated real ResourceList pause/resume with mocked rows checked at 434×792 and 1280×1800, no overflow/page errors. Unsigned live GET rejected with 401; setup dry-run made no changes.
- [ ] External scheduler activation/readback: no accessible private GitHub connection/operator credential; must deploy updated callback before using the new probe. No routines replayed.
- [ ] Create and activate the owner's new cron-job.org account, then configure the five-minute callback; awaiting the owner's chosen email, email verification and service access (no accessible workspace connections).
- [ ] Signed-in bot/web/long-task and richer chat cards: auth-session refused for user-managed backend; no live model task or persisted result readback verified in this pass.

## Drawing and remaining repairs — 2026-11-27
- [x] Add touch/mouse drawing from the chat attachment menu: colors, brush width, eraser, undo, clear and PNG attachment.
- [x] Preserve image attachments in the optimistic first message and reconcile by message ID; keep PNG encoding through image preparation.
- [x] Fix attachment-sheet placement: portal out of filtered/transformed ancestors, retain outside dismissal and limit height.
- [x] Verify drawing controls and PNG readback at 434×764/1280×1800; touch menu → draw → attach → composer send callback passed. All 130 test files / 526 tests pass.
- [ ] Signed-in long-task/web execution: blocked because this user-managed backend cannot provide a restored test session; no simulated run counted as live.

## Requested repairs — 2026-11-27
- [x] Fix Android readiness for mobile Google/email entry; exclude splash-owned errors and update obsolete onboarding tests.
- [x] Remove unused foreground-service/direct battery-exemption permissions; keep user-controlled exact reminders and system battery settings.
- [x] Transparent More controls in home, bot/person/group chats and profiles; passive threshold-only chat scrolling and no streaming pullback while reading.
- [x] Sequence welcome before permissions; free exit closes, plans opens plans; public tour exercised at 434/1280.
- [x] Continuous ghost loader with workspace readiness, no decorative blur/float and a retry state on boot failure; native safety limit aligned.
- [x] Web first/second-month promotions use service-only serialized orders and verified paid history; show renewal offer and regular-price terms.
- [x] Prepare separate two-phase Play offer and native selection with existing-offer fallback; verify official Billing pricing policy in three JVM tests.
- [ ] Android package build/device checks and Play offer activation: need Android release tooling/device and operator Play access; no APK or store acceptance claimed.
- [ ] Live signed-in chat/computer/payment check: external backend cannot provide a restored test session; no real charge or external account action performed.
- [ ] Scheduler recovery: two active routines overdue; need operator access to the existing private GitHub scheduler/current deployment before changing its destination or replaying work.

## PRO/WIN promo cards — 2026-11-24
- [x] Bright PRO card for free accounts, opens the plans page; pink WIN card next to it ("coming soon").

## Phone permissions appearance — 2026-11-30
- [x] Match phone permissions to the shared settings colors, outline icons and controls; verify dark/light mobile and desktop appearance without changing permission behavior.
- [x] Remove permission count and progress bar.
- [x] Audit Android permission controls against the native implementation and show real capabilities/status only.
- [x] Redesign referrals with clean shared settings surfaces, preserving all referral values/actions.
- [x] Make top page headers transparent and back controls floating across app pages.
- [x] Make Devices show real session state and verify sign-out of other devices.
- [x] Redesign Import Memory with compact prompt, clear editor and saved-memory rows.
- [x] Remove the selected circular mark from gift-card artwork.
- [x] Redesign and organize the subscription settings page without changing payments.
- [x] Reduce referral-page clutter: keep primary actions and results visible, collapse secondary explanations/sharing.
- [x] Replace the gift redemption button with the shared site button style and remove the obsolete custom style across its uses.
- [x] Unify group-add people and bots into one list instead of separate tabs; preserve bulk bot addition.
- [x] Clean up group member rows with aligned avatars, names, roles and add action.
- [x] Match group information/member presentation to the bot profile design.
- [x] Give structured page rows more breathing room and separate device names, timestamps and session status.
- [x] Apply transparent top headers and floating controls consistently in both themes; align settings canvas/surfaces with home, chat and subscription tokens.
- [x] Remove visible button divider lines and replace them with quiet row spacing.

- [ ] Live signed-in/device verification: blocked because the user-managed backend cannot mint a test session, and no physical Android device is available; isolated/mock checks are not live account verification.

## Vault bounds and matching chat glass
- [ ] Keep Vault floating actions/menu inside the viewport, show every category, and quiet the empty state.
- [ ] Match chat composer and floating controls to the home button glass; verify mobile and desktop.
