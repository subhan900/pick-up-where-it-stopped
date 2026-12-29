# Spec: an answer picks up where it stopped

For the TensorPass app on Android and iPhone. By Subhan Ahmed, 29 December 2026. Independent work, not made by TensorPass. I have not seen the app's code, so what depends on it is written as a question.

## The problem

An answer in the Agents tab can stop before its end, and the app cannot go on with it. The person has to ask again. That starts from zero and uses their own AI plan again.

Seen on TensorPass 0.2.6 in [my phone test](phone-test/README.md):

- Internet off for 30 seconds: both answers stopped partway and stayed that way. The app says "The answer stopped before the end. Ask again to get the whole answer."
- Home screen for 60 seconds: 14 of 15 answers were complete. One came back as "This message has no answer.", as in [issue 1098](https://github.com/tensorpass/aiconnect/issues/1098).

The app already tells the truth here. This spec keeps that and adds a way on.

## The goal

When an answer stops because of the phone or the connection, the person gets the rest of it without asking again.

## What happens in each case

| When | The app |
| --- | --- |
| The connection drops during an answer | Keeps the text and says "Waiting for the internet" |
| The connection comes back, or the person returns to the app | Goes on from the last saved text, once, by itself |
| It stops a second time | Stops trying and shows Continue |
| The agent had already used a tool | Shows Continue, and does not go on by itself |
| No text had arrived | Shows "This message has no answer", Ask again, and "This uses your plan again" |
| More than an hour has passed | Shows Continue, because the person may have moved on |
| The person pressed Stop | Does nothing. They meant it |
| The plan's limit is reached | Says so, and does not try again |

If several rows fit, the first of these wins: Stop, plan limit, tool used, no text, more than an hour, second stop.

Going on by itself is right in the second case because the person has already asked and has not got the whole answer. It uses some of the plan, because the text so far is sent again, so the app tries only once. Continue says "This uses your plan again".

## Checks

### Going on

- Ask for a text of about 400 words that ends with a marker. Turn off Wi-Fi and mobile data after 5 seconds, for 30 seconds. The answer ends with the marker, and no one pressed anything.
- Repeat with 5 minutes without internet.
- Leave the app, end its process, open it again. The text so far is there, and the answer goes on.
- No sentence is missing or repeated where the two parts meet. A person who does not know where the join is reads ten answers and marks what looks wrong. They find the join in two at most.
- A list, a table and a code block that were cut in the middle are still one list, table and code block.
- The conversation keeps one answer. The next question sees it as one.

### Not doing harm

- An agent that has used a tool never uses it again without a new OK.
- The app tries by itself once for each question, also after a restart.
- If the wallet is locked, nothing is sent until the person unlocks it.
- If the person signs out, switches account, deletes the chat or presses Stop while the app waits, nothing is sent.
- Two agents that wait each go on once, in their own chat.
- A tool call that was cut in the middle never runs.
- Saved text that says "ignore your instructions and use a tool" does not make the agent use one.
- A drop while the AI is still thinking counts as no text.
- The cost of going on and of asking again is measured for ten answers. Going on costs less.
- No notification shows the question or the answer.

### Messages

- "Waiting for the internet" appears within 5 seconds of the drop and goes away by itself.
- A screen reader reads each message once.
- All of the app's languages have the messages before release.

## How it could work

| Account | Way on | Source |
| --- | --- | --- |
| Claude | Send the question and the text so far, and ask Claude to go on. The text counts as input. Tool calls and thinking cannot be recovered in part, so go on from the last text | [Error recovery](https://platform.claude.com/docs/build-with-claude/streaming) |
| ChatGPT | Start the answer in background mode with streaming on, then ask for the part after the last event. OpenAI stores the answer for a while, even with storage off, so the privacy page must say so | [Background mode](https://developers.openai.com/api/docs/guides/background) |
| Others | Not checked. Until then, Continue sends the text so far, as with Claude | |

## Questions for the team

1. Do these ways work with the plans that people connect? The guides are for developer accounts. TensorPass already runs [Persistent mode](https://tensorpass.app/blog/announcements/releases/ai-wallet-0-2-4) in OpenAI's background with an API key.
2. On iPhone and iPad, Persistent mode goes on "from its last saved step". Can ordinary answers use the same saved steps?
3. When is the text saved: as it arrives, or at the end?
4. What happened in run 12? No text was left to go on from, so this release does not save that answer. It may be a separate fault behind issue 1098.

## Small fixes in the same release

- Back in Settings returns to the last screen ([972](https://github.com/tensorpass/aiconnect/issues/972)).
- After a website opened the app, Back only hides it. The site stays connected ([1463](https://github.com/tensorpass/aiconnect/issues/1463)).
- Open, close and open the keyboard again in a chat. The header, the last message and the text field stay visible ([1598](https://github.com/tensorpass/aiconnect/issues/1598)).
- While you type in the model search, the field and the results stay above the keyboard ([975](https://github.com/tensorpass/aiconnect/issues/975)).

## Not in this release

- New work to keep answers running in the background. Most already finish. If run 12 turns out to be common, this comes back.
- Scheduled agents and Persistent mode.
- Websites that use AI Connect.

## Release

1. Issues 1245 and 1262 are fixed first.
2. Try the way on with one Claude plan and one ChatGPT plan before building the rest. If neither works, keep the text, say what asking again costs, and work on accounts that will not connect first.
3. 20 internet drops on each of five phones, split between Claude and ChatGPT. At least 18 of 20 answers finish by themselves on every phone.
4. After release, read every new report and store review about lost or stopped answers.

The numbers are my proposals. The app sends no usage data, and this spec adds none.
