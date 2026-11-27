const tabs = [...document.querySelectorAll('[role="tab"]')];

function selectProposal(tab, moveFocus = false) {
  tabs.forEach((item) => {
    const selected = item === tab;
    item.setAttribute("aria-selected", String(selected));
    item.tabIndex = selected ? 0 : -1;
    document.getElementById(item.getAttribute("aria-controls")).hidden = !selected;
  });
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  if (moveFocus) tab.focus();
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectProposal(tab));
  tab.addEventListener("keydown", (event) => {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    if (event.key === "Home") {
      selectProposal(tabs[0], true);
      return;
    }
    if (event.key === "End") {
      selectProposal(tabs[tabs.length - 1], true);
      return;
    }
    const direction = event.key === "ArrowRight" ? 1 : -1;
    selectProposal(tabs[(index + direction + tabs.length) % tabs.length], true);
  });
});

document.querySelectorAll(".career-toggle, .career-toggle-icon").forEach((button) => {
  button.addEventListener("click", () => {
    const expanded = button.getAttribute("aria-expanded") === "true";
    const details = document.getElementById(button.getAttribute("aria-controls"));
    document.querySelectorAll(`[aria-controls="${button.getAttribute("aria-controls")}"]`).forEach((control) => {
      control.setAttribute("aria-expanded", String(!expanded));
      if (control.classList.contains("career-toggle-icon")) {
        control.setAttribute("aria-label", expanded ? "Mostrar trayectoria completa" : "Ocultar trayectoria completa");
      }
    });
    details.hidden = expanded;
    const label = document.querySelector(`.career-toggle[aria-controls="${button.getAttribute("aria-controls")}"]`);
    if (label) label.textContent = expanded ? "Ver toda mi trayectoria" : "Ocultar trayectoria";
  });
});
