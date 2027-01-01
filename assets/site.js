const preference = "vitepress-theme-appearance";
function theme(mode) {
  document.documentElement.dataset.mode = mode;
  try {
    localStorage.setItem(preference, mode);
  } catch {}
}
try {
  if (localStorage.getItem(preference) === "light") theme("light");
} catch {}
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector("#theme");
  toggle.onclick = () =>
    theme(document.documentElement.dataset.mode === "light" ? "dark" : "light");
  const menu = document.querySelector("#menu"),
    nav = document.querySelector("#links");
  function open(value) {
    menu.setAttribute("aria-expanded", String(value));
    nav.classList.toggle("open", value);
  }
  menu.onclick = () => open(!nav.classList.contains("open"));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) {
      open(false);
      menu.focus();
    }
  });
  document.addEventListener("click", (e) => {
    if (!menu.contains(e.target)) open(false);
  });
  const tabs = [...document.querySelectorAll("[data-step]")];
  if (!tabs.length) return;
  function select() {
    const key = location.hash.slice(1);
    const active = tabs.find((t) => t.dataset.step === key) || tabs[0];
    for (const t of tabs) {
      const show = t === active;
      t.setAttribute("aria-current", String(show));
      document.querySelector("#panel-" + t.dataset.step).hidden = !show;
    }
    document
      .querySelectorAll(".node")
      .forEach((n) => n.classList.toggle("active", n.hash === active.hash));
  }
  select();
  window.addEventListener("hashchange", select);
  document.querySelectorAll(".node").forEach(
    (n) =>
      (n.onclick = () => {
        const section = document.querySelector("#today");
        section.focus({ preventScroll: true });
        section.scrollIntoView({ block: "start" });
      }),
  );
  const price = document.querySelector("#subtotal");
  price.oninput = () => {
    const amount = Number(price.value);
    document.querySelector("#amount").textContent = amount.toFixed(2);
    document.querySelector("#actual").textContent = (amount - 10).toFixed(2);
    document.querySelector("#expected").textContent = (amount * 0.9).toFixed(2);
    document.querySelector("#verdict").textContent =
      amount === 100
        ? "Same result. This case hides the bug."
        : "Different totals. This case catches the bug.";
  };
  price.oninput();
});
