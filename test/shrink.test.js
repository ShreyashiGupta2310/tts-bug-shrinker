import test from "node:test";
import assert from "node:assert/strict";
import { shrink } from "../src/shrink.js";

test("keeps only the word that causes failure", async () => {
  const fake = async (words) => words.includes("bad");
  assert.deepEqual(await shrink(["a", "bad", "c"], fake), ["bad"]);
});