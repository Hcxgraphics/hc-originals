"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { resumes } from "@/data/contact";


/** Per-page contact avatar and résumé card, quick links to case studies, wide Fundora screen. */
export default function PageTouches() {
  const page = usePathname().split("/")[1];

  useEffect(() => {
    const contact = document.getElementById("contact");
    const photo = contact?.querySelector("img");
    if (photo && ["developer", "designer", "product-manager", "about"].includes(page)) {
      photo.removeAttribute("srcset");
      photo.src = `/avatars/${page}.jpg`;
    }
    const resume = resumes[`/${page}/`] || resumes["/developer/"];
    const label = [...(contact?.querySelectorAll("span") ?? [])].find((s) => s.textContent?.trim() === "RESUME");
    const sheet = label?.parentElement?.parentElement;
    const open = () => window.open(resume, "_blank", "noopener");
    sheet?.classList.add("hc-resume");
    sheet?.addEventListener("click", open);

    const badge = document.querySelector<HTMLImageElement>('header img[src*="avatar" i], header img[alt*="avatar" i], header img[alt*="about" i]');
    if (page === "about" && badge) { badge.removeAttribute("srcset"); badge.src = "/avatars/about.jpg"; }

    // featured projects: wide cards in a looping row
    const grid = document.querySelector<HTMLElement>("#featured-projects .grid-cols-5");
    const arrows = document.createElement("div");
    if (grid) {
      grid.classList.add("hc-loop");
      const move = (dir: 1 | -1) => {
        const card = grid.firstElementChild as HTMLElement | null;
        if (!card) return;
        const step = card.offsetWidth + 24;
        if (dir === 1) grid.appendChild(card);
        else grid.prepend(grid.lastElementChild!);
        [...grid.children].forEach((c) => (c as HTMLElement).animate(
          [{ translate: `${dir * step}px 0` }, { translate: "0 0" }], { duration: 500, easing: "cubic-bezier(.22,1,.36,1)" }));
      };
      arrows.className = "hc-arrows";
      ([[-1, "‹", "Previous project"], [1, "›", "Next project"]] as const).forEach(([dir, text, label]) => {
        const b = Object.assign(document.createElement("button"), { type: "button", textContent: text, onclick: () => move(dir) });
        b.setAttribute("aria-label", label);
        arrows.appendChild(b);
      });
      grid.before(arrows);
    }
    return () => { sheet?.removeEventListener("click", open); arrows.remove(); };
  }, [page]);

  return null;
}
