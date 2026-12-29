# Decisions

## Test a voice model instead of building an agent
- Why: little time, and the Beta Testers track suits test harnesses and feedback.
- What I give up: a flashy app demo.

## Compare against a control model
- Why: one model's result means little on its own.
- What I give up: more credits and time.

## Use the REST API for TTS
- Why: I need a complete audio file to test.
- What I give up: I cannot measure time to first audio.

## Check words with plain code, not an AI judge
- Why: it is free, repeatable and testable.
- What I give up: it does not understand meaning or word order.

## Match whole words
- Why: "500" must not be found inside "5000".
- What I give up: every correct spelling has to be listed.

## Report false alarms openly
- Why: a flag is a reason to listen, not proof of a voice error.
- What I give up: the raw score looks less clean.

## Do not shrink false alarms
- Why: shrinking a test mistake says nothing about the model.
- What I give up: no real shrunk example to show.