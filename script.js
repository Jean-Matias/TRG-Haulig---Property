const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.querySelectorAll("[data-work-card]").forEach((card) => {
  const before = card.querySelector("[data-before]");
  const after = card.querySelector("[data-after]");
  const buttons = card.querySelectorAll("[data-show]");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const showAfter = button.dataset.show === "after";
      before.classList.toggle("is-active", !showAfter);
      after.classList.toggle("is-active", showAfter);
      buttons.forEach((item) => item.classList.toggle("is-active", item === button));
    });
  });
});

const revealItems = document.querySelectorAll(".reveal");

if (!prefersReducedMotion && "IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const floatingStack = document.querySelector("[data-float]");

if (!prefersReducedMotion && floatingStack) {
  window.addEventListener(
    "scroll",
    () => {
      const offset = window.scrollY * 0.035;
      floatingStack.style.transform = `translate3d(0, ${offset}px, 0)`;
    },
    { passive: true }
  );

  window.addEventListener("pointermove", (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * 12;
    const y = (event.clientY / window.innerHeight - 0.5) * 12;
    floatingStack.style.setProperty("--tilt-x", `${x}px`);
    floatingStack.style.setProperty("--tilt-y", `${y}px`);
  });
}

const header = document.querySelector("[data-header]");

if (header) {
  window.addEventListener(
    "scroll",
    () => {
      header.classList.toggle("is-scrolled", window.scrollY > 20);
    },
    { passive: true }
  );
}
