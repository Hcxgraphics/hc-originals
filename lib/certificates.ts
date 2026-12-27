import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { certifications, type Certification } from "@/data/certifications";

/** Attaches each file and WebP preview in public/certificates to the matching entry. */
export function listCertificates(): Certification[] {
  const dir = path.join(process.cwd(), "public", "certificates");
  const files = existsSync(dir) ? readdirSync(dir).filter((f) => /\.(png|jpe?g|webp|pdf)$/i.test(f)) : [];
  return certifications.map((c) => {
    const matches = files.filter((f) => f.replace(/\.[^.]+$/, "") === c.id);
    const pdf = matches.find((f) => f.toLowerCase().endsWith(".pdf"));
    const img = matches.find((f) => /\.(webp|png|jpe?g)$/i.test(f));
    const file = pdf ?? img;
    return {
      ...c,
      ...(file ? { file: `/certificates/${file}` } : {}),
      ...(img ? { preview: `/certificates/${img}` } : {}),
    };
  });
}
