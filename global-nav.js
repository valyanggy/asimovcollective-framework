(function () {
  const explorations = [
    { number: "6", label: "Hero SKU", href: "./index.html#home", match: "home" },
    { number: "5", label: "Scroll", href: "./website-sector.html", page: "website-sector.html" },
    { number: "4", label: "Yarn Drop", href: "./yarn-drop.html", page: "yarn-drop.html" },
    { number: "3", label: "Factory", href: "./factory.html", page: "factory.html" },
    { number: "2", label: "Motif Maker", href: "./motif.html", page: "motif.html" },
    {
      number: "1",
      label: "Micro Directions",
      href: "./index.html#basic",
      matches: [
        "basic",
        "text",
        "fw-mark",
        "strips",
        "strips-classic",
        "people-weave",
        "motif",
        "pattern-motion",
        "decode",
        "device",
        "math-device",
        "untangle",
        "scanner",
        "brand-tree",
      ],
    },
  ];

  const nav = document.createElement("nav");
  nav.className = "fw-explorer-nav";
  nav.setAttribute("aria-label", "Framework explorations");

  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const currentHash = window.location.hash.replace("#", "") || "home";

  let activeLink = null;

  explorations.forEach((item) => {
    const link = document.createElement("a");
    link.className = "fw-explorer-nav__link";
    link.href = item.href;
    link.innerHTML = `<span class="fw-explorer-nav__number">${item.number}</span><span class="fw-explorer-nav__label">${item.label}</span>`;

    const isIndexMode =
      currentPage === "index.html" && (item.match === currentHash || item.matches?.includes(currentHash));
    const isPage = item.page === currentPage;
    if (isIndexMode || isPage) {
      link.classList.add("is-active");
      link.setAttribute("aria-current", "page");
      activeLink = link;
    }

    nav.appendChild(link);
  });

  document.body.appendChild(nav);
  nav.addEventListener("click", (event) => {
    const link = event.target.closest(".fw-explorer-nav__link");
    if (!link) return;
    const target = explorations.find((entry) => link.getAttribute("href") === entry.href);
    if (currentPage === "index.html" && target?.matches) {
      document.body.classList.remove("home");
    }
  });

  window.addEventListener("hashchange", () => {
    const hash = window.location.hash.replace("#", "") || "home";
    nav.querySelectorAll(".fw-explorer-nav__link").forEach((link) => {
      const item = explorations.find((entry) => link.getAttribute("href") === entry.href);
      const isActive = currentPage === "index.html" && (item?.match === hash || item?.matches?.includes(hash));
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  });
})();
