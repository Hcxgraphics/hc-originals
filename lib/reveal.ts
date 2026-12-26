/** Headings appear first, then the cards beneath them, one by one. Tune the feel here. */
const DURATION = 900;
const STAGGER = 130;
const RISE = "32px";
const EASING = "cubic-bezier(0.22, 1, 0.36, 1)";

const SKIP = "#home, #the-end, dialog, [role=dialog], header, .hc-profiles";

/** Only these sections animate. Add or remove ids to taste. */
const CARDS = ":is(#featured-projects, #top-skills, #experience, #publications, #certifications, #selected-work, #bonus-episodes, #products, #toolkit, #work-showcase)";
const HEADINGS = `:is(${CARDS}, #achievements, #design-skills)`;

const inFlow = (el: Element) => !["fixed", "absolute"].includes(getComputedStyle(el).position);

/** A card group: at least two similar, reasonably large siblings. */
function cardsIn(parent: Element): HTMLElement[] {
  const kids = ([...parent.children] as HTMLElement[]).filter((el) => inFlow(el) && el.offsetHeight > 80 && el.offsetWidth > 100);
  const alike = kids.filter((el) => el.tagName === kids[0].tagName && el.classList[0] === kids[0].classList[0]);
  return alike.length >= 2 ? alike : [];
}

export function revealOnScroll(): () => void {
  const groups = new Map<Element, HTMLElement[]>();
  const taken: Element[] = [];
  const free = (el: Element) => !el.closest(SKIP) && !taken.some((t) => t === el || t.contains(el) || el.contains(t));

  document.querySelectorAll(`${CARDS}, ${CARDS} *`).forEach((parent) => {
    if (!free(parent)) return;
    const cards = cardsIn(parent);
    if (!cards.length) return;
    taken.push(...cards);
    groups.set(parent, cards);
  });
  document.querySelectorAll<HTMLElement>(`${HEADINGS} h2, ${HEADINGS} h2 + p`).forEach((el) => {
    if (free(el) && inFlow(el)) groups.set(el, [el]);
  });

  const observer = new IntersectionObserver(
    (entries) => entries.filter((e) => e.isIntersecting).forEach((entry) => {
      observer.unobserve(entry.target);
      const isHeading = /^(H2|H3|P)$/.test(entry.target.tagName);
      groups.get(entry.target)!.forEach((el, i) => {
        el.style.opacity = "";
        el.animate(
          [{ opacity: 0, translate: `0 ${RISE}` }, { opacity: getComputedStyle(el).opacity, translate: "0 0" }],
          { duration: DURATION, delay: (isHeading ? 0 : 180) + Math.min(i, 6) * STAGGER, easing: EASING, fill: "backwards" },
        );
      });
    }),
    { rootMargin: "0px 0px -8% 0px" },
  );

  groups.forEach((items, trigger) => {
    if (trigger.getBoundingClientRect().top < window.innerHeight) return;
    items.forEach((el) => (el.style.opacity = "0"));
    observer.observe(trigger);
  });

  return () => {
    observer.disconnect();
    groups.forEach((items) => items.forEach((el) => (el.style.opacity = "")));
  };
}
