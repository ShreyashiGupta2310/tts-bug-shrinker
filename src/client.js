import { SarvamAIClient } from "sarvamai";
export const sarvam = new SarvamAIClient({
  apiSubscriptionKey: process.env.SARVAM_API_KEY,
});