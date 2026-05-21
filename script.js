const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.16 }
);

revealElements.forEach(el => observer.observe(el));

const buttons = document.querySelectorAll(".mode");
const smartWindow = document.getElementById("smartWindow");
const modeTitle = document.getElementById("modeTitle");
const modeText = document.getElementById("modeText");

const modes = {
  trasparente: {
    title: "Transparent Mode",
    text: "Vista esterna pulita e vetro intelligente.",
    className: ""
  },
  privacy: {
    title: "Privacy Mode",
    text: "Il vetro diventa opaco per aumentare privacy e comfort.",
    className: "privacy"
  },
  display: {
    title: "Display Mode",
    text: "La finestra diventa uno schermo touch per TV, info e domotica.",
    className: "display"
  }
};

buttons.forEach(button => {
  button.addEventListener("click", () => {
    buttons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    const selected = modes[button.dataset.mode];

    smartWindow.classList.remove("privacy", "display");
    if (selected.className) smartWindow.classList.add(selected.className);

    modeTitle.textContent = selected.title;
    modeText.textContent = selected.text;
  });
});
