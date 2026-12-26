"use client";
import { MotionConfig } from "motion/react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import KawaiiCharacter, { moods, type Mood } from "./KawaiiCharacter";
import KawaiiSpeechBubble from "./KawaiiSpeechBubble";
import { chatter, contextual } from "./messages";
import { useCompanionJourney } from "./useCompanionJourney";
import "./companion.css";

const PAGES = /^\/(profiles|developer|designer|product-manager|about)\/?$/;

export default function KawaiiCompanion() {
  const path = usePathname();
  const enabled = PAGES.test(path);
  const { heading, next } = useCompanionJourney(path);
  const el = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [mood, setMood] = useState<Mood>("happy");
  const [text, setText] = useState("");
  const [side, setSide] = useState<"left" | "right">("right");
  const timers = useRef<number[]>([]);
  const last = useRef("");
  const travel = useRef(0); // time the current hop started

  const later = useCallback((ms: number, run: () => void) => { timers.current.push(window.setTimeout(run, ms)); }, []);
  const say = useCallback((message: string, ms = 3200) => {
    last.current = message;
    setText(message);
    later(ms, () => setText((t) => (t === message ? "" : t)));
  }, [later]);
  const chat = useCallback(() => {
    const options = chatter.filter((m) => m !== last.current);
    say(options[Math.floor(Math.random() * options.length)]);
  }, [say]);

  useEffect(() => setMounted(true), []);

  // entrance, occasional chatter, falling asleep
  useEffect(() => {
    if (!enabled) return;
    moods.forEach((m) => { new Image().src = `/companion/${m}.webp`; });
    const picker = path.startsWith("/profiles");
    later(700, () => setMood("confused"));
    later(1900, () => { setMood("happy"); say(picker ? "heyyy! who's exploring today? :3" : "i'm coming too! tap me :3", 3800); });
    let idle = Date.now();
    let nextChat = Date.now() + 12000;
    const tick = window.setInterval(() => {
      const quiet = Date.now() - idle;
      if (quiet > 60000) setMood("sleepy");
      else if (quiet > 40000 && quiet < 41100) say("hellooo? still there? :3");
      else if (Date.now() > nextChat) {
        nextChat = Date.now() + 11000 + Math.random() * 12000;
        setMood((["happy", "wink", "shy", "silly"] as Mood[])[Math.floor(Math.random() * 4)]);
        chat();
      }
    }, 1000);
    const wake = () => { if (Date.now() - idle > 60000) setMood("happy"); idle = Date.now(); };
    const events = ["pointermove", "pointerdown", "keydown", "scroll"];
    events.forEach((e) => window.addEventListener(e, wake, { passive: true }));
    const pending = timers.current;
    return () => { clearInterval(tick); pending.forEach(clearTimeout); events.forEach((e) => window.removeEventListener(e, wake)); };
  }, [enabled, path, chat, say, later]);

  // one animation loop: glide towards the perch beside the heading, hopping while travelling
  useEffect(() => {
    if (!enabled || !mounted) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let x = window.innerWidth, y = window.innerHeight, frame = 0, before = performance.now(), count = 0;
    const loop = (now: number) => {
      const node = el.current;
      const dt = Math.min(0.05, (now - before) / 1000);
      before = now;
      if (node) {
        const w = node.offsetWidth, h = node.offsetHeight, vw = document.documentElement.clientWidth, vh = window.innerHeight;
        let tx = vw - w - 14, ty = vh - h - (vw < 768 ? 76 : 14); // waiting spot when the heading is off screen
        const target = heading();
        if (target) {
          const range = document.createRange();
          range.selectNodeContents(target);
          const r = range.getBoundingClientRect();
          if (r.width && r.bottom > 80 && r.top < vh - 20) {
            tx = r.right + 14; ty = r.bottom - h;
            if (tx + w > vw - 8) { tx = r.right - w; ty = r.top - h + 6; } // no room: sit on top
            ty = Math.min(Math.max(ty, 70), vh - h - 8);
            tx = Math.max(8, Math.min(tx, vw - w - 8));
          }
        }
        const k = still ? 1 : 1 - Math.exp(-dt * 5.5); // frame-rate independent easing
        x += (tx - x) * k; y += (ty - y) * k;
        const far = Math.hypot(tx - x, ty - y);
        const t = (now - travel.current) / 1000;
        const hop = !still && far > 6 ? Math.abs(Math.sin(t * 9)) * Math.min(26, far / 6) : 0;
        const tilt = !still && far > 30 ? Math.sin(t * 9) * 6 : 0;
        node.style.transform = `translate3d(${x}px, ${y - hop}px, 0) rotate(${tilt}deg)`;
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
  }, [enabled, mounted, heading]);

  const onClick = () => {
    setText("");
    setMood("surprised");
    travel.current = performance.now();
    const section = next();
    if (!section) { later(250, () => { setMood("wink"); chat(); }); return; }
    later(220, () => {
      setMood("silly");
      window.scrollTo({ top: section.getBoundingClientRect().top + window.scrollY - 120, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    });
    later(1300, () => {
      const id = section.id.toLowerCase();
      setMood(/contact/.test(id) ? "love" : /end/.test(id) ? "crying" : "excited");
      say(contextual.find(([match]) => match.test(id))?.[1] ?? "ooh, what's here?");
      later(2000, () => setMood("happy"));
    });
  };

  if (!enabled || !mounted) return null;
  return createPortal(
    <MotionConfig reducedMotion="user">
      <div ref={el} className="kc">
        <KawaiiSpeechBubble text={text} side={side} />
        <button type="button" onClick={onClick} aria-label="Companion: hop to the next section">
          <KawaiiCharacter mood={mood} />
        </button>
      </div>
    </MotionConfig>,
    document.body,
  );
}
