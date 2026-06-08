// Language toggle. Saves preference and navigates to the sibling page.
// Auto-redirects from the homepage only — deep links stay in the language
// they were shared in.

(function () {
  const path = window.location.pathname;
  const isHome =
    path === "/" ||
    path === "/index.html" ||
    path === "/en/" ||
    path === "/en/index.html";
  const currentLang = document.documentElement.lang || "pt";

  if (isHome) {
    let saved = null;
    try {
      saved = localStorage.getItem("lang");
    } catch (e) {}
    if (saved && saved !== currentLang) {
      if (saved === "en" && currentLang === "pt") {
        window.location.replace("/en/");
        return;
      }
      if (saved === "pt" && currentLang === "en") {
        window.location.replace("/");
        return;
      }
    }
  }

  const toggle = document.querySelector(".lang-toggle");
  if (!toggle) return;
  toggle.addEventListener("click", () => {
    const target = toggle.dataset.mirror;
    if (!target) return;
    const targetLang = toggle.dataset.lang;
    try {
      localStorage.setItem("lang", targetLang);
    } catch (e) {}
    window.location.href = target;
  });
})();
