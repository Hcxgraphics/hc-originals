"use client";
import { MotionConfig } from "motion/react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import KawaiiCharacter, { moods, type Mood } from "./KawaiiCharacter";
import KawaiiSpeechBubble from "./KawaiiSpeechBubble";
import { chatter, greeting, reactions } from "./messages";
import { useCompanionJourney } from "./useCompanionJourney";
import "./companion.css";

const PAGES = /^\/(profiles|developer|designer|product-manager|about)\/?$/;

const WALK_MS = 2400;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** The intro overlay stays in the page, so wait until nothing inside it can still be seen. */
function introFinished() {
  const overlay = document.getElementById("intro-overlay");
  if (!overlay) return true;
  return ![...overlay.querySelectorAll("svg, img, h1, h2, span")].some((el) => {
    let opacity = 1;
    for (let n: Element | null = el; n && n !== overlay.parentElement; n = n.parentElement) opacity *= Number(getComputedStyle(n).opacity);
    const box = el.getBoundingClientRect();
    return opacity > 0.05 && box.width > 0 && box.bottom > 0 && box.top < window.innerHeight;
  });
}

export default function KawaiiCompanion() {
  const path = usePathname();
  const page = path.split("/")[1];
  const enabled = PAGES.test(path);
  const { next } = useCompanionJourney(path);
  const el = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [mood, setMood] = useState<Mood>("normal");
  const [text, setText] = useState("");
  const [side, setSide] = useState<"left" | "right">("left");
  const dock = useRef<"left" | "right">("right");
  const walk = useRef<{ start: number; from: number } | null>(null);
  const timers = useRef<number[]>([]);

  const later = useCallback((ms: number, run: () => void) => { timers.current.push(window.setTimeout(run, ms)); }, []);
  const say = useCallback((message: string) => {
    setText(message);
    later(3400, () => setText((t) => (t === message ? "" : t)));
  }, [later]);
  const act = useCallback((m: Mood) => { setMood(m); later(3000, () => setMood("normal")); }, [later]);

  // appear only when the page has fully arrived
  useEffect(() => {
    if (!enabled) return;
    let wait = 0;
    const check = window.setInterval(() => {
      if (!introFinished()) return;
      clearInterval(check);
      wait = window.setTimeout(() => setReady(true), 1200);
    }, 250);
    dock.current = page === "about" ? "left" : "right";
    return () => { clearInterval(check); clearTimeout(wait); setReady(false); };
  }, [enabled, page]);

  // greeting, occasional chatter and twirls, sleep
  useEffect(() => {
    if (!ready) return;
    moods.forEach((m) => { new Image().src = `/companion/${m}.webp`; });
    later(600, () => { act("happy"); say(greeting[page] ?? "hi!"); });
    let idle = Date.now();
    let nextChat = Date.now() + 16000;
    const tick = window.setInterval(() => {
      if (walk.current) return;
      if (Date.now() - idle > 60000) { setMood("sleepy"); return; }
      if (Date.now() < nextChat) return;
      nextChat = Date.now() + 15000 + Math.random() * 12000;
      say(chatter[Math.floor(Math.random() * chatter.length)]);
      act((["happy", "wink", "shy", "silly", "twirl"] as Mood[])[Math.floor(Math.random() * 5)]);
    }, 1000);
    const wake = () => { if (Date.now() - idle > 60000) setMood("normal"); idle = Date.now(); };
    const events = ["pointermove", "pointerdown", "keydown", "scroll"];
    events.forEach((e) => window.addEventListener(e, wake, { passive: true }));
    const pending = timers.current;
    return () => { clearInterval(tick); pending.forEach(clearTimeout); events.forEach((e) => window.removeEventListener(e, wake)); };
  }, [ready, page, act, say, later]);

  // she lives on the bottom edge and walks between the two corners
  useEffect(() => {
    if (!ready) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let sink = 0, frame = 0, count = 0, before = performance.now();
    const loop = (now: number) => {
      const node = el.current;
      const dt = Math.min(0.05, (now - before) / 1000);
      before = now;
      if (node) {
        const vw = document.documentElement.clientWidth, w = node.offsetWidth, h = node.offsetHeight;
        const home = dock.current === "left" ? 14 : vw - w - 14;
        const work = document.getElementById("work-showcase")?.getBoundingClientRect();
        const immersed = !!work && work.top < 0 && work.bottom > window.innerHeight; // only peeks during the About showcase
        sink += ((immersed && !walk.current ? 0.45 : 0) - sink) * (1 - Math.exp(-dt * 3));
        let x = home, bob = 0, face = 1;
        const trip = walk.current;
        if (trip && !still) {
          const t = Math.min(1, (now - trip.start) / WALK_MS);
          x = trip.from + (home - trip.from) * ease(t);
          bob = Math.abs(Math.sin((now - trip.start) / 120)) * 5 * Math.sin(Math.PI * t);
          face = home < trip.from ? 1 : -1;
          if (t === 1) walk.current = null;
        } else walk.current = null;
        const floor = window.innerHeight - h - (vw < 768 ? 70 : 6);
        node.style.transform = `translate3d(${x}px, ${floor + sink * h - bob}px, 0)`;
        node.style.setProperty("--face", String(face));
        if (count++ % 15 === 0) {
          const popup = [...document.querySelectorAll<HTMLElement>("dialog[open], [id$='-modal'].fixed, #exhibit-lightbox")]
            .some((m) => m.checkVisibility({ opacityProperty: true, visibilityProperty: true }));
          node.style.visibility = popup ? "hidden" : "";
          setSide(x > vw / 2 ? "left" : "right");
        }
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [ready]);

  const onClick = () => {
    if (walk.current) return;
    setText("");
    const section = next();
    if (!section) { act("twirl"); say("wheee!"); return; }
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setMood("surprised");
    later(350, () => {
      const from = el.current!.getBoundingClientRect().left;
      dock.current = dock.current === "left" ? "right" : "left";
      walk.current = { start: performance.now(), from };
      setMood("walking");
      window.scrollTo({ top: section.getBoundingClientRect().top + window.scrollY - 72, behavior: calm ? "auto" : "smooth" });
    });
    later(calm ? 700 : 350 + WALK_MS, () => {
      const id = section.id.toLowerCase();
      const found = reactions[page]?.find(([match]) => match.test(id));
      act(found?.[1] ?? "happy");
      say(found?.[2] ?? "ooh, what's here?");
    });
  };

  if (!enabled || !ready) return null;
  return createPortal(
    <MotionConfig reducedMotion="user">
      <div ref={el} className="kc" style={{ transform: "translate3d(-200px,0,0)" }}>
        <KawaiiSpeechBubble text={text} side={side} />
        <button type="button" onClick={onClick} aria-label="Companion: walk to the next section">
          <span className={`kc-pose ${mood}`}><KawaiiCharacter mood={mood} /></span>
        </button>
      </div>
    </MotionConfig>,
    document.body,
  );
}
