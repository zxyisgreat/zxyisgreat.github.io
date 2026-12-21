(function () {
  const config = window.SITE_CONFIG || {};
  const sections = Array.isArray(window.TUTORIAL_SECTIONS)
    ? window.TUTORIAL_SECTIONS
    : [];

  let activeSectionId = "all";

  function applySiteConfig() {
    const setText = (id, value) => {
      const el = document.getElementById(id);
      if (el && value) el.textContent = value;
    };
    const setHref = (id, value) => {
      const el = document.getElementById(id);
      if (el && value) el.href = value;
    };

    setText("site-name", config.name);
    setText("site-handle", config.handle);
    setText("site-tagline", config.tagline);
    setText("site-subtagline", config.subTagline);
    if (config.lastUpdated) {
      setText("last-updated", `最后更新 ${config.lastUpdated}`);
    }
    setText("footer-x-link", config.handle);

    setHref("avatar-link", config.xUrl);
    setHref("follow-x-btn", config.xUrl);
    setHref("site-handle", config.xUrl);
    setHref("footer-x-link", config.xUrl);

    const publishedTotal = sections.reduce(
      (sum, sec) =>
        sum + sec.items.filter((item) => !item.comingSoon).length,
      0
    );
    const upcomingTotal = sections.reduce(
      (sum, sec) =>
        sum + sec.items.filter((item) => item.comingSoon).length,
      0
    );
    const countEl = document.getElementById("published-count");
    if (countEl) {
      countEl.textContent =
        upcomingTotal > 0
          ? `已收录 ${publishedTotal} 篇 · ${upcomingTotal} 篇筹备中`
          : `已收录 ${publishedTotal} 篇`;
    }
  }

  function createArrowSvg() {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("class", "card-arrow");
    svg.setAttribute("viewBox", "0 0 20 20");
    svg.setAttribute("fill", "none");
    svg.setAttribute("aria-hidden", "true");

    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", "M6 14L14 6M14 6H7.5M14 6V12.5");
    path.setAttribute("stroke", "currentColor");
    path.setAttribute("stroke-width", "1.75");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");

    svg.appendChild(path);
    return svg;
  }

  function renderFilters() {
    const filterBar = document.getElementById("category-filters");
    if (!filterBar) return;
    filterBar.innerHTML = "";

    const options = [
      { id: "all", label: "全部" },
      ...sections.map((sec) => ({
        id: sec.id,
        label: sec.title.replace(/系列$/, ""),
      })),
    ];

    options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = `filter-${opt.id}`;
      btn.className =
        "filter-pill" + (activeSectionId === opt.id ? " is-active" : "");
      btn.textContent = opt.label;
      btn.setAttribute("aria-pressed", String(activeSectionId === opt.id));
      btn.addEventListener("click", () => {
        activeSectionId = opt.id;
        renderFilters();
        renderSections();
      });
      filterBar.appendChild(btn);
    });
  }

  function renderSections() {
    const container = document.getElementById("sections-container");
    if (!container) return;
    container.innerHTML = "";

    const visibleSections =
      activeSectionId === "all"
        ? sections
        : sections.filter((sec) => sec.id === activeSectionId);

    visibleSections.forEach((sec) => {
      const sectionEl = document.createElement("section");
      sectionEl.className = "tutorial-section";
      sectionEl.id = `section-${sec.id}`;

      const headingRow = document.createElement("div");
      headingRow.className = "section-heading-row";

      const titleEl = document.createElement("h3");
      titleEl.className = "section-title";

      const dash = document.createElement("span");
      dash.className = "section-dash";
      dash.setAttribute("aria-hidden", "true");

      const titleText = document.createTextNode(sec.title);
      titleEl.appendChild(dash);
      titleEl.appendChild(titleText);

      const countEl = document.createElement("span");
      countEl.className = "section-count";
      countEl.textContent = `${sec.items.length} 篇`;

      headingRow.appendChild(titleEl);
      headingRow.appendChild(countEl);
      sectionEl.appendChild(headingRow);

      if (sec.description) {
        const descEl = document.createElement("p");
        descEl.className = "section-desc";
        descEl.textContent = sec.description;
        sectionEl.appendChild(descEl);
      }

      const listEl = document.createElement("div");
      listEl.className = "card-list";

      sec.items.forEach((item, idx) => {
        const card = document.createElement("a");
        card.id = `card-${sec.id}-${idx + 1}`;
        card.className =
          "tutorial-card" + (item.comingSoon ? " is-upcoming" : "");
        card.href = item.url || config.xUrl || "#";
        card.target = "_blank";
        card.rel = "noopener noreferrer";

        const content = document.createElement("div");
        content.className = "card-content";

        const cardTitle = document.createElement("h4");
        cardTitle.className = "card-title";
        cardTitle.textContent = item.title;
        content.appendChild(cardTitle);

        if (item.need || item.tag) {
          const meta = document.createElement("div");
          meta.className = "card-meta";

          if (item.need) {
            const needPill = document.createElement("span");
            needPill.className = "need-pill";
            needPill.textContent = item.need;
            meta.appendChild(needPill);
          }

          if (item.tag) {
            const tagPill = document.createElement("span");
            tagPill.className =
              "tag-pill" + (item.comingSoon ? " is-upcoming-tag" : "");
            tagPill.textContent = item.comingSoon
              ? `${item.tag} · 关注 X 抢先看`
              : item.tag;
            meta.appendChild(tagPill);
          }

          content.appendChild(meta);
        }

        card.appendChild(content);
        card.appendChild(createArrowSvg());
        listEl.appendChild(card);
      });

      sectionEl.appendChild(listEl);
      container.appendChild(sectionEl);
    });
  }

  applySiteConfig();
  renderFilters();
  renderSections();
})();
