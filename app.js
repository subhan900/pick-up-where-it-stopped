// Two drawn phones write the same answer while the reader switches the internet off and on.
{
  const MILLISECONDS_PER_WORD = 280;
  const WORDS_AT_START = 6;
  const WORDS_KEPT_FOR_LATER = 9;

  const button = document.getElementById("step");
  const hint = document.getElementById("hint");
  const appNow = document.getElementById("app-now");
  const proposal = document.getElementById("proposal");
  const words = proposal.querySelector(".answer").textContent.split(" ");

  // One button leads through the demo, so each state has one next state.
  const STATES = {
    writing: { next: "offline", button: "Switch the internet off", hint: "Both versions are writing." },
    offline: { next: "back", button: "Switch the internet on", hint: "The internet is off." },
    back: { next: "writing", button: "Start over", hint: "It is back. Only my proposal goes on." },
    finished: { next: "writing", button: "Start over", hint: "Only my proposal finished the answer." },
  };

  let state = "finished";
  let written = { appNow: 0, proposal: 0 };

  const renderPhone = (phone, count) => {
    phone.querySelector(".answer").textContent = words.slice(0, count).join(" ");
    for (const message of phone.querySelectorAll(".message")) {
      message.hidden = !message.dataset.states.split(" ").includes(state);
    }
  };

  const render = () => {
    renderPhone(appNow, written.appNow);
    renderPhone(proposal, written.proposal);
    if (hint.textContent !== STATES[state].hint) hint.textContent = STATES[state].hint;
    button.textContent = STATES[state].button;
  };

  const writeNextWord = () => {
    // The answer waits near its end, so that there is always something left to lose.
    const canWrite = state === "back" || (state === "writing" && written.proposal < words.length - WORDS_KEPT_FOR_LATER);
    if (!canWrite) return;
    if (state === "writing") written.appNow += 1;
    written.proposal += 1;
    if (written.proposal === words.length) state = "finished";
    render();
  };

  button.addEventListener("click", (event) => {
    // The second half of a double click would skip a state.
    if (event.detail > 1) return;
    state = STATES[state].next;
    if (state === "writing") written = { appNow: WORDS_AT_START, proposal: WORDS_AT_START };
    render();
  });

  setInterval(writeNextWord, MILLISECONDS_PER_WORD);
}
