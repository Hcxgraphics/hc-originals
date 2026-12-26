import "material-symbols/outlined.css";
import { seo } from "@/lib/seo";
import type { Metadata } from "next";
import "@/tw/dunkel-braun/page.css";
export const metadata: Metadata = seo("dunkel-braun", "HC Originals \u2014 Dunkel Braun Case Study");
export const viewport = { width: "device-width", initialScale: 1 };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (<html lang="en" className="" suppressHydrationWarning><head><link rel="stylesheet" href={"https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,400&display=swap"} /><link rel="stylesheet" href={"https://fonts.googleapis.com/css2?family=Raleway:wght@400;500;600;700&display=swap"} /><link rel="stylesheet" href={"https://fonts.googleapis.com/css2?family=Red+Hat+Mono:wght@400;500&display=swap"} /></head>
    <body className={"bg-surface text-on-surface antialiased selection:bg-primary selection:text-on-primary"} suppressHydrationWarning>{children}</body></html>);
}
