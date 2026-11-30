/**
 * Android-app-only boot splash. The robot looks up, "ceyo" is drawn beneath it, then the
 * robot swaps through other robot shapes and colours until the first real screen is ready.
 * The native splash is released on mount so this animation is what the user sees.
 * Never renders on the web.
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

/** Robot looks: body colour, glow, head shape and antenna style. */
const LOOKS = [
  { c: "#F5F5F7", g: "#9EE7FF", r: 30, a: "dot" },
  { c: "#5EE7FF", g: "#5EE7FF", r: 18, a: "bolt" },
  { c: "#B18CFF", g: "#B18CFF", r: 44, a: "twin" },
  { c: "#FFB547", g: "#FFB547", r: 10, a: "dot" },
  { c: "#3EE89A", g: "#3EE89A", r: 36, a: "bolt" },
  { c: "#FF6B9A", g: "#FF6B9A", r: 24, a: "twin" },
] as const;
/** Intro (look up + write "ceyo") runs this long before morphing starts and before it may leave. */
const INTRO_MS = 1700;
const MORPH_MS = 260;

function Robot({ look }: { look: (typeof LOOKS)[number] }) {
  return (
    <svg viewBox="0 0 160 160" width="150" height="150" aria-hidden="true" style={{ ["--glow" as string]: look.g }}>
      <g className="as-antenna">
        {look.a === "twin" ? (
          <><line x1="62" y1="38" x2="54" y2="16" /><line x1="98" y1="38" x2="106" y2="16" /><circle cx="54" cy="14" r="5" /><circle cx="106" cy="14" r="5" /></>
        ) : look.a === "bolt" ? (
          <><path d="M80 38 L80 24 L74 24 L84 8 L84 20 L90 20 Z" /></>
        ) : (
          <><line x1="80" y1="38" x2="80" y2="18" /><circle cx="80" cy="14" r="6" /></>
        )}
      </g>
      <rect className="as-head" x="28" y="38" width="104" height="88" rx={look.r} fill={look.c} />
      <rect x="40" y="56" width="80" height="48" rx={Math.max(8, look.r - 8)} fill="#07080B" />
      <g className="as-eyes">
        <rect x="56" y="70" width="14" height="20" rx="7" fill={look.g} />
        <rect x="90" y="70" width="14" height="20" rx="7" fill={look.g} />
      </g>
      <rect x="64" y="132" width="32" height="10" rx="5" fill={look.c} opacity=".5" />
    </svg>
  );
}

export function AndroidSplash() {
  const [show, setShow] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [failed, setFailed] = useState(false);
  const [look, setLook] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!isPlayApp()) return;
    setShow(true);
    // App-like touch: no accidental text selection or long-press callouts outside inputs and messages.
    document.documentElement.classList.add("ceyo-native");
    // Release the native launch screen right away so the robot animation is visible.
    tellNativeReady();
    const started = Date.now();
    let morph: ReturnType<typeof setInterval> | undefined;
    const startMorph = setTimeout(() => { morph = setInterval(() => setLook((i) => (i + 1) % LOOKS.length), MORPH_MS); }, INTRO_MS);
    const ready = () => isFirstScreenReady();
    const wait = waitForFirstScreen(() => ref.current, { maxMs: 30000, ready });
    let t1: ReturnType<typeof setTimeout> | undefined;
    let t2: ReturnType<typeof setTimeout> | undefined;
    void wait.promise.then(() => {
      if (!ready()) { setFailed(true); clearInterval(morph); return; }
      t1 = setTimeout(() => {
        clearInterval(morph); setLook(0); setLeaving(true);
        t2 = setTimeout(() => setShow(false), 420);
      }, Math.max(0, INTRO_MS - (Date.now() - started)));
    });
    return () => { wait.cancel(); clearTimeout(startMorph); clearInterval(morph); clearTimeout(t1); clearTimeout(t2); };
  }, []);
  if (!show) return null;
  return (
    <div ref={ref} className={`android-splash${leaving ? " is-leaving" : ""}`} role="status" aria-label="Loading Ceyo">
      <div className="as-stage">
        <div className={`as-robot${look === 0 && !leaving ? " is-intro" : ""}`} key={look}><Robot look={LOOKS[look]} /></div>
        <svg className="as-word" viewBox="0 0 220 70" width="176" height="56" aria-hidden="true">
          <text x="110" y="52" textAnchor="middle">ceyo</text>
        </svg>
      </div>
      {failed && <div className="android-splash-error" role="alert"><p>The app could not load. Try again.</p><Button variant="ghost" size="icon" aria-label="Retry loading" title="Retry loading" onClick={() => window.location.reload()}><RotateCw /></Button></div>}
    </div>
  );
}
