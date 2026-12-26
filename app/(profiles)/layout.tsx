import "material-symbols/outlined.css";
import { seo } from "@/lib/seo";
import type { Metadata } from "next";
import "@/tw/profiles/page.css";
export const metadata: Metadata = seo("profiles", "HC Originals \u2014 Who's Watching?");
export const viewport = { width: "device-width", initialScale: 1 };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (<html lang="en" className="" suppressHydrationWarning><head><link rel="stylesheet" href={"https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&display=swap"} /><link rel="stylesheet" href={"https://fonts.googleapis.com/css2?family=Raleway:wght@400;500;600;700&display=swap"} /><link rel="stylesheet" href={"https://fonts.googleapis.com/css2?family=Red+Hat+Mono&display=swap"} /></head>
    <body className={"bg-surface text-on-surface antialiased selection:bg-primary selection:text-on-primary"} suppressHydrationWarning>{children}</body></html>);
}
