// A drawn phone that writes an answer while the reader switches the internet off and on.
{
  const ANSWER =
    "Start with three short runs this week, on Monday, Wednesday and Saturday. " +
    "Run slowly enough to talk, for one minute, then walk for two. Do that eight times. " +
    "Rest on the days between, because that is when your legs get stronger. " +
    "Next week, run for two minutes at a time. " +
    "If something hurts, stop and give it two days.";
  const WORDS = ANSWER.split(" ");
  const WORDS_AT_START = 6;
  const MILLISECONDS_PER_WORD = 220;

  const answer = document.getElementById("answer");
  const message = document.getElementById("message");
  const messageTitle = document.getElementById("message-title");
  const messageText = document.getElementById("message-text");
  const internet = document.getElementById("internet");
  const startButton = document.getElementById("start");
  const versions = document.querySelectorAll("input[name=version]");

  // The app today ends the answer when the connection drops. The wording is the app's own.
  const STOPPED = {
    title: "Answer stopped",
    text: "The answer stopped before the end. Ask again to get the whole answer.",
  };
  const WAITING = {
    title: "Waiting for the internet",
    text: "Your answer so far is safe. It goes on when you are connected.",
  };
  // The app goes on by itself once. After that, the person decides.
  const PAUSED = {
    title: "Answer stopped again",
    text: "Your answer so far is safe. The app would show a Continue button here.",
  };
  const RESUMED = { title: "Connected again", text: "Your answer went on from where it stopped." };

  let started = false;
  let written;
  let stopped;
  let resumed;

  const isProposed = () => document.querySelector("input[name=version]:checked").value === "next";

  const currentMessage = () => {
    if (!started) return null;
    if (stopped) return isProposed() ? PAUSED : STOPPED;
    if (written === WORDS.length) return resumed ? RESUMED : null;
    return internet.checked ? null : WAITING;
  };

  const render = () => {
    answer.textContent = WORDS.slice(0, written).join(" ");
    const current = currentMessage();
    message.hidden = current === null;
    if (current && messageTitle.textContent !== current.title) {
      messageTitle.textContent = current.title;
      messageText.textContent = current.text;
    }
  };

  const reset = () => {
    written = WORDS_AT_START;
    stopped = false;
    resumed = false;
    messageTitle.textContent = "";
    internet.checked = true;
    render();
  };

  const writeNextWord = () => {
    if (!started || stopped || !internet.checked || written === WORDS.length) return;
    written += 1;
    render();
  };

  internet.addEventListener("change", () => {
    const isWriting = started && written < WORDS.length && !stopped;
    if (isWriting && !internet.checked && (!isProposed() || resumed)) stopped = true;
    if (isWriting && internet.checked) resumed = true;
    render();
  });
  startButton.addEventListener("click", () => {
    started = true;
    startButton.textContent = "Start over";
    internet.disabled = false;
    reset();
  });
  for (const version of versions) version.addEventListener("change", reset);

  reset();
  setInterval(writeNextWord, MILLISECONDS_PER_WORD);
}
