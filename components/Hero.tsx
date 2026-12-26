import Html from "./Html";
import { optimiseImages } from "@/lib/images";

const base = {
  "section": "hero-viewport relative w-full flex items-center px-gutter-lg md:px-stage-margin pt-28 pb-16 md:pt-section md:pb-section overflow-hidden",
  "layers": [
    "hero-ambient-glow pointer-events-none absolute inset-0 z-0",
    "hero-vignette pointer-events-none absolute inset-0 z-0",
    "hero-grain pointer-events-none absolute inset-0 z-0"
  ],
  "grid": "relative z-20 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-xl lg:gap-gutter-lg",
  "left": "relative z-20 lg:col-span-8 flex flex-col gap-gutter-md md:gap-gutter-lg",
  "right": "lg:col-span-4 flex items-center justify-center lg:justify-end gap-gutter-md md:gap-gutter-lg",
  "label": "hero-enter-1 flex items-center gap-gutter-sm",
  "name": "hero-enter-2 hero-name-display font-display text-display-lg-mobile md:text-display-lg font-bold text-on-surface tracking-tight",
  "tagline": "hero-enter-3 font-display italic text-headline-lg-mobile md:text-headline-lg text-on-surface/95 text-balance",
  "highlight": "hero-gradient-word font-semibold",
  "description": "hero-enter-4 font-body text-body-md text-on-surface/75 max-w-xl text-pretty",
  "tags": "hero-enter-5 flex flex-wrap items-center gap-gutter-sm pt-gutter-xs"
};

export type HeroProps = {
  label: string; name: string; taglineBefore: string; highlight: string; taglineAfter: string;
  description: string; tags: string; portrait: string; tools: string; classes?: Partial<typeof base>;
};

const markup = (html: string) => ({ __html: html });

export default function Hero(p: HeroProps) {
  const c = { ...base, ...p.classes };
  return (
    <section id="home" className={c.section}>
      {c.layers.map((layer) => <div key={layer} className={layer} />)}
      <div className={c.grid}>
        <div className={c.left}>
          <div className={c.label} dangerouslySetInnerHTML={markup(p.label)} />
          <h1 className={c.name} dangerouslySetInnerHTML={markup(p.name)} />
          <p className={c.tagline}>
            <span className="contents" dangerouslySetInnerHTML={markup(p.taglineBefore)} />
            <span className={c.highlight}>{p.highlight}</span>
            <span className="contents" dangerouslySetInnerHTML={markup(p.taglineAfter)} />
          </p>
          <p className={c.description}>{p.description}</p>
          <div className={c.tags} dangerouslySetInnerHTML={markup(p.tags)} />
        </div>
        <div className={c.right}>
          <Html html={optimiseImages(p.portrait)} />
          <Html html={p.tools} />
        </div>
      </div>
    </section>
  );
}
