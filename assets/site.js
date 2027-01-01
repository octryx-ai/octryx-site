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
  const chapters = document.querySelector("#chapters");
  if (chapters) {
    const control = document.querySelector("#contents");
    const setOpen = (value) => {
      control.setAttribute("aria-expanded", String(value));
      chapters.classList.toggle("open", value);
    };
    control.onclick = () => setOpen(!chapters.classList.contains("open"));
    chapters.onclick = () => setOpen(false);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && chapters.classList.contains("open")) {
        setOpen(false);
        control.focus();
      }
    });
    const links = [...chapters.querySelectorAll("a")]
      .map((a) => [a, document.querySelector(a.hash)])
      .filter(([, target]) => target);
    function mark() {
      let current = links[0][0];
      for (const [link, target] of links)
        if (target.getBoundingClientRect().top <= 125) current = link;
      if (
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 2
      )
        current = links.at(-1)[0];
      for (const [link] of links)
        link === current
          ? link.setAttribute("aria-current", "location")
          : link.removeAttribute("aria-current");
    }
    mark();
    window.addEventListener("scroll", mark, { passive: true });
  }
  const preview = document.querySelector("#preview");
  if (preview) {
    const image = preview.querySelector("img");
    const sync = () => {
      preview.href = image.currentSrc || image.src;
    };
    image.addEventListener("load", sync);
    sync();
  }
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
  }
  select();
  window.addEventListener("hashchange", select);
  if (tabs.some((t) => t.hash === location.hash))
    document.querySelector("#example").scrollIntoView();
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
