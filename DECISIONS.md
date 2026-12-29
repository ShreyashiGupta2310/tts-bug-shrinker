# Decisions

Why I chose things, in simple words.

## Test a voice model instead of building an agent
- Why: little time, and the Beta Testers track asks for test harnesses and feedback.
- What I give up: a flashy app demo.

## Compare against a control model
- Why: one model's score means little without something to compare it with.
- What I give up: more credits and time.

## Use the REST API for TTS
- Why: I need a complete audio file to test, not live playback.
- What I give up: I cannot measure how soon the first audio arrives.

## Check words with plain code, not an AI judge
- Why: it is free, gives the same answer every time and can be tested.
- What I give up: it cannot understand meaning or word order.

## Match whole words
- Why: "500" must not be found inside "5000".
- What I give up: every correct spelling has to be listed.