"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { contact, resumes } from "@/data/contact";

export default function ProfileBar() {
  const path = usePathname().replace(/\/?$/, "/");

  useEffect(() => {
    const resume = resumes[path];
    const isResume = (el: Element) => /(resume|résumé|\bcv\b)/i.test(el.textContent ?? "");
    if (!resume) document.querySelectorAll<HTMLElement>("main a, main button").forEach((el) => { if (isResume(el)) el.style.display = "none"; });
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element).closest("a, button");
      if (!el) return;
      if (resume && isResume(el)) {
        e.preventDefault();
        e.stopPropagation();
        const link = document.createElement("a");
        link.href = resume;
        link.download = resume.split("/").pop()!;
        link.click();
        return;
      }
      const label = el.textContent?.toLowerCase() ?? "";
      const href = el.getAttribute("href") ?? "";
      const url = /email me/.test(label) || href.startsWith("mailto:") ? `mailto:${contact.email}`
        : /linkedin/.test(label) ? contact.linkedin
        : /github/.test(label) && /^(#|https:\/\/github\.com\/?)?$/.test(href) ? contact.github : "";
      if (!url) return;
      e.preventDefault();
      e.stopPropagation();
      window.open(url, url.startsWith("mailto:") ? "_self" : "_blank", "noopener");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [path]);

  return null;
}
