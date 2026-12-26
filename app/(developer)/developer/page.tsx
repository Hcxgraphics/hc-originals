import StitchPage from "@/components/StitchPage";
import { optimiseImages } from "@/lib/images";
import SiteNav from "@/components/SiteNav";
import { navigation } from "@/data/navigation";
import { fill } from "@/lib/fill";
import { projects } from "@/data/projects";
import { experience } from "@/data/experience";
import { achievements } from "@/data/achievements";
import Hero from "@/components/Hero";
import TheEnd from "@/components/TheEnd";
import Html from "@/components/Html";
import { heroes } from "@/data/heroes";
import { endings } from "@/data/endings";
import Certificates from "@/components/Certificates";
import { listCertificates } from "@/lib/certificates";
import page from "../content.json";
const data = { code: `window.__achievements = ${JSON.stringify(achievements)};` };

export default function Page() {
  const { before, middle, tail, after, mainClass } = page.parts;
  return (
    <>
      <SiteNav {...navigation["developer"]} />
      <Certificates items={listCertificates()} />
      <StitchPage scripts={[data, ...page.scripts]}>
        <Html html={optimiseImages(fill(before, page.templates, { projects, experience }))} />
        <main className={mainClass}>
          <Hero {...heroes["developer"]} />
          <Html html={optimiseImages(fill(middle, page.templates, { projects, experience }))} />
          <TheEnd {...endings["developer"]} />
          <Html html={optimiseImages(fill(tail, page.templates, { projects, experience }))} />
        </main>
        <Html html={after} />
      </StitchPage>
    </>
  );
}
