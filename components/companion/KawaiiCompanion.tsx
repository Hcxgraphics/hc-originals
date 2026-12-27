"use client";
import { MotionConfig } from "motion/react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import KawaiiCharacter, { moods, type Mood } from "./KawaiiCharacter";
import KawaiiSpeechBubble from "./KawaiiSpeechBubble";
import { chatter, greeting, reactions } from "./messages";
import "./companion.css";

const PAGES = /^\/(profiles|developer|designer|product-manager|about|projects|cop-cultural|asr-aviation|fundora|campus-adda|dunkel-braun)\/?$/;

const JUMP_MS = 1100;
const NAV = 64;
const SCROLL_SPEED = 230; // px per second while showing a section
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

const stops = () => [...document.querySelectorAll<HTMLElement>("section")]
  .filter((s) => s.offsetHeight > 120 && !s.parentElement?.closest("section"));

export default function KawaiiCompanion() {
  const path = usePathname();
  const page = path.split("/")[1];
  const enabled = PAGES.test(path);
  const el = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [mood, setMood] = useState<Mood>("normal");
  const [text, setText] = useState("");
  const [side, setSide] = useState<"left" | "right">("left");
  const perch = useRef<HTMLElement | null>(null); // the section she is sitting on
  const walk = useRef<{ start: number; x: number; y: number } | null>(null); // the jump in progress
  const tour = useRef(0);
  const docked = useRef(false); // resting bottom right after the visitor scrolls away
  const busyUntil = useRef(0); // while this is in the future, scrolling is hers // animation frame of the slow scroll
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
    perch.current = null;
    docked.current = false;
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

  const over = useRef<HTMLElement | null>(null); // the card she is presenting
  const spotlights = useRef<number[]>([]);
  const stopTour = useCallback(() => {
    cancelAnimationFrame(tour.current);
    busyUntil.current = 0;
    spotlights.current.forEach(clearTimeout);
    over.current = null;
    document.querySelectorAll(".hc-spot").forEach((c) => c.classList.remove("hc-spot"));
  }, []);

  // scroll slowly to the bottom of a section so the visitor sees all of it
  const showSection = useCallback((section: HTMLElement) => {
    stopTour();
    const end = Math.min(section.getBoundingClientRect().bottom + window.scrollY - window.innerHeight,
      document.documentElement.scrollHeight - window.innerHeight);
    let y = window.scrollY, before = performance.now();
    const step = (now: number) => {
      y = Math.min(end, y + (SCROLL_SPEED * Math.min(50, now - before)) / 1000);
      before = now;
      busyUntil.current = now + 300;
      window.scrollTo({ top: y, behavior: "instant" });
      if (y < end) tour.current = requestAnimationFrame(step);
    };
    if (end > y + 80) { tour.current = requestAnimationFrame(step); return; }
    const all = [...section.querySelectorAll<HTMLElement>('a, article, [class*="card"]')].filter((c) => {
      const b = c.getBoundingClientRect();
      return b.width > 150 && b.height > 90 && b.left >= 0 && b.right <= window.innerWidth + 4 && c.checkVisibility({ opacityProperty: true });
    });
    const cards = all.filter((c) => !all.some((o) => o !== c && o.contains(c))).slice(0, 8);
    spotlights.current = cards.map((card, i) => window.setTimeout(() => {
      cards.forEach((c) => c.classList.toggle("hc-spot", c === card));
      const from = el.current!.getBoundingClientRect();
      over.current = card;
      walk.current = { start: performance.now(), x: from.left, y: from.top };
    }, i * 1700));
    spotlights.current.push(window.setTimeout(() => { over.current = null; cards.forEach((c) => c.classList.remove("hc-spot")); }, cards.length * 1700 + 300));
  }, [stopTour]);

  // if the visitor scrolls on their own, she goes to rest at the bottom right
  useEffect(() => {
    let last = window.scrollY;
    const rest = () => {
      stopTour();
      if (docked.current || !el.current) return;
      const from = el.current.getBoundingClientRect();
      docked.current = true;
      walk.current = { start: performance.now(), x: from.left, y: from.top };
    };
    const byHand = (e: Event) => { if (!el.current?.contains(e.target as Node)) rest(); };
    const onScroll = () => {
      const moved = Math.abs(window.scrollY - last) > 2;
      last = window.scrollY;
      if (moved && performance.now() > busyUntil.current) rest();
    };
    const events = ["wheel", "touchmove"];
    events.forEach((e) => window.addEventListener(e, byHand, { passive: true }));
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { stopTour(); events.forEach((e) => window.removeEventListener(e, byHand)); window.removeEventListener("scroll", onScroll); };
  }, [path, stopTour]);

  // she sits at the right end of a heading and jumps in an arc to the next one
  useEffect(() => {
    if (!ready) return;
    let frame = 0, count = 0;
    const spot = (w: number, h: number) => {
      const vw = document.documentElement.clientWidth, vh = window.innerHeight;
      const corner = { x: vw - w - 14, y: vh - h - (vw < 768 ? 70 : 8) - (document.querySelector(".vr-skip-btn")?.checkVisibility({ opacityProperty: true, visibilityProperty: true }) ? 70 : 0) };
      if (path.startsWith("/profiles") || docked.current) return corner;
      if (over.current) {
        const c = over.current.getBoundingClientRect();
        return { x: Math.min(c.right - w - 6, vw - w - 10), y: Math.max(NAV + 4, Math.min(c.top - h * 0.6, vh - h - 8)) };
      }
      const section = perch.current ?? stops()[0];
      const heading = section?.querySelector<HTMLElement>("h1, h2, h3");
      if (!heading) return corner;
      const range = document.createRange();
      range.selectNodeContents(heading);
      const r = range.getBoundingClientRect();
      if (!r.width) return corner;
      // stays on screen, tucked under the navigation, once the heading has scrolled away
      return { x: Math.max(8, Math.min(r.right + 10, vw - w - 10)), y: Math.max(NAV + 4, Math.min(r.bottom - h, vh - h - 8)) };
    };
    const loop = (now: number) => {
      const node = el.current;
      if (node) {
        const w = node.offsetWidth, h = node.offsetHeight;
        let { x, y } = spot(w, h);
        const jump = walk.current;
        if (jump) {
          const t = Math.min(1, (now - jump.start) / JUMP_MS);
          x = jump.x + (x - jump.x) * ease(t);
          y = Math.max(NAV, jump.y + (y - jump.y) * ease(t) - Math.sin(Math.PI * t) * 130);
          if (t === 1) walk.current = null;
        }
        node.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        if (count++ % 15 === 0) {
          const popup = [...document.querySelectorAll<HTMLElement>("dialog[open], [id$='-modal'].fixed, #exhibit-lightbox")]
            .some((m) => m.checkVisibility({ opacityProperty: true, visibilityProperty: true }));
          node.style.visibility = popup ? "hidden" : "";
          setSide(x > document.documentElement.clientWidth / 2 ? "left" : "right");
        }
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [ready, path]);

  const onClick = () => {
    if (walk.current) return;
    stopTour();
    setText("");
    // after the visitor wandered off she presents what is on screen now; otherwise the next one
    const all = stops();
    const current = all.find((x) => { const r = x.getBoundingClientRect(); return r.top <= window.innerHeight * 0.45 && r.bottom > window.innerHeight * 0.45; });
    const at = perch.current ? all.indexOf(perch.current) : 0;
    const section = docked.current ? current ?? all[0] : all[(at + 1) % all.length];
    if (!section) { act("twirl"); say("wheee!"); return; }
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setMood("surprised");
    later(300, () => {
      const from = el.current!.getBoundingClientRect();
      perch.current = section;
      docked.current = false;
      busyUntil.current = performance.now() + 1600;
      if (!calm) walk.current = { start: performance.now(), x: from.left, y: from.top };
      setMood("excited");
      window.scrollTo({ top: section.getBoundingClientRect().top + window.scrollY - NAV, behavior: calm ? "auto" : "smooth" });
    });
    later(300 + JUMP_MS, () => {
      const id = section.id.toLowerCase();
      const found = reactions[page]?.find(([match]) => match.test(id));
      act(found?.[1] ?? "happy");
      say(found?.[2] ?? "ooh, what's here?");
    });
    if (!calm) later(300 + JUMP_MS + 1200, () => { if (perch.current === section) showSection(section); });
  };

  if (!enabled || !ready) return null;
  return createPortal(
    <MotionConfig reducedMotion="user">
      <div ref={el} className="kc" style={{ transform: "translate3d(-200px,0,0)" }}>
        <KawaiiSpeechBubble text={text} side={side} />
        <button type="button" onClick={onClick} aria-label="Companion: jump to the next section">
          <span className={`kc-pose ${mood}`}><KawaiiCharacter mood={mood} /></span>
        </button>
      </div>
    </MotionConfig>,
    document.body,
  );
}
