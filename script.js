(() => {
  const $ = (s) => document.querySelector(s), modal = $("#ageModal"), yes = $("#yesBtn"), no = $("#noBtn");
  if (!modal.hidden) { document.body.style.overflow = "hidden"; yes.focus(); }
  yes.addEventListener("click", () => {
    try { localStorage.setItem("adulto", "si"); } catch (_) {}
    modal.hidden = true;
    document.body.style.overflow = "";
  });
  no.addEventListener("click", () => { location.href = "https://www.google.es"; });
  modal.addEventListener("keydown", (e) => {
    if (e.key !== "Tab") return;
    e.preventDefault();
    (document.activeElement === yes ? no : yes).focus();
  });

  const burger = $("#hamburger"), nav = $("#nav");
  const menu = (open) => { nav.classList.toggle("active", open); burger.classList.toggle("active", open); burger.setAttribute("aria-expanded", open); };
  burger.addEventListener("click", () => menu(!nav.classList.contains("active")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) menu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") menu(false); });

  const bar = $(".filter-buttons");
  if (bar) {
    bar.hidden = false;
    const btns = [...bar.querySelectorAll("[data-f]")], clear = $(".clear"), items = [...document.querySelectorAll("#list > article")];
    const run = () => {
      const on = btns.filter((b) => b.getAttribute("aria-pressed") === "true").map((b) => b.dataset.f);
      let n = 0;
      items.forEach((a) => { const has = a.dataset.f.split(" "); a.hidden = !on.every((f) => has.includes(f)); if (!a.hidden) n++; });
      $("#count").textContent = n + (n === 1 ? " modelo" : " modelos");
      $("#none").hidden = n > 0;
      clear.hidden = !on.length;
    };
    bar.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b === clear) btns.forEach((x) => x.setAttribute("aria-pressed", "false"));
      else b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true");
      run();
    });
    run();
  }
})();
