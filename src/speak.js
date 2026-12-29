import { sarvam } from "./client.js";

export async function speak(text, label) {
  const beta = label === "beta";
  const model = beta ? process.env.TTS_BETA_MODEL : "bulbul:v4-flash";
  const speaker = beta ? process.env.TTS_BETA_SPEAKER : "aparna_hi_customer";
  if (!model || !speaker) throw new Error("Fill in the TTS values in .env");
  const res = await sarvam.textToSpeech.convert({
    text, model, speaker, language_code: "hi-IN",
  });
  return Buffer.from(res.audios.join(""), "base64");
}