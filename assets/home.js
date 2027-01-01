const gallery = document.querySelector("#screens");
const slides = [...gallery.querySelectorAll("figure")];
const controls = gallery.querySelector(".controls");
const counter = controls.querySelector("output");
let current = 0;
function showSlide(offset) {
  const restoreFocus = slides[current].contains(document.activeElement);
  slides[current].hidden = true;
  current = (current + offset + slides.length) % slides.length;
  slides[current].hidden = false;
  if (restoreFocus)
    slides[current].querySelector("a").focus({ preventScroll: true });
  counter.textContent = current + 1 + " / " + slides.length;
}
controls.hidden = false;
controls.firstElementChild.onclick = () => showSlide(-1);
controls.lastElementChild.onclick = () => showSlide(1);
gallery.querySelector(".viewer").setAttribute("aria-live", "polite");
gallery.onkeydown = (event) => {
  if (event.key === "ArrowLeft") showSlide(-1);
  if (event.key === "ArrowRight") showSlide(1);
};
let start;
gallery.addEventListener(
  "touchstart",
  (event) => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  },
  { passive: true },
);
gallery.addEventListener(
  "touchend",
  (event) => {
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    const dy = end.clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > 2 * Math.abs(dy))
      showSlide(dx < 0 ? 1 : -1);
  },
  { passive: true },
);

function revealSection() {
  const target = document.getElementById(location.hash.slice(1));
  const group = target?.closest("details");
  if (!group) return;
  group.open = true;
  group.scrollIntoView();
}
window.addEventListener("hashchange", revealSection);
revealSection();

// Keep the current slide and scroll position when closing the full-size image.
const viewer = document.createElement("dialog");
viewer.className = "zoom-view";
viewer.setAttribute("aria-label", "Demo Shop screenshot");
viewer.innerHTML =
  '<form method="dialog"><strong></strong><button>Close ×</button></form><div><img alt=""></div>';
document.body.append(viewer);
const full = viewer.querySelector("img");
gallery.querySelectorAll("figure > a").forEach((link) => {
  link.onclick = (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    full.src = link.href;
    full.alt = link.querySelector("img").alt;
    viewer.querySelector("strong").textContent = full.alt;
    viewer.showModal();
    full.parentElement.scrollTo(0, 0);
  };
});
viewer.onclick = (event) => {
  if (event.target === viewer) viewer.close();
};
