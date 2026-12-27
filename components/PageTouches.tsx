"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { resumes } from "@/data/contact";

const CASES = [["Cop Cultural", "/cop-cultural/"], ["ASR Aviation", "/asr-aviation/"], ["Fundora", "/fundora/"], ["Campus Adda", "/campus-adda/"], ["Dunkel Braun", "/dunkel-braun/"]];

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

    const picks = document.createElement("nav");
    const work = page === "designer" ? document.getElementById("selected-work") : null;
    if (work) {
      picks.className = "hc-picks";
      picks.setAttribute("aria-label", "Case studies");
      CASES.forEach(([name, href]) => picks.appendChild(Object.assign(document.createElement("a"), { href, textContent: name })));
      work.appendChild(picks);
    }
    return () => { sheet?.removeEventListener("click", open); picks.remove(); };
  }, [page]);

  return null;
}
