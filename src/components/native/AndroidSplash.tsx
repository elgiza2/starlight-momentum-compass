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
import { AgentOrb } from "@/components/agent/AgentOrb";
import type { AgentColor } from "@/lib/agentsky/client";
import "@/styles/agent.css";
import "@/styles/android-splash.css";

const tellNativeReady = () => {
  try { (window as unknown as { MegsyAndroid?: { appReady?: () => void } }).MegsyAndroid?.appReady?.(); } catch { /* older app build */ }
};

/** The home-page robot (AgentOrb) swaps through these colours and body shapes while loading. */
const LOOKS: { color: AgentColor; shape: number }[] = [
  { color: "mono", shape: 0 }, { color: "ocean", shape: 1 }, { color: "aurora", shape: 2 },
  { color: "sun", shape: 3 }, { color: "mint", shape: 4 }, { color: "rose", shape: 5 }, { color: "ember", shape: 6 },
];
/** The splash stays at least this long, and longer while the first screen is still loading. */
const INTRO_MS = 2000;
const MORPH_MS = 240;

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
    const startMorph = setTimeout(() => { morph = setInterval(() => setLook((i) => (i + 1) % LOOKS.length), MORPH_MS); }, 900);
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
        <div className={`as-robot as-shape-${LOOKS[look]!.shape}${look === 0 && !leaving ? " is-intro" : ""}`} key={look}><AgentOrb color={LOOKS[look]!.color} state="idle" size={132} /></div>
        <svg className="as-word" viewBox="0 0 220 70" width="176" height="56" aria-hidden="true">
          <text x="110" y="52" textAnchor="middle">ceyo</text>
        </svg>
      </div>
      {failed && <div className="android-splash-error" role="alert"><p>The app could not load. Try again.</p><Button variant="ghost" size="icon" aria-label="Retry loading" title="Retry loading" onClick={() => window.location.reload()}><RotateCw /></Button></div>}
    </div>
  );
}
