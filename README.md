# tts-bug-shrinker

Does a voice model say the important parts of a sentence correctly? This command-line tool tests that for Hindi and Hinglish.

Built for the **Sarvam AI Year-End Hackathon**, **Beta Testers** track.

## The problem

If a voice says the wrong amount, or drops "मत" (don't), the listener may do the wrong thing. This tool flags suspicious sentences so a person knows which clips to check.

## How it works

```text
sentence -> TTS -> audio -> speech to text -> check critical words -> pass or flag
```

| Job | Model |
| --- | --- |
| Model under test | Sarvam's latest TTS model (early access) |
| Control, for comparison | `bulbul:v4-flash` |
| Speech to text | `saaras:v4` |

Saved audio and transcripts are reused, so reruns do not spend credits again.

## Setup

Needs Node.js 20.6 or newer and a Sarvam API key.

```bash
npm install
cp .env.example .env                 # then fill in your values
node --test                          # free, no API calls
node --env-file=.env eval/run.js     # uses credits
```

Beta model access is private, so its settings are not included.

## Results

17 sentences, each spoken once per model.

| Model | Flagged | Average generation time (observed) |
| --- | --- | --- |
| `bulbul:v4-flash` (control) | 1 of 17 | 594 ms |
| Sarvam's latest TTS model | 1 of 17 | 714 ms |

I listened to both flagged clips and the audio was correct, so I count them as false alarms, not voice errors.

An earlier false alarm came from my own test: 23/11 was transcribed as 23-11. I fixed the test.

## Shrinker

`src/shrink.js` removes one word at a time and keeps the removal if the failure remains. It is tested with a fake failure. It has not been run on a real one, because I found no confirmed voice error.

## Feedback for Sarvam

1. **Emotion:** I tried `<happy>` and `[LAUGH]`, and could hear both the emotion and the laugh. This was a short test.
2. **Voices:** there were many voices and emotion options, more than I could explore in the time.


## Limitations

- A small test set, with one run per sentence.
- A flag may come from the transcriber or the test, not the voice.
- Passing clips were not all reviewed by a person.
- Word presence is checked, not word order or meaning.
- Times are total REST request times, not time to first audio.

