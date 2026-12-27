import StitchPage from "@/components/StitchPage";
import { optimiseImages } from "@/lib/images";
import SiteNav from "@/components/SiteNav";
import { navigation } from "@/data/navigation";
import page from "../content.json";
export default function Page() { const nav = navigation.developer;
  return <><SiteNav {...nav} links={nav.links.map((l) => ({ ...l, href: `/developer/${l.href}` }))} /><StitchPage {...page} html={optimiseImages(page.html)} /></>; }
