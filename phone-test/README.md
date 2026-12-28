# Phone test, 28 and 29 December 2026

**Question:** does an answer survive when I leave the TensorPass app, or lose my connection?

| What happened about 5 seconds after asking | Runs | Finished |
| --- | --- | --- |
| Stayed in the app | 1 | 1 |
| Home screen for 60 seconds | 15 | 14 |
| Screen off for 60 seconds | 2 | 2 |
| Internet off for 30 seconds, app open | 2 | 0 |

Each run is in [results.csv](results.csv). Most have a [screenshot](screenshots) with the same number.

## Setup

- TensorPass 0.2.6, Android 15, phone model NIC-LX2
- One agent, one conversation, a Claude account
- Phone connected to a computer and charging

An AI agent ran the steps on my phone through the computer. The screenshots are cut to the conversation and saved with fewer colours. Nothing else in them was changed.

## Method

1. Ask for a long explanation that ends with a marker that is different in every run, like `DONE-MARK-20261229_000413-104`.
2. After about 5 seconds, leave the app, turn the screen off, or turn Wi-Fi off. Mobile data was already off.
3. Come back, or turn Wi-Fi on, and look for the marker at the end of the answer.

## A mistake of my own

Run 4 first looked like an answer that was cut off, because its marker was too short. I had started to plan around it. The second day showed that the test had typed the marker short in the question, and the answer repeated it. The answer was complete.

The marker also stands in the question, so the script first scored two runs wrongly. Those were corrected by reading the screens.

## What this does not show

- **How often answers get lost.** This is one phone, one account and few runs.
- **Why run 12 was lost.** It happened once.
- **Runs 7 and 8 without doubt.** The phone was in use around them.
- **Runs 11, 16, 17, 18 and 20 in a picture.** They rest on the text that Android reported for the screen.
- **Other conditions.** Not tested: a ChatGPT or Gemini account, answers of several minutes, an unplugged phone, another phone, or an iPhone.

## Also seen

In Settings, one press of Back went to the phone's home screen, as in [issue 972](https://github.com/tensorpass/aiconnect/issues/972). I tried it once.
