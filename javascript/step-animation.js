// Smooth open/close animation for the step boxes (<details class="guide-step">).
// Native <details> toggles instantly, so we animate the box's height ourselves.
const DURATION = 350; // milliseconds – make bigger for slower, smaller for faster
const EASING = "ease-in-out";

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

document.querySelectorAll("details.guide-step").forEach((details) => {
  const summary = details.querySelector("summary");
  if (!summary) return;

  let animation = null;

  function run(from, to, willBeOpen) {
    animation = details.animate(
      { height: [`${from}px`, `${to}px`] },
      { duration: DURATION, easing: EASING }
    );
    animation.onfinish = () => {
      details.open = willBeOpen;
      details.classList.remove("is-closing");
      animation = null;
    };
  }

  function expand() {
    const from = details.offsetHeight;      // current height (works mid-animation too)
    animation?.cancel();
    details.classList.remove("is-closing");
    details.open = true;
    const to = details.offsetHeight;        // full height with the content showing
    run(from, to, true);
  }

  function collapse() {
    const from = details.offsetHeight;
    animation?.cancel();
    details.classList.add("is-closing");    // lets the arrow turn back right away
    run(from, summary.offsetHeight, false);
  }

  summary.addEventListener("click", (event) => {
    event.preventDefault();                 // stop the instant native toggle

    const isOpening = !details.open || details.classList.contains("is-closing");

    if (reduceMotion.matches) {             // respect "reduce motion" accessibility setting
      details.open = isOpening;
      return;
    }
    isOpening ? expand() : collapse();
  });
});
