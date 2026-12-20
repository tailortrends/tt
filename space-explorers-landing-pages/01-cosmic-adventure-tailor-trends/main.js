(() => {
  const root = document.getElementById("landing-page");
  if (!root) return;
  const configured = String(window.BOOK_CONFIG?.amazonUrl || "").trim();
  let target = null;
  if (configured) {
    try {
      const candidate = new URL(configured);
      if (candidate.protocol === "https:" && /^(www\.)?amazon\.com$/.test(candidate.hostname)) target = candidate.href;
    } catch { /* Invalid URLs remain in preview mode. */ }
  }
  root.querySelectorAll("[data-jump]").forEach((button) => {
    button.addEventListener("click", () => {
      const destination = document.getElementById(button.dataset.jump);
      destination?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    });
  });
  root.querySelectorAll("[data-buy]").forEach((button) => {
    button.addEventListener("click", () => {
      if (target) {
        window.location.assign(target);
        return;
      }
      const site = button.closest(".sx-site");
      const region = button.closest(".sx-foot") || site.querySelector(".sx-a-copy,.sx-story-hero");
      const note = region.querySelector(".sx-note");
      note.textContent = "Preview only — add your Amazon product URL in config.js.";
    });
  });
})();
