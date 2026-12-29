# tts-bug-shrinker

Does a voice model say the important parts of a sentence correctly? This command-line tool tests that for Hindi and Hinglish.

Built for the **Sarvam AI Year-End Hackathon**, **Beta Testers** track.

> > **Status: in progress.** Speak and listen work with the control model, and the word checker passes its 2 tests. The beta comparison is not verified yet.

## The problem

If a voice says the wrong amount, or drops "mat" (don't), the listener may do the wrong thing. Listening to every clip by hand does not scale, so this tool flags suspicious ones.

## How it works

```text
sentence -> TTS -> audio -> speech to text -> check critical words -> pass or fail
```

1. A test case lists a sentence and the words that must survive.
2. A TTS model speaks the sentence.
3. Saaras writes down what it heard.
4. Plain code checks for the critical words.
5. A person listens to each failure, because the transcriber can be wrong too.

## Models

| Job | Model |
| --- | --- |
| Model under test | Sarvam's latest TTS model (early access) |
| Control, for comparison | `bulbul:v4-flash` |
| Speech to text | `saaras:v4` |

## Setup

Needs Node.js 20.6 or newer and a Sarvam API key.

```bash
npm install
cp .env.example .env   # then fill in your values
node --test                          # free, no API calls
node --env-file=.env eval/run.js     # uses credits
```

Beta model access is private, so its settings are not included.

## Results

_Not run yet._

| Model | Sentences | Flagged | Confirmed TTS errors | Listener errors | Unsure |
| --- | --- | --- | --- | --- | --- |
| Control | | | | | |
| Latest TTS | | | | | |

### One failure, made smaller

- Original sentence: _to be added_
- Smallest sentence that still fails: _to be added_
- How often it failed: _to be added_

## Feedback for Sarvam

_For each issue: input, expected, what happened, how often._

## Limitations

- A small test set written by one person.
- A flagged failure may come from the transcriber, not the voice.
- Word presence is checked, not word order or meaning.
- Clear pronunciation is not the same as natural-sounding speech.