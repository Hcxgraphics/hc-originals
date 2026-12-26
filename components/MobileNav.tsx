"use client";
import { useRef } from "react";
import "./mobile-nav.css";

export type NavLink = { label: string; href: string };

export default function MobileNav({ links }: { links: NavLink[] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();
  return (
    <>
      <button type="button" className="mnav-toggle" aria-label="Open menu" onClick={() => ref.current?.showModal()}>☰</button>
      <dialog ref={ref} className="mnav" aria-label="Site menu" onClick={(e) => e.target === ref.current && close()}>
        <button type="button" className="mnav-close" aria-label="Close menu" onClick={close}>✕</button>
        <nav>{links.map((l) => <a key={l.href} href={l.href} onClick={close}>{l.label}</a>)}</nav>
      </dialog>
    </>
  );
}
