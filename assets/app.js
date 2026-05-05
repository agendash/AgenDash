const waveforms = document.querySelectorAll("[data-waveform]");

function renderWaveform(target) {
  const count = Number(target.dataset.count || 34);
  target.innerHTML = "";
  for (let i = 0; i < count; i += 1) {
    const bar = document.createElement("i");
    const value = 18 + Math.round(Math.abs(Math.sin(i * 0.72)) * 42) + (i % 5) * 4;
    bar.style.height = `${Math.min(value, 68)}px`;
    target.appendChild(bar);
  }
}

waveforms.forEach(renderWaveform);

const navMenus = document.querySelectorAll(".nav-menu");

navMenus.forEach((menu) => {
  menu.addEventListener("toggle", () => {
    if (!menu.open) return;
    navMenus.forEach((other) => {
      if (other !== menu) other.open = false;
    });
  });
});

document.addEventListener("click", (event) => {
  if (event.target instanceof Element && event.target.closest(".nav-menu")) return;
  navMenus.forEach((menu) => {
    menu.open = false;
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  navMenus.forEach((menu) => {
    menu.open = false;
  });
});
