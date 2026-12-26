type Entry = Record<string, string | undefined>;

const escape = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Fills card templates with data. Extra entries reuse the last card's layout. */
export function fill(html: string, templates: Record<string, string[]>, data: Record<string, Entry[]>): string {
  return html.replace(/<!--slot:(\w+)-->/g, (_, name: string) =>
    data[name].map((entry, i) =>
      templates[name][Math.min(i, templates[name].length - 1)].replace(/\{\{(\w+)\}\}/g, (__, key: string) => escape(entry[key] ?? "")),
    ).join(""),
  );
}
