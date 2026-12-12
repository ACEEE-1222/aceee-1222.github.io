// Apply saved preferences before the first paint.
(() => {
  const html = document.documentElement;
  function initial(key, fallback) {
    try {
      return localStorage.getItem("zhiyi-" + key) || fallback;
    } catch {
      return fallback;
    }
  }
  html.lang = initial("lang", "en") === "zh" ? "zh-CN" : "en";
  html.dataset.theme = initial("theme", "light") === "dark" ? "dark" : "light";
  html.dataset.sunny = initial("sunny", "on") === "off" ? "off" : "on";
})();
