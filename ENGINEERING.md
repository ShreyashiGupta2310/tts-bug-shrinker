# Engineering journal

What I did, what broke and what I learned.

## M1: Speak and listen (control model)
- Built: text to voice (`bulbul:v4-flash`), then voice to text (`saaras:v4`).
- Result: I said "नमस्ते" and Saaras heard "नमस्ते।". Voice generation took 919 ms.
- Broke: at first I could not hear any voice.
- How I fixed it: (fill in)
- Learned: (fill in)
- Still open: the beta model is not confirmed yet.

## M2: Word checker
- Built: a check that important words survive in the transcript.
- Result: 2 of 2 tests pass, including catching 5,000 when 500 was expected.
- Learned: the checker must be tested before I trust its results.
- Still open: (fill in)