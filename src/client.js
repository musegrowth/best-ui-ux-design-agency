// Small page script, inlined into every page by the build.
{
  // Close the Disciplines menu when clicking elsewhere or choosing a link.
  document.addEventListener("click", (e) => {
    for (const d of document.querySelectorAll(".has-menu details[open]")) {
      if (!d.contains(e.target) || e.target.closest("a")) d.open = false;
    }
  });

  // Agencies page: search and discipline filter.
  const q = document.getElementById("q");
  const rows = [...document.querySelectorAll("#rows .row")];
  const buttons = [...document.querySelectorAll(".filters button")];
  const count = document.getElementById("count");
  const empty = document.getElementById("empty");
  let filter = "";
  const apply = () => {
    const term = (q?.value || "").trim().toLowerCase();
    let shown = 0;
    for (const r of rows) {
      const ok = (!filter || r.dataset.d.split(" ").includes(filter)) && (!term || r.dataset.n.includes(term));
      r.hidden = !ok;
      if (ok) shown++;
    }
    if (count) count.textContent = `${shown} ${shown === 1 ? "agency" : "agencies"}`;
    if (empty) empty.hidden = shown > 0;
  };
  q?.addEventListener("input", apply);
  for (const b of buttons) {
    b.addEventListener("click", () => {
      filter = b.dataset.f;
      for (const x of buttons) x.setAttribute("aria-pressed", String(x === b));
      apply();
    });
  }
  if (q?.value) apply();
}
