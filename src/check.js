const clean = (s) =>
  s.normalize("NFD")
    .replace(/\u093C/g, "")        // ignore nukta
    .replace(/\u0901/g, "\u0902")  // treat both nasal marks alike
    .toLowerCase()
    .replace(/(\d),(?=\d)/g, "$1"); // 1,05,000 -> 105000

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const hasWord = (text, word) =>
  new RegExp(`(?<![\\p{L}\\p{M}\\p{N}])${escape(word)}(?![\\p{L}\\p{M}\\p{N}])`, "u").test(text);

// returns the important words that got lost
export function check(text, heard, must) {
  const said = clean(text);
  const got = clean(heard);
  return must
    .filter((m) => hasWord(said, clean(m.word)))
    .filter((m) => !m.accept.some((a) => hasWord(got, clean(a))))
    .map((m) => m.word);
}