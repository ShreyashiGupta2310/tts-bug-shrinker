import fs from "node:fs";
import { sarvam } from "./client.js";

export async function listen(file) {
  const res = await sarvam.speechToText.transcribe({
    file: fs.createReadStream(file),
    model: "saaras:v4",
    mode: "codemix",
  });
  return res.transcript;
}