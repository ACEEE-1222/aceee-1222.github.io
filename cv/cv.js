(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const sheet = $("sheet"),
    canvas = $("canvas"),
    header = document.querySelector("header");
  const thumbs = Array.from(document.querySelectorAll("[data-page]"));
  let page = 0,
    ratio = 1;
  function navigate(position) {
    page = Math.max(0, Math.min(thumbs.length - 1, position));
    sheet.src = thumbs[page].querySelector("img").src;
    $("counter").value = page + 1 + " / " + thumbs.length;
    $("prev").disabled = page === 0;
    $("next").disabled = page === thumbs.length - 1;
    for (const [i, btn] of thumbs.entries()) {
      if (i === page) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    }
    sheet.alt = "Zhiyi Hong · CV · " + $("counter").value;
    canvas.scrollLeft = 0;
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  function scale(value) {
    const old = sheet.getBoundingClientRect();
    const y = Math.max(0, (header.offsetHeight - old.top) / old.height);
    const x = old.width <= canvas.clientWidth ? 0.5 : (canvas.scrollLeft + canvas.clientWidth / 2) / old.width;
    ratio = Math.max(0.6, Math.min(3, Math.round(value * 10) / 10));
    const available = canvas.clientWidth - 2 * parseFloat(getComputedStyle(canvas).paddingLeft);
    sheet.style.width = Math.round(Math.min(available, 875) * ratio) + "px";
    sheet.classList.toggle("big", ratio > 1);
    $("scale").textContent = Math.round(ratio * 100) + "%";
    $("minus").disabled = ratio <= 0.6;
    $("plus").disabled = ratio >= 3;
    canvas.scrollLeft = Math.max(0, sheet.offsetWidth * x - canvas.clientWidth / 2);
    if (y > 0) window.scrollBy({ top: sheet.getBoundingClientRect().top + sheet.offsetHeight * y - header.offsetHeight, behavior: "instant" });
  }
  function translate() {
    const cn = document.documentElement.lang === "zh-CN";
    const labels = {
      prev: ["Previous page", "上一页"],
      next: ["Next page", "下一页"],
      minus: ["Zoom out", "缩小"],
      plus: ["Zoom in", "放大"],
      fit: ["Fit width", "适合宽度"],
      scale: ["Reset zoom", "重置缩放"],
    };
    for (const [key, names] of Object.entries(labels)) {
      $(key).title = names[Number(cn)];
      $(key).setAttribute("aria-label", $(key).title);
    }
    thumbs.forEach((button, n) => button.setAttribute("aria-label", cn ? "第 " + (n + 1) + " 页" : "Page " + (n + 1)));
    document.title = cn ? "简历 · 洪知易" : "CV · Zhiyi Hong";
  }
  $("prev").onclick = () => navigate(page - 1);
  $("next").onclick = () => navigate(page + 1);
  $("minus").onclick = () => scale(ratio - 0.2);
  $("plus").onclick = () => scale(ratio + 0.2);
  $("fit").onclick = $("scale").onclick = () => scale(1);
  sheet.onclick = () => scale(ratio > 1 ? 1 : 1.8);
  thumbs.forEach((button, n) => (button.onclick = () => navigate(n)));
  document.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      const n = page + (event.key === "ArrowLeft" ? -1 : 1);
      if (n >= 0 && n < thumbs.length) navigate(n);
    }
  });
  document.addEventListener("languagechange", translate);
  window.addEventListener("resize", () => scale(ratio));
  translate();
  scale(1);
})();
