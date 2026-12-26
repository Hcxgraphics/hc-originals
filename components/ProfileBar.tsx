"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { contact, resumes } from "@/data/contact";
import "./nav.css";

const profiles = [["/developer/", "Developer"], ["/designer/", "Designer"], ["/product-manager/", "Product Manager"], ["/about/", "About Me"]];

export default function ProfileBar() {
  const path = usePathname().replace(/\/?$/, "/");
  const index = profiles.findIndex(([href]) => href === path);

  useEffect(() => {
    const resume = resumes[path];
    const isResume = (el: Element) => /(resume|résumé|\bcv\b)/i.test(el.textContent ?? "");
    if (!resume) document.querySelectorAll<HTMLElement>("main a, main button").forEach((el) => { if (isResume(el)) el.style.display = "none"; });
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element).closest("a, button");
      if (!el || el.closest(".hc-profiles")) return;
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

  if (index < 0) return null;
  const [nextHref, nextLabel] = profiles[(index + 1) % profiles.length];
  return (
    <aside className="hc-profiles">
      <p><a href={`mailto:${contact.email}`}>{contact.email}</a><a href={contact.linkedin}>LinkedIn</a><a href={contact.github}>GitHub</a></p>
      <nav aria-label="Profiles">
        {profiles.map(([href, label], i) => <a key={href} href={href} aria-current={i === index ? "page" : undefined}>{i + 1}. {label}</a>)}
      </nav>
      <a className="next" href={nextHref}>Next profile: {nextLabel} →</a>
    </aside>
  );
}
