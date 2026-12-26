import StitchPage from "@/components/StitchPage";
import { optimiseImages } from "@/lib/images";
import SiteNav from "@/components/SiteNav";
import { navigation } from "@/data/navigation";
import Hero from "@/components/Hero";
import TheEnd from "@/components/TheEnd";
import Html from "@/components/Html";
import { heroes } from "@/data/heroes";
import { endings } from "@/data/endings";
import page from "../content.json";
export default function Page() {
  const { before, middle, tail, after, mainClass } = page.parts;
  return (
    <>
      <SiteNav {...navigation["product-manager"]} />
      <StitchPage scripts={page.scripts}>
        <Html html={optimiseImages(before)} />
        <main className={mainClass}>
          <Hero {...heroes["product-manager"]} />
          <Html html={optimiseImages(middle)} />
          <TheEnd {...endings["product-manager"]} />
          <Html html={optimiseImages(tail)} />
        </main>
        <Html html={after} />
      </StitchPage>
    </>
  );
}
