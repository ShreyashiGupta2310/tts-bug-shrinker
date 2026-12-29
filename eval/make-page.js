import fs from "node:fs";
const read = (f) => JSON.parse(fs.readFileSync(f, "utf8"));
const cases = read("eval/cases.json");
const safe = (s = "") => String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;");
const rows = read("results.json").map((r) =>
  `<tr><td>${r.label === "beta" ? "Latest TTS" : "Control"}</td><td>${safe(cases[r.id].text)}</td><td>${safe(r.heard)}</td><td>${r.error ? "error" : r.failed.length ? "flagged" : "pass"}</td></tr>`
).join("\n");
fs.mkdirSync("docs", { recursive: true });
fs.writeFileSync("docs/index.html", `<!doctype html><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>TTS test results</title>
<h1>Hindi and Hinglish TTS test results</h1>
<p>One run per sentence. Checked by transcribing the audio.</p>
<table border="1" cellpadding="6"><tr><th>Model</th><th>Sent</th><th>Heard</th><th>Result</th></tr>
${rows}</table>`);