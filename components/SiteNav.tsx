"use client";
import { useEffect, useState } from "react";
import type { Navigation } from "@/data/navigation";
import "./nav.css";

export default function SiteNav({ logo, avatar, links }: Navigation) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(links[0]?.href);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    links.forEach((l) => { const el = document.getElementById(l.href.slice(1)); if (el) observer.observe(el); });
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => { observer.disconnect(); window.removeEventListener("scroll", onScroll); window.removeEventListener("keydown", onKey); };
  }, [links]);

  return (
    <header className={`hc-nav${scrolled || open ? " solid" : ""}`}>
      <a href="/profiles/"><img src={logo} alt="HC Originals" className="logo" /></a>
      <nav aria-label="Sections" className={open ? "open" : ""}>
        {links.map((l) => (
          <a key={l.href} href={l.href} aria-current={active === l.href ? "location" : undefined} onClick={() => setOpen(false)}>{l.label}</a>
        ))}
      </nav>
      <a href="/profiles/" aria-label="Switch profile">{avatar ? <img src={avatar} alt="" className="avatar" /> : "Profiles"}</a>
      <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "✕" : "☰"}</button>
    </header>
  );
}
