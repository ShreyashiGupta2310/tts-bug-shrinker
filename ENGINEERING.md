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


## M3: Comparison on 15 sentences
- Result: no critical-word errors flagged for either model after fixing the test.
- Broke: the date check flagged "23-11" because it only accepted "23/11".
- How I found it: listened to the audio and compared it with the transcript.
- Learned: check the test before blaming the model.
- Average generation time (REST, one run each): control 542 ms, latest TTS 666 ms.

M4: Shrinker and harder cases
Built: the shrinker, tested with a fake failure (3 of 3 tests pass).
Result on 17 sentences: 1 flag for each model. Both clips sounded correct.
Average generation time: control 594 ms, latest TTS 714 ms.
Also tried: emotion and laugh tags on the latest model, and heard both.