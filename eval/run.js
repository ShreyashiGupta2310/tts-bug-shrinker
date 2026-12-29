import fs from "node:fs";
import { trial } from "../src/trial.js";
import { check } from "../src/check.js";

const cases = JSON.parse(fs.readFileSync("eval/cases.json", "utf8"));
const results = [];

for (const label of ["control", "beta"]) {
  for (const [id, c] of cases.entries()) {
    try {
      const r = await trial(c.text, label);
      results.push({ id, label, type: c.type, ...r, failed: check(c.text, r.heard, c.must) });
    } catch (e) {
      console.error(label, id, e.message); // screen only: errors may name the model
      results.push({ id, label, type: c.type, error: true, failed: [] });
    }
    fs.writeFileSync("results.json", JSON.stringify(results, null, 2));
  }
}

for (const label of ["control", "beta"]) {
  const done = results.filter((r) => r.label === label && !r.error);
  const bad = done.filter((r) => r.failed.length);
  console.log(label, `${bad.length} failed of ${done.length}`);
}