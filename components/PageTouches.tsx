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

    // featured projects: continuous circular loop that pauses on hover, arrows inline with heading
    const section = document.getElementById("featured-projects");
    const headRow = section?.firstElementChild as HTMLElement | null;
    const grid = section?.querySelector<HTMLElement>(".grid-cols-5");
    let raf = 0;
    const cleanups: (() => void)[] = [];

    if (section && headRow && grid) {
      grid.classList.add("hc-loop");

      // Wrap track in overflow-hidden viewport
      const viewport = document.createElement("div");
      viewport.className = "hc-marquee-viewport";
      grid.before(viewport);
      viewport.appendChild(grid);

      // Clone original cards once for a seamless circular loop
      const originals = [...grid.children] as HTMLElement[];
      const clones = originals.map((c) => {
        const clone = c.cloneNode(true) as HTMLElement;
        clone.setAttribute("aria-hidden", "true");
        clone.tabIndex = -1;
        grid.appendChild(clone);
        return clone;
      });

      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let offset = 0;
      let target: number | null = null;
      let paused = false;
      let last = performance.now();
      const speed = 42; // px/s

      const halfWidth = () => {
        const first = grid.children[0] as HTMLElement | undefined;
        const gap = 20;
        if (!first || originals.length === 0) return 0;
        return originals.length * (first.offsetWidth + gap);
      };

      const wrap = (val: number, half: number) => {
        if (half <= 0) return 0;
        return ((val % half) + half) % half;
      };

      const stepBy = (dir: 1 | -1) => {
        const first = grid.children[0] as HTMLElement | undefined;
        const half = halfWidth();
        if (!first || half <= 0) return;
        const delta = first.offsetWidth + 20;
        target = (target ?? offset) + dir * delta;
      };

      const arrows = document.createElement("div");
      arrows.className = "hc-arrows";
      ([[-1, "‹", "Previous project"], [1, "›", "Next project"]] as const).forEach(([dir, text, aria]) => {
        const b = Object.assign(document.createElement("button"), {
          type: "button",
          textContent: text,
          onclick: () => stepBy(dir),
        });
        b.setAttribute("aria-label", aria);
        arrows.appendChild(b);
      });
      headRow.appendChild(arrows);

      const onEnter = () => { paused = true; };
      const onLeave = () => { paused = false; };
      viewport.addEventListener("mouseenter", onEnter);
      viewport.addEventListener("mouseleave", onLeave);
      viewport.addEventListener("focusin", onEnter);
      viewport.addEventListener("focusout", onLeave);

      const loop = (now: number) => {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        const half = halfWidth();
        if (half > 0) {
          if (target !== null) {
            const diff = target - offset;
            if (Math.abs(diff) < 0.8) {
              offset = target;
              target = null;
            } else {
              offset += diff * (1 - Math.exp(-dt * 10));
            }
          } else if (!paused && !calm) {
            offset += speed * dt;
          }
          const display = wrap(offset, half);
          grid.style.transform = `translate3d(${-display}px, 0, 0)`;
        }
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);

      cleanups.push(() => {
        cancelAnimationFrame(raf);
        viewport.removeEventListener("mouseenter", onEnter);
        viewport.removeEventListener("mouseleave", onLeave);
        viewport.removeEventListener("focusin", onEnter);
        viewport.removeEventListener("focusout", onLeave);
        arrows.remove();
        clones.forEach((c) => c.remove());
        grid.style.transform = "";
        grid.classList.remove("hc-loop");
        if (viewport.parentElement) {
          viewport.before(grid);
          viewport.remove();
        }
      });
    }

    return () => {
      sheet?.removeEventListener("click", open);
      cleanups.forEach((fn) => fn());
    };
  }, [page]);

  return null;
}
