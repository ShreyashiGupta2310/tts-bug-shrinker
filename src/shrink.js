export async function shrink(words, stillFails, maxTests = 15) {
  let current = [...words];
  let tests = 0;
  let i = 0;
  while (i < current.length && tests < maxTests) {
    const candidate = current.toSpliced(i, 1);
    tests++;
    if (candidate.length && (await stillFails(candidate))) current = candidate;
    else i++;
  }
  return current;
}