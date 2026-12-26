"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import "./flow.css";

const INTRO_MS = 4500;
const routes: [RegExp, string][] = [
  [/product manager/i, "/product-manager/"], [/developer/i, "/developer/"], [/designer/i, "/designer/"],
  [/about me/i, "/about/"], [/replay intro/i, "/"],
];
const cases: [RegExp, string][] = [
  [/cop\s*cultural/i, "/cop-cultural/"], [/asr/i, "/asr-aviation/"], [/dunkel/i, "/dunkel-braun/"],
  [/fundora/i, "/fundora/"], [/campus\s*adda/i, "/campus-adda/"],
];

/** Intro, profile picker, ending links and Selected Works to case studies. */
export default function Flow() {
  const path = usePathname().replace(/\/?$/, "/");

  useEffect(() => {
    const timer = path === "/" ? window.setTimeout(() => location.assign("/profiles/"), INTRO_MS) : 0;

    const added: HTMLElement[] = [];
    const work = document.getElementById("selected-work");
    work?.querySelectorAll<HTMLElement>("h2, h3, h4").forEach((heading) => {
      const match = cases.find(([name]) => name.test(heading.textContent ?? ""));
      if (!match) return;
      let card: HTMLElement = heading;
      while (card.parentElement && card.parentElement !== work &&
        cases.filter(([name]) => name.test(card.parentElement!.textContent ?? "")).length === 1) card = card.parentElement;
      if (card.dataset.case) return;
      card.dataset.case = match[1];
      const link = document.createElement("a");
      link.href = match[1];
      link.className = "hc-case";
      link.textContent = "View case study →";
      heading.after(link);
      added.push(link);
    });

    const onClick = (e: MouseEvent) => {
      const target = e.target as Element;
      const el = target.closest("a, button, [data-profile]");
      let url = "";
      if (path === "/") url = "/profiles/";
      else if (el && (path === "/profiles/" || el.closest("#the-end"))) {
        const label = el.getAttribute("data-profile") ?? el.textContent ?? "";
        url = routes.find(([name]) => name.test(label))?.[1] ?? "";
      } else if (!el || !el.matches('a[href^="http"], a[href^="mailto"]')) {
        url = target.closest<HTMLElement>("[data-case]")?.dataset.case ?? "";
      }
      if (!url) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      location.assign(url);
    };
    window.addEventListener("click", onClick, true);
    return () => { clearTimeout(timer); window.removeEventListener("click", onClick, true); added.forEach((a) => a.remove()); };
  }, [path]);

  return null;
}
