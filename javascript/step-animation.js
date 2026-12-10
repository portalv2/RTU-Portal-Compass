const DURATION = 350;       
const EASING = "ease-in-out";
const IMAGE_WAIT_MAX = 1500; 

const style = document.createElement("style");
style.textContent = `
  .guide-step { overflow: hidden; }
  .guide-step .step-arrow { transition: transform ${DURATION}ms ${EASING}; }
  .guide-step.is-closing .step-arrow { transform: rotate(0deg); }
`;
document.head.appendChild(style);

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
document.querySelectorAll("details.guide-step img").forEach((img) => {
  img.loading = "eager";
  const preload = new Image();
  preload.src = img.currentSrc || img.src;
});

function imagesReady(root) {
  const pending = [...root.querySelectorAll("img")].filter((img) => !img.complete);
  if (!pending.length) return Promise.resolve();
  const loaded = Promise.all(
    pending.map(
      (img) =>
        new Promise((done) => {
          img.addEventListener("load", done, { once: true });
          img.addEventListener("error", done, { once: true });
        })
    )
  );
  return Promise.race([loaded, new Promise((done) => setTimeout(done, IMAGE_WAIT_MAX))]);
}

document.querySelectorAll("details.guide-step").forEach((details) => {
  const summary = details.querySelector("summary");
  const content = details.querySelector(".step-content");
  if (!summary) return;

  let animations = [];
  let token = 0;          
  let watching = false;   
  let lastHeight = 0;     

  const allLoaded = () => [...details.querySelectorAll("img")].every((img) => img.complete);

  function catchUp() {
    if (!watching || !details.open || animations.length) return;
    const now = details.offsetHeight;
    if (now > lastHeight + 4) {
      const from = lastHeight;
      lastHeight = now;
      run(from, now, true, false);
    }
    if (allLoaded()) watching = false;
  }
 
  new ResizeObserver(catchUp).observe(details);

  function cancelAnimations() {
    animations.forEach((a) => a.cancel());
    animations = [];
  }

  function run(from, to, willBeOpen, fade = true) {
    const options = { duration: DURATION, easing: EASING };
    const heightAnim = details.animate({ height: [`${from}px`, `${to}px`] }, options);
    animations = [heightAnim];
    if (content && fade) {
      // fade the content (picture + text) in/out together with the sliding box
      animations.push(content.animate({ opacity: willBeOpen ? [0, 1] : [1, 0] }, options));
    }
    heightAnim.onfinish = () => {
      details.open = willBeOpen;
      details.classList.remove("is-closing");
      animations = [];
      catchUp();
    };
  }

  async function expand() {
    const id = ++token;
    const from = details.offsetHeight;      
    cancelAnimations();
    details.classList.remove("is-closing");
    details.style.height = `${from}px`;     
    details.open = true;

    await imagesReady(details);
    if (id !== token) return;               

    details.style.height = "";
    const to = details.offsetHeight;        
    lastHeight = to;
    watching = !allLoaded();
    run(from, to, true);
  }

  function collapse() {
    token++;
    watching = false;
    const from = details.offsetHeight;
    cancelAnimations();
    details.style.height = "";
    details.classList.add("is-closing");    
    run(from, summary.offsetHeight, false);
  }

  summary.addEventListener("click", (event) => {
    event.preventDefault();                 
    const isOpening = !details.open || details.classList.contains("is-closing");

    if (reduceMotion.matches) {            
      token++;
      watching = false;
      details.style.height = "";
      details.open = isOpening;
      return;
    }
    isOpening ? expand() : collapse();
  });
});
