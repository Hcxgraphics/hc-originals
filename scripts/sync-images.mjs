// Runs before dev and build: points each Google-hosted picture at your file in public/slots, when there is one.
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";

const slots = JSON.parse(readFileSync("data/image-slots.json", "utf8"));
const files = [...readdirSync("app", { recursive: true }).filter((f) => f.endsWith("content.json")).map((f) => `app/${f}`), "data/achievements.ts"];

for (const [name, remote] of Object.entries(slots)) {
  const ext = ["jpg", "png", "webp"].find((e) => existsSync(`public/slots/${name}.${e}`));
  if (!ext) continue;
  for (const file of files) {
    const text = readFileSync(file, "utf8");
    if (text.includes(remote)) writeFileSync(file, text.split(remote).join(`/slots/${name}.${ext}`));
  }
  console.log(`image slot connected: ${name}`);
}
