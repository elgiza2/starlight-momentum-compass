/**
 * Android-app-only boot splash: the Ceyo ghost on black, matching the native
 * launch screen so the hand-off is invisible. It stays until the app has
 * painted its first real screen, then tells the native side (appReady) and
 * fades out together with it. Never renders on the web.
 */
import { useEffect, useRef, useState } from "react";
import { isPlayApp } from "@/lib/native/playBilling";
import { isFirstScreenReady, waitForFirstScreen } from "@/lib/native/firstScreen";
import { Button } from "@/components/ui/button";
import { RotateCw } from "lucide-react";
import "@/styles/android-splash.css";

const tellNativeReady = () => {
  try { (window as unknown as { MegsyAndroid?: { appReady?: () => void } }).MegsyAndroid?.appReady?.(); } catch { /* older app build */ }
};

export function AndroidSplash() {
  const [show, setShow] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!isPlayApp()) return;
    setShow(true);
    const started = Date.now();
    const ready = () => isFirstScreenReady();
    const wait = waitForFirstScreen(() => ref.current, { maxMs: 30000, ready });
    let t1: ReturnType<typeof setTimeout> | undefined;
    let t2: ReturnType<typeof setTimeout> | undefined;
    void wait.promise.then(() => {
      if (!ready()) { setFailed(true); tellNativeReady(); return; }
      // A tiny minimum avoids a one-frame flash on very fast warm starts.
      t1 = setTimeout(() => {
        tellNativeReady();
        setLeaving(true);
        t2 = setTimeout(() => setShow(false), 320);
      }, Math.max(0, 250 - (Date.now() - started)));
    });
    return () => { wait.cancel(); clearTimeout(t1); clearTimeout(t2); };
  }, []);
  if (!show) return null;
  return (
    <div ref={ref} className={`android-splash${leaving ? " is-leaving" : ""}`} role="status" aria-label="Loading Ceyo">
      <div className="android-splash-ghost">
        <img src="/splash-ghost.webp" alt="" width={150} height={150} decoding="sync" fetchPriority="high" draggable={false} />
      </div>
      {failed && <div className="android-splash-error" role="alert"><p>{/^ar/i.test(navigator.language) ? "تعذّر تحميل التطبيق. جرّب تاني." : "The app could not load. Try again."}</p><Button variant="ghost" size="icon" aria-label="Retry loading" title="Retry loading" onClick={() => window.location.reload()}><RotateCw /></Button></div>}
    </div>
  );
}
