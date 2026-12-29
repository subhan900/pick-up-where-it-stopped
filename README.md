# Pick up where it stopped

A release plan for the TensorPass phone app, by Subhan Ahmed. I tested the app on my phone. When the internet dropped for 30 seconds, the answer stopped and never went on. This is the plan to fix that, and what I would ship before and after it.

**[Open the page](https://subhan900.github.io/pick-up-where-it-stopped/)**

[![The answer in the app now stops when the internet drops. In my proposal, it goes on from where it stopped.](preview.png)](https://subhan900.github.io/pick-up-where-it-stopped/)

| File | What it is |
| --- | --- |
| [SPEC.md](SPEC.md) | What to build, with acceptance checks |
| [phone-test](phone-test) | Method, results and screenshots of 20 runs |
| [app-reports.csv](app-reports.csv) | The 22 app reports that could change this plan, each with a decision and a reason |
| `index.html`, `style.css`, `app.js`, `icon.svg`, `preview.png` | The page, its demo and the pictures for shared links |
| `tests` | Checks that the page, the test results and the reports agree |

## Run it

The page has no build step and nothing to install. It loads two fonts from Google Fonts, and works without them. Open `index.html`, or serve the folder:

```bash
python3 -m http.server 8000
```

The tests need Node.js 20 or later:

```bash
node --test
```

## Limits

One Android phone, one AI account and 20 runs. I have not interviewed TensorPass users yet, and I have not seen the app's code.

## How it was made

AI agents (Claude, by Anthropic) searched the reports, ran the phone test through my computer, and helped write the page and its code.

Independent work, not made by TensorPass.
