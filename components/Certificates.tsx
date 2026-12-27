"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Certification } from "@/data/certifications";
import "./vault.css";

const W = 860, H = 600, CARD = 170, STEP = 70, SLOPE = 14 / 34, PER_BOX = 8;

const icon = (c: Certification) =>
  /python|sql|database/i.test(c.title) ? "database" : /red hat/i.test(c.title) ? "terminal" : /ccna|cisco certified/i.test(c.title) ? "lan"
  : /agile|jira/i.test(c.title) ? "view_kanban" : /learning|neural/i.test(c.title) ? "neurology" : /ai|mlops/i.test(c.title) ? "smart_toy" : "workspace_premium";

export default function Certificates({ items }: { items: Certification[] }) {
  const [target, setTarget] = useState<HTMLElement | null>(null);
  const [active, setActive] = useState<number | null>(null);
  const [box, setBox] = useState(0);
  const [zoom, setZoom] = useState(1);
  const dialog = useRef<HTMLDialogElement>(null);
  const pulled = useRef<HTMLDivElement>(null);
  const origin = useRef<DOMRect | null>(null);

  useEffect(() => {
    const section = document.getElementById("certifications");
    if (!section) return;
    // keep the section heading and swap the old vault for the box
    const hidden: HTMLElement[] = [];
    const hide = (el: Element) => [...el.children].forEach((child) => {
      const c = child as HTMLElement;
      if (c.matches(".hc-vault") || c.querySelector("h2") === null && c.tagName !== "H2") {
        if (!c.matches(".hc-vault, p")) { c.style.display = "none"; hidden.push(c); }
      } else if (c.tagName !== "H2") hide(c);
    });
    hide(section);
    setTarget(section);
    const resize = () => setZoom(Math.min(1, (section.clientWidth - 16) / W, Math.max(0.6, (window.innerHeight - 260) / H)));
    resize();
    window.addEventListener("resize", resize);
    return () => { window.removeEventListener("resize", resize); hidden.forEach((el) => (el.style.display = "")); };
  }, []);

  useEffect(() => {
    const card = pulled.current;
    if (active === null || !card || !dialog.current) return;
    if (!dialog.current.open) dialog.current.showModal();
    const from = origin.current;
    if (!from || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const to = card.getBoundingClientRect();
    const dx = from.x + from.width / 2 - (to.x + to.width / 2);
    const dy = from.y + from.height / 2 - (to.y + to.height / 2);
    const start = `translate(${dx}px, ${dy}px) scale(${from.width / to.width}) rotateY(-40deg)`;
    card.animate(
      [{ transform: start }, { transform: `translate(${dx}px, ${dy - 170}px) scale(.45) rotateY(-25deg)`, offset: 0.4 }, { transform: "none" }],
      { duration: 850, easing: "cubic-bezier(.22,1,.36,1)" },
    );
  }, [active]);

  if (!target) return null;

  const first = box * PER_BOX;
  const run = PER_BOX * STEP, x0 = 100, y0 = 290, x1 = x0 + run, y1 = y0 + run * SLOPE;
  const dx = CARD, dy = -CARD * SLOPE;
  const poly = (...p: number[][]) => p.map((v) => v.join(",")).join(" ");
  const open = (i: number, el: HTMLElement) => { origin.current = el.getBoundingClientRect(); setActive(i); };
  const item = active === null ? null : items[active];

  return createPortal(
    <div className="hc-vault">
      <div className="stage" style={{ width: W, height: H, zoom }}>
        <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
          <polygon className="lid" points={poly([x0 + dx, y0 + dy], [x1 + dx, y1 + dy], [x1 + dx + 30, y1 + dy - 220], [x0 + dx + 30, y0 + dy - 220])} />
          <polygon className="floor" points={poly([x0, y0 + 50], [x1, y1 + 50], [x1 + dx, y1 + dy + 50], [x0 + dx, y0 + dy + 50])} />
        </svg>
        {items.slice(first, first + PER_BOX).map((c, n) => { const i = first + n; return (
          <button key={c.id} type="button" aria-label={`${c.title}, ${c.issuer}`} className={active === i ? "file out" : "file"}
            style={{ left: x0 + n * STEP, top: y0 + n * STEP * SLOPE - 180, zIndex: n + 1 }} onClick={(e) => open(i, e.currentTarget)}>
            <small>{String(i + 1).padStart(2, "0")}</small>
            <i className="material-symbols-outlined" aria-hidden="true">{icon(c)}</i>
            <span>{c.title}</span>
          </button>
        ); })}
        <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" className="front">
          <polygon className="wall" points={poly([x0, y0 - 22], [x1, y1 - 22], [x1, y1 + 56], [x0, y0 + 56])} />
          <polygon className="end" points={poly([x1, y1 - 22], [x1 + dx, y1 + dy - 22], [x1 + dx, y1 + dy + 56], [x1, y1 + 56])} />
          <text transform={`translate(${x0 + 24} ${y0 + 34}) skewY(22.4)`}>HC ORIGINALS · CERTIFICATION VAULT</text>
        </svg>
      </div>
      <div className="tabs">{Array.from({ length: Math.ceil(items.length / PER_BOX) }, (_, n) => <button key={n} type="button" aria-pressed={box === n} onClick={() => setBox(n)}>Drawer {n + 1}</button>)}</div>
      <p className="hint">Pick a file to pull it out of the vault</p>
      <ul className="list">{items.map((c, i) => <li key={c.id}><button type="button" onClick={(e) => open(i, e.currentTarget)}>{c.title}</button></li>)}</ul>
      <dialog ref={dialog} data-lenis-prevent onClose={() => setActive(null)} onClick={(e) => e.target === dialog.current && dialog.current?.close()}>
        {item && (
          <div ref={pulled} className="pulled">
            <button type="button" className="close" aria-label="Close" onClick={() => dialog.current?.close()}>✕</button>
            {(() => {
              const imgSrc = item.preview ?? (item.file && !item.file.endsWith(".pdf") ? item.file : undefined);
              return imgSrc ? <img src={imgSrc} alt={`${item.title} certificate`} /> : <div className="seal">HC</div>;
            })()}
            <h3>{item.title}</h3>
            <p>{item.issuer}</p>
            {item.file && <a href={item.file} target="_blank" rel="noopener noreferrer">View certificate ↗</a>}
          </div>
        )}
      </dialog>
    </div>,
    target,
  );
}
