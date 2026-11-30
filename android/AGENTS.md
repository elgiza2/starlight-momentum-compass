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

- The Android app ships only push and reminders (no notification reader); voice assistant, wake word and call screening are unregistered from the manifest. Do not declare foreground-service or direct battery-exemption permissions for this shell; battery settings open the system list. Why: the registered services do not run foreground work and users retain control of device optimization.
- Android launch: native SplashScreen shows the robot first frame until MegsyAndroid.appReady() (30 s cap); AndroidSplash mirrors it until firstScreen detects ready content or displays retry. Why: one continuous loader instead of icon → second loader.

- Launcher shortcuts are published at runtime with ShortcutManagerCompat (not res/xml), and "Ask Ceyo" is a PROCESS_TEXT filter opening a prompt path. Why: static shortcut XML hard-codes one package and breaks the trial build.
- The web AndroidSplash releases the native splash on mount (appReady) and runs the robot look-up / "ceyo" / morph animation until the first screen is ready. Why: the owner wants the animated robot, not the static icon, during load.
- Test builds are signed and assembled in /root/abuild (setup.sh/build.sh, survives /tmp wipes) of android/ with the uploaded kit; never write keys or build output into the repo. Why: keys stay out of source.
- Trial builds (CEYO_ANDROID_TRY=1) load and trust the Lovable published host via BuildConfig.WEB_HOST and capacitor.config.ts; store builds stay on app.ceyo.si. Why: the owner tests new web changes before the production domain is updated.
- Mic, camera, audio-settings and Bluetooth-connect permissions are declared so WebView getUserMedia can trigger the system prompt at the moment of use. Why: undeclared permissions are silently denied.
- The native launch icon is the robot's first frame (ceyo_splash_robot), not the app icon. Why: the owner wants no app icon at launch.
- Widget and assistant taps open in-app paths (`?ceyoCall=1` for voice, `ceyoPrompt` for tools) instead of the unregistered CeyoAssistantActivity. Why: launching an unregistered activity crashes.
- Runtime permissions the web asks for (contacts, location, mic, camera) must be declared in the manifest and requested natively through MegsyBridge.openSettings or the WebView prompt. Why: undeclared permissions fail silently on "Enable".
- App lock (prefs app_lock) gates MainActivity with BiometricPrompt (biometric or device credential) after 30 s away; PiP is entered on leave only while a call is active. Why: privacy without trapping users and no PiP outside calls.
- Native notification, alarm and call copy is English; message notifications use channel ceyo_messages_v2 with res/raw/ceyo_chime (channel sounds are immutable, so a new sound needs a new channel id). Why: English-first app and a recognisable Ceyo sound.
