"use client";
import ProfileBar from "./ProfileBar";
import Fit from "./Fit";
import KawaiiCompanion from "./companion/KawaiiCompanion";
import PageTouches from "./PageTouches";
import Flow from "./Flow";
import Enhancements from "./Enhancements";
import { memo, useEffect, useRef } from "react";

type PageScript = { src?: string | null; code: string; id?: string | null };
type Props = { html?: string; children?: React.ReactNode; scripts: PageScript[] };

/** Renders exported Stitch markup, then runs its scripts in their original order. */
function StitchPage({ html, children, scripts }: Props) {
  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    (async () => {
      for (const item of scripts) {
        await new Promise<void>((done) => {
          const el = document.createElement("script");
          if (item.id) el.id = item.id;
          if (item.src) {
            el.src = item.src;
            el.onload = el.onerror = () => done();
          } else el.textContent = item.code;
          document.body.appendChild(el);
          if (!item.src) done();
        });
      }
      document.dispatchEvent(new Event("DOMContentLoaded"));
      window.dispatchEvent(new Event("load"));
    })();
  }, [scripts]);
  return (<>{children ?? <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: html ?? "" }} />}<ProfileBar /><Enhancements /><Flow /><PageTouches /><KawaiiCompanion /><Fit /></>);
}
export default memo(StitchPage);
