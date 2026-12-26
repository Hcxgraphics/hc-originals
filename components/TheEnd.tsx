export type TheEndProps = { title: string; prompt: string; links: { href: string; icon: string; label: string }[] };

const credits = "<div class=\"mt-24 md:mt-32 pt-gutter-xl flex flex-col items-center gap-gutter-xs\">\n<span class=\"font-mono text-mono-sm uppercase tracking-widest text-on-surface/80\" data-design-text-token=\"mono-sm\">HC ORIGINALS</span>\n<p class=\"font-body text-mono-sm text-on-surface-muted\" data-design-text-token=\"mono-sm\">An original production by Harshada Chandel.</p>\n<p class=\"font-mono text-mono-sm text-on-surface-muted pt-gutter-xs\" data-design-text-token=\"mono-sm\">© 2026 HC ORIGINALS. All rights reserved.</p>\n</div>";

export default function TheEnd({ title, prompt, links }: TheEndProps) {
  return (
    <section id="the-end" aria-labelledby="the-end-heading" className="the-end-section relative z-20 w-full border-t border-on-surface/10 overflow-hidden px-gutter-lg md:px-stage-margin is-ended">
      <div aria-hidden="true" className="the-end-darken pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="the-end-glow pointer-events-none absolute inset-0" />
      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center">
        <div className="the-end-title-wrap">
          <h2 id="the-end-heading" className="the-end-title">{title}</h2>
          <div aria-hidden="true" className="the-end-sweep" />
        </div>
        <div className="mt-gutter-xl md:mt-section flex flex-col items-center gap-gutter-lg">
          <p className="font-body text-body-md text-on-surface-muted tracking-wide">{prompt}</p>
          <nav aria-label="Switch portfolio profile" className="flex flex-wrap items-center justify-center gap-gutter-md">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="profile-switch-pill inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full font-body font-medium text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-on-surface">
                <span aria-hidden="true" className="material-symbols-outlined text-body-md text-primary leading-none">{l.icon}</span>
                <span>{l.label}</span>
              </a>
            ))}
          </nav>
        </div>
        <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: credits }} />
      </div>
    </section>
  );
}
