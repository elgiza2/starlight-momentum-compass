- Keep applicationId stable after the first Play upload and increment versionCode for every subsequent upload. Why: Play identifies updates by the package and version.
- Keep upload keys/passwords outside source and source archives; when the owner requests signing here, use a secure-form password and deliver a password-protected upload keystore for owner backup. Why: release ownership must not rely on temporary sandbox keys.
- The Capacitor shell loads the configured HTTPS origin; never expose private keys or enable arbitrary-origin JS interfaces. Why: only the trusted app should reach native capabilities.
- Native Billing returns purchase tokens to the authenticated server for verification; do not grant access or mark orders paid in native code. Why: store UI success is not entitlement verification.
- Select offers by configured basePlanId/offerId and validated phase terms, with regular-plan fallback for ineligible users. Why: Play offer array order is not a promotion contract.
- Android uses the Capacitor shell and trusted native Play Billing plugin; the server verifies purchases before granting plans. Why: no web payment inside the store app and no client-side entitlement grants.
- Android Google uses system-browser PKCE and /auth/native-return → ceyo://auth/callback. Why: no Google WebView or session tokens in links.
- Assistant features live in si.ceyo.app.assistant and talk to the web only through `MegsyBridge` (`window.MegsyAndroid`), whose HTTPS host must match capacitor.config.ts; phone→web hand-offs are relative paths with `ceyoPrompt`/`ceyoSend`. Why: no arbitrary-origin native access and one bridge contract (docs/android-bridge.md).
- The notification listener (BIND_NOTIFICATION_LISTENER_SERVICE) is not registered in the manifest; `Sentinel` code stays unused. Why: owner removed it to avoid Play sensitive-access review.

- Android trial artifacts are selected through CEYO_ANDROID_TRY with a distinct package and build-generated label; google-services.json carries a separate Firebase client for each package. Why: test installs must coexist with production and still receive pushes.

- Standalone assistant activation uses CeyoVoiceLaunchActivity and the microphone foreground CeyoCallService; wake word, notification reader and call screening remain unregistered, with no direct battery exemption. Why: only user-initiated live calls need background microphone work.
- Android launch uses a transparent native splash icon on black, then AndroidSplash renders the home AgentOrb until firstScreen is ready (30 s retry cap). Why: no intermediate native robot or launcher icon.

- Launcher shortcuts are published at runtime with ShortcutManagerCompat (not res/xml), and "Ask Ceyo" is a PROCESS_TEXT filter opening a prompt path. Why: static shortcut XML hard-codes one package and breaks the trial build.
- The web AndroidSplash shows one steady home robot with "ceyo" for at least 3 s (longer until ready), no morphing; values-v31 uses a transparent icon on black. Why: the robot must appear only once.
- Test builds are signed and assembled in /root/abuild (setup.sh/build.sh, survives /tmp wipes) of android/ with the uploaded kit; never write keys or build output into the repo. Why: keys stay out of source.
- Trial builds (CEYO_ANDROID_TRY=1) load and trust the Lovable published host via BuildConfig.WEB_HOST and capacitor.config.ts; store builds stay on app.ceyo.si. Why: the owner tests new web changes before the production domain is updated.
- Mic, camera, audio-settings and Bluetooth-connect permissions are declared so WebView getUserMedia can trigger the system prompt at the moment of use. Why: undeclared permissions are silently denied.
- The native launch drawable is transparent, never ceyo_splash_robot or the launcher icon. Why: the web splash owns the single visible robot.
- Assistant taps enter the standalone voice activity, voice-memo/task widget taps open their native utilities; scan/link taps retain chat handoffs. Why: calls, recordings and task entry must not require MainActivity.
- Runtime permissions the web asks for (contacts, location, mic, camera) must be declared in the manifest and requested natively through MegsyBridge.openSettings or the WebView prompt. Why: undeclared permissions fail silently on "Enable".
- App lock (prefs app_lock) gates MainActivity with BiometricPrompt (biometric or device credential) after 30 s away; PiP is entered on leave only while a call is active. Why: privacy without trapping users and no PiP outside calls.
- Native notification, alarm and call copy is English; message notifications use channel ceyo_messages_v2 with res/raw/ceyo_chime (channel sounds are immutable, so a new sound needs a new channel id). Why: English-first app and a recognisable Ceyo sound.
- Live calls: CeyoCallService shows a draggable glass bubble over other apps when overlay access exists; hang-up from bubble/notification dispatches action "hangup" to the web call screen. Incoming calls use a full-screen intent. Why: calls must survive leaving the app and ring over the lock screen.
- Home widgets use glass drawables and vector icons only, never emoji; the Today checklist is stored on the phone (prefs w_tasks). Why: emoji render inconsistently across phones.
- Standalone voice uses a Keystore-encrypted expiring user bearer, the authenticated voice endpoint and its owner-bound primary bot's saved voice; no master provider key enters native storage. Why: native audio shares identity without weakening account isolation.
- CeyoPhotos reads bounded permitted MediaStore thumbnails and rereads original content URIs on attachment. Why: automatic photo previews must respect selected-photo access without sending thumbnails as originals.
