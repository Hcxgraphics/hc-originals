import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { certifications, type Certification } from "@/data/certifications";

/** Attaches each file in public/certificates to the entry with the same name. */
export function listCertificates(): Certification[] {
  const dir = path.join(process.cwd(), "public", "certificates");
  const files = existsSync(dir) ? readdirSync(dir).filter((f) => /\.(png|jpe?g|webp|pdf)$/i.test(f)) : [];
  return certifications.map((c) => {
    const match = files.find((f) => f.replace(/\.[^.]+$/, "") === c.id);
    return match ? { ...c, file: `/certificates/${match}` } : c;
  });
}
