import "material-symbols/outlined.css";
import { seo } from "@/lib/seo";
import type { Metadata } from "next";
import "@/tw/about/page.css";
export const metadata: Metadata = seo("about", "HC Originals \u2014 About Me");
export const viewport = { width: "device-width", initialScale: 1 };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (<html lang="en" className="" suppressHydrationWarning><head><link rel="stylesheet" href={"https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,800;1,400;1,700&display=swap"} /><link rel="stylesheet" href={"https://fonts.googleapis.com/css2?family=Raleway:wght@400;500;600;700;800;900&display=swap"} /><link rel="stylesheet" href={"https://fonts.googleapis.com/css2?family=Red+Hat+Mono&display=swap"} /><link rel="stylesheet" href={"https://fonts.googleapis.com/css2?family=Caveat:wght@500;600;700&display=swap"} /></head>
    <body className={"bg-surface text-on-surface antialiased selection:bg-primary selection:text-on-primary"} suppressHydrationWarning>{children}</body></html>);
}
