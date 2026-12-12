(() => {
  "use strict";
  const root = document.documentElement;
  const $ = (s, parent = document) => parent.querySelector(s);
  const $$ = (s, parent = document) => Array.from(parent.querySelectorAll(s));
  const cn = () => root.lang === "zh-CN";
  const isCV = document.body.classList.contains("cv-page");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const dictionary = $$("[data-zh]").map((node) => [node, node.textContent]);
  const icons = {
    "arrow-up-right": [
      ["path", { d: "M7 7h10v10" }],
      ["path", { d: "M7 17 17 7" }],
    ],
    "arrow-up": [
      ["path", { d: "m5 12 7-7 7 7" }],
      ["path", { d: "M12 19V5" }],
    ],
    mail: [
      ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" }],
      ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2" }],
    ],
    "file-text": [
      ["path", { d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" }],
      ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }],
      ["path", { d: "M10 9H8" }],
      ["path", { d: "M16 13H8" }],
      ["path", { d: "M16 17H8" }],
    ],
    presentation: [
      ["path", { d: "M2 3h20" }],
      ["path", { d: "M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3" }],
      ["path", { d: "m7 21 5-5 5 5" }],
    ],
    "external-link": [
      ["path", { d: "M15 3h6v6" }],
      ["path", { d: "M10 14 21 3" }],
      ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" }],
    ],
    link: [
      ["path", { d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" }],
      ["path", { d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" }],
    ],
    "repeat-2": [
      ["path", { d: "m2 9 3-3 3 3" }],
      ["path", { d: "M13 18H7a2 2 0 0 1-2-2V6" }],
      ["path", { d: "m22 15-3 3-3-3" }],
      ["path", { d: "M11 6h6a2 2 0 0 1 2 2v10" }],
    ],
    moon: [["path", { d: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" }]],
    sun: [
      ["circle", { cx: "12", cy: "12", r: "4" }],
      ["path", { d: "M12 2v2" }],
      ["path", { d: "M12 20v2" }],
      ["path", { d: "m4.93 4.93 1.41 1.41" }],
      ["path", { d: "m17.66 17.66 1.41 1.41" }],
      ["path", { d: "M2 12h2" }],
      ["path", { d: "M20 12h2" }],
      ["path", { d: "m6.34 17.66-1.41 1.41" }],
      ["path", { d: "m19.07 4.93-1.41 1.41" }],
    ],
    menu: [
      ["path", { d: "M4 5h16" }],
      ["path", { d: "M4 12h16" }],
      ["path", { d: "M4 19h16" }],
    ],
    x: [
      ["path", { d: "M18 6 6 18" }],
      ["path", { d: "m6 6 12 12" }],
    ],
    "zoom-in": [
      ["circle", { cx: "11", cy: "11", r: "8" }],
      ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65" }],
      ["line", { x1: "11", x2: "11", y1: "8", y2: "14" }],
      ["line", { x1: "8", x2: "14", y1: "11", y2: "11" }],
    ],
    "zoom-out": [
      ["circle", { cx: "11", cy: "11", r: "8" }],
      ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65" }],
      ["line", { x1: "8", x2: "14", y1: "11", y2: "11" }],
    ],
    "chevron-up": [["path", { d: "m18 15-6-6-6 6" }]],
    "chevron-down": [["path", { d: "m6 9 6 6 6-6" }]],
    "chevron-left": [["path", { d: "m15 18-6-6 6-6" }]],
    "chevron-right": [["path", { d: "m9 18 6-6-6-6" }]],
    download: [
      ["path", { d: "M12 15V3" }],
      ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }],
      ["path", { d: "m7 10 5 5 5-5" }],
    ],
    "arrow-left": [
      ["path", { d: "m12 19-7-7 7-7" }],
      ["path", { d: "M19 12H5" }],
    ],
    minus: [["path", { d: "M5 12h14" }]],
    plus: [
      ["path", { d: "M5 12h14" }],
      ["path", { d: "M12 5v14" }],
    ],
    "maximize-2": [
      ["path", { d: "M15 3h6v6" }],
      ["path", { d: "m21 3-7 7" }],
      ["path", { d: "m3 21 7-7" }],
      ["path", { d: "M9 21H3v-6" }],
    ],
  };
  function icon(node, name) {
    if (!node || !icons[name]) return;
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("class", "icon");
    svg.setAttribute("aria-hidden", "true");
    for (const [tag, attributes] of icons[name]) {
      const piece = document.createElementNS(svg.namespaceURI, tag);
      Object.entries(attributes).forEach(([key, value]) => piece.setAttribute(key, value));
      svg.append(piece);
    }
    node.replaceChildren(svg);
  }
  $$("[data-icon]").forEach((el) => icon(el, el.dataset.icon));
  function label(el, text) {
    if (!el) return;
    el.setAttribute("aria-label", text);
    el.title = text;
  }
  function storePreference(key, value) {
    try {
      localStorage.setItem("zhiyi-" + key, value);
    } catch {}
  }
  function updateHeader() {
    dictionary.forEach(([node, en]) => (node.textContent = cn() ? node.dataset.zh : en));
    const lang = $(".language"),
      night = root.dataset.theme === "dark",
      ship = $(".cursor-switch");
    lang.textContent = cn() ? "EN" : "中文";
    lang.lang = cn() ? "en" : "zh-CN";
    label(lang, cn() ? "Switch to English" : "切换到中文");
    label($(".theme"), cn() ? (night ? "浅色模式" : "深色模式") : night ? "Light mode" : "Dark mode");
    icon($(".theme"), night ? "sun" : "moon");
    if (ship) {
      const active = root.dataset.sunny === "on";
      ship.setAttribute("aria-pressed", String(active));
      label(ship, cn() ? (active ? "切换到系统光标" : "使用桑尼号光标") : active ? "Use system cursor" : "Use Thousand Sunny cursor");
    }
    document.dispatchEvent(new CustomEvent("languagechange"));
  }
  $(".language").onclick = () => {
    root.lang = cn() ? "en" : "zh-CN";
    storePreference("lang", cn() ? "zh" : "en");
    updateHeader();
  };
  $(".theme").onclick = () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    storePreference("theme", root.dataset.theme);
    updateHeader();
  };
  const cursor = $(".cursor-switch");
  if (cursor)
    cursor.onclick = () => {
      root.dataset.sunny = root.dataset.sunny === "on" ? "off" : "on";
      storePreference("sunny", root.dataset.sunny);
      updateHeader();
    };
  if (isCV) {
    updateHeader();
    return;
  }

  const menu = $(".menu-toggle"),
    nav = $("#sections");
  function setMenu(open) {
    nav.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
    icon(menu, open ? "x" : "menu");
    label(menu, cn() ? (open ? "关闭菜单" : "菜单") : open ? "Close menu" : "Open menu");
  }
  menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  document.addEventListener("click", (event) => {
    if (nav.classList.contains("open") && !event.composedPath().includes(menu)) setMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      setMenu(false);
      menu.focus();
    }
  });
  const sectionLinks = $$('a[href^="#"]', nav);
  const sections = sectionLinks.map((a) => $(a.hash));
  function indicateSection() {
    const at = sections.findLastIndex((section) => section.getBoundingClientRect().top <= innerHeight * 0.33);
    sectionLinks.forEach((a, index) => {
      if (index === at) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", indicateSection, { passive: true });
  window.addEventListener("resize", indicateSection);
  indicateSection();

  const swap = $(".photo-swap"),
    portrait = $(".portrait"),
    avatar = $(".avatar");
  function swapLabel() {
    const showName = swap.getAttribute("aria-pressed") === "true";
    label(swap, cn() ? (showName ? "切换到洪知易的照片" : "切换到 ACEEE 的路飞头像") : showName ? "Show Zhiyi’s photo" : "Show ACEEE’s Luffy avatar");
  }
  swap.addEventListener("click", () => {
    const toAvatar = swap.getAttribute("aria-pressed") !== "true";
    [portrait.src, avatar.src] = [avatar.src, portrait.src];
    [portrait.alt, avatar.alt] = [avatar.alt, portrait.alt];
    $(".signature").textContent = toAvatar ? "@ACEEE" : "Stand Up Eight.";
    swap.setAttribute("aria-pressed", String(toAvatar));
    swapLabel();
  });

  const scroller = $(".paper-scroll"),
    shell = $(".scroll-shell"),
    controls = $(".pub-tools");
  const prev = $(".prev-paper"),
    next = $(".next-paper"),
    position = $(".paper-position");
  const articles = () => $$(".paper", scroller);
  const limit = () => Math.max(0, scroller.scrollHeight - scroller.clientHeight);
  // Use the actual typeset heights. Extra entries keep the first three rows' footprint.
  function measure() {
    const height = articles()
      .slice(0, 3)
      .reduce((total, item) => total + item.getBoundingClientRect().height, 0);
    scroller.style.setProperty("--limit", Math.ceil(height) + "px");
    const hasMore = limit() > 2;
    controls.hidden = !hasMore;
    if (hasMore) scroller.setAttribute("tabindex", "0");
    else scroller.removeAttribute("tabindex");
    progress();
  }
  function progress() {
    const canUp = scroller.scrollTop > 2,
      canDown = scroller.scrollTop < limit() - 2;
    prev.disabled = !canUp;
    next.disabled = !canDown;
    shell.classList.toggle("has-earlier", canDown);
    shell.classList.toggle("has-later", canUp);
    if (controls.hidden) return;
    const list = articles(),
      viewport = scroller.getBoundingClientRect();
    const seen = list.flatMap((article, i) => {
      const r = article.getBoundingClientRect();
      return Math.min(viewport.bottom, r.bottom) - Math.max(viewport.top, r.top) > r.height * 0.45 ? [i + 1] : [];
    });
    if (seen.length)
      position.textContent =
        seen.length === list.length
          ? list.length + (cn() ? " 篇" : " papers")
          : seen[0] + (seen.length > 1 ? "–" + seen.at(-1) : "") + " / " + list.length;
  }
  function step(dir) {
    const top = scroller.getBoundingClientRect().top;
    const offset = articles().map((item) => item.getBoundingClientRect().top - top - 11);
    const delta = dir > 0 ? offset.find((x) => x > 6) : offset.reverse().find((x) => x < -18);
    const dest = delta === undefined ? (dir > 0 ? limit() : 0) : scroller.scrollTop + delta;
    scroller.scrollTo({ top: Math.max(0, Math.min(limit(), dest)), behavior: reduced.matches ? "instant" : "smooth" });
  }
  prev.onclick = () => step(-1);
  next.onclick = () => step(1);
  scroller.addEventListener("scroll", progress, { passive: true });
  scroller.addEventListener("keydown", (event) => {
    if (event.target !== scroller || event.metaKey || event.ctrlKey || event.altKey) return;
    if (["PageUp", "PageDown"].includes(event.key)) {
      const down = event.key === "PageDown";
      if ((down && next.disabled) || (!down && prev.disabled)) return;
      event.preventDefault();
      step(down ? 1 : -1);
    }
  });
  const resize = new ResizeObserver(() => measure());
  articles().forEach((article) => resize.observe(article));
  new MutationObserver((records) => {
    for (const r of records) {
      for (const node of r.addedNodes) if (node.nodeType === 1) resize.observe(node);
      for (const node of r.removedNodes) if (node.nodeType === 1) resize.unobserve(node);
    }
    measure();
  }).observe(scroller, { childList: true });
  window.addEventListener("resize", measure);
  document.fonts.ready.then(measure);

  const dialog = $(".viewer"),
    view = $(".expanded"),
    preview = $("img", view),
    zoom = $(".zoom");
  function setZoom(bigger) {
    view.classList.toggle("large", bigger);
    view.style.setProperty("--zoom-width", Math.min(2300, Math.max(view.clientWidth * 1.45, preview.naturalWidth)) + "px");
    icon(zoom, bigger ? "zoom-out" : "zoom-in");
    label(zoom, cn() ? (bigger ? "适合窗口" : "放大") : bigger ? "Fit image" : "Zoom in");
    view.scrollTop = 0;
    view.scrollLeft = bigger ? Math.max(0, (view.scrollWidth - view.clientWidth) / 2) : 0;
  }
  for (const launch of $$("[data-full]")) {
    launch.onclick = () => {
      preview.src = launch.dataset.full;
      preview.alt = $("img", launch).alt;
      $("#viewer-label").textContent = launch.dataset.caption;
      dialog.showModal();
      setZoom(false);
    };
  }
  zoom.onclick = preview.onclick = () => setZoom(!view.classList.contains("large"));
  $(".close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => preview.removeAttribute("src"));
  document.addEventListener("languagechange", () => {
    nav.setAttribute("aria-label", cn() ? "导航" : "Navigation");
    setMenu(false);
    swapLabel();
    label(prev, cn() ? "上一篇论文" : "Previous publication");
    label(next, cn() ? "下一篇论文" : "Next publication");
    label($(".close"), cn() ? "关闭" : "Close");
    $$("[data-full]").forEach((button) => label(button, (cn() ? "放大查看 · " : "Enlarge · ") + button.dataset.caption));
    measure();
  });
  updateHeader();
})();
