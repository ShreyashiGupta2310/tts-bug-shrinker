import fs from "node:fs";
import { createHash } from "node:crypto";
import { speak } from "./speak.js";
import { listen } from "./listen.js";

fs.mkdirSync("audio", { recursive: true });

export async function trial(text, label, attempt = 1) {
  const key = createHash("sha1").update(`${label}|${text}|${attempt}`).digest("hex").slice(0, 12);
  const wav = `audio/${key}.wav`;
  const saved = `audio/${key}.json`;
  if (fs.existsSync(saved)) return JSON.parse(fs.readFileSync(saved, "utf8"));
  const start = Date.now();
  fs.writeFileSync(wav, await speak(text, label));
  const ttsMs = Date.now() - start;
  const result = { wav, ttsMs, heard: await listen(wav) };
  fs.writeFileSync(saved, JSON.stringify(result));
  return result;
}