"use client";
import { useEffect, useState } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { revealOnScroll } from "@/lib/reveal";
import "./motion.css";

type NavLink = { href: string; label: string };

/** Smooth scrolling, scroll reveals, prototype links and the mobile section menu. */
export default function Enhancements() {
  const [links, setLinks] = useState<NavLink[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const header = document.querySelector("header, nav");
    const hasMenu = [...(header?.querySelectorAll("button") ?? [])].some((b) => b.textContent?.trim() === "menu" && b.checkVisibility());
    if (header && !hasMenu && !document.querySelector(".hc-nav")) {
      const found = new Map<string, string>();
      header.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
        const href = a.getAttribute("href")!;
        const label = a.textContent?.trim();
        if (href.length > 1 && label) found.set(href, label);
      });
      setLinks([...found].map(([href, label]) => ({ href, label })));
    }

    const added = [...document.querySelectorAll<HTMLIFrameElement>('iframe[src*="figma.com"]')].map((frame) => {
      const a = document.createElement("a");
      a.className = "hc-figma";
      a.textContent = "Open Prototype ↗";
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      const url = new URL(frame.src);
      a.href = url.searchParams.get("url") ?? frame.src.replace("embed.figma.com", "www.figma.com");
      frame.parentElement?.after(a);
      return a;
    });

    const cleanups: (() => void)[] = [() => added.forEach((a) => a.remove())];
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const lenis = new Lenis({ autoRaf: true, anchors: true, allowNestedScroll: true });
      cleanups.push(() => lenis.destroy());
      cleanups.push(revealOnScroll());
    }
    return () => cleanups.forEach((fn) => fn());
  }, []);

  if (!links.length) return null;
  return (
    <>
      {open && (
        <nav className="hc-menu" aria-label="Sections">
          {links.map((l) => <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>)}
        </nav>
      )}
      <button className="hc-fab" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
    </>
  );
}
