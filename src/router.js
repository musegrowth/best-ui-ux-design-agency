// Preview only: every page lives in one file as a hidden section, and the
// URL hash picks which one is shown. ROUTES maps a hash to a page key.
{
  const pages = [...document.querySelectorAll("[data-page]")];
  const byKey = Object.fromEntries(pages.map((p) => [p.dataset.page, p]));
  let current = null;

  const show = (page) => {
    if (current === page) return false;
    for (const p of pages) p.hidden = p !== page;
    current = page;
    document.title = page.dataset.title;
    for (const a of document.querySelectorAll(".main-nav [aria-current]")) a.removeAttribute("aria-current");
    const nav = page.dataset.nav;
    for (const a of document.querySelectorAll(".main-nav [data-nav]")) {
      if (a.dataset.nav === nav) a.setAttribute("aria-current", "page");
    }
    return true;
  };

  const route = () => {
    const h = decodeURIComponent(location.hash.slice(1));
    const key = ROUTES[h];
    if (key && byKey[key]) {
      show(byKey[key]);
      window.scrollTo(0, 0);
      return;
    }
    // A link to a spot inside a page, such as #entry-clay.
    if (h) {
      const sel = `#${CSS.escape(h)}`;
      const el = current?.querySelector(sel) || document.querySelector(`[data-page] ${sel}`);
      if (el) {
        show(el.closest("[data-page]"));
        el.scrollIntoView({ block: "start" });
        return;
      }
    }
    show(byKey.home);
    window.scrollTo(0, 0);
  };

  addEventListener("hashchange", route);
  route();
}
