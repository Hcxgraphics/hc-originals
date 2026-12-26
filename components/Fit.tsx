"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const CASES = /^\/(cop-cultural|asr-aviation|fundora|campus-adda|dunkel-braun)\/?$/;

/** Sticky case-study navigation, one-screen profile picker, and device frames that fit the viewport. */
export default function Fit() {
  const path = usePathname();

  useEffect(() => {
    if (path.startsWith("/profiles")) document.body.classList.add("hc-picker");

    const header = CASES.test(path) ? document.querySelector<HTMLElement>("header, nav") : null;
    header?.classList.add("hc-casenav");

    const fit = () => {
      if (header) document.body.style.paddingTop = `${header.offsetHeight}px`;
      if (path.startsWith("/asr-aviation")) return;
      const room = window.innerHeight - (header?.offsetHeight ?? 64) - 48;
      document.querySelectorAll<HTMLIFrameElement>('iframe[src*="figma.com"]').forEach((frame) => {
        let device: HTMLElement = frame;
        // climb to the outer bezel: the last ancestor that is about the same size as the screen
        while (device.parentElement && device.parentElement.offsetWidth <= frame.offsetWidth + 80 &&
          device.parentElement.offsetHeight <= frame.offsetHeight + 160) device = device.parentElement;
        device.style.zoom = "1";
        const scale = room / device.offsetHeight;
        if (scale < 1) {
          device.style.zoom = String(Math.max(scale, 0.5));
          device.style.marginInline = "auto";
        }
      });
    };
    fit();
    const late = window.setTimeout(fit, 1200);
    window.addEventListener("resize", fit);
    return () => {
      clearTimeout(late);
      window.removeEventListener("resize", fit);
      document.body.classList.remove("hc-picker");
      document.body.style.paddingTop = "";
    };
  }, [path]);

  return null;
}
