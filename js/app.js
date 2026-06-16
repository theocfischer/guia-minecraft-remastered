function fixHeroBackground() {
  const hero = $(".hero");
  if (!hero) return;
  const img = hero.dataset.heroImg || "assets/backgrounds/fundo.webp";
  hero.style.setProperty("--hero-img", cssUrl(imageUrl(img)));
}
function initLoader() {
  const loader = $(".page-loader");
  if (!loader) return;
  setTimeout(() => loader.classList.add("hidden"), 120);
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
    const href = a.getAttribute("href") || "";
    if (
      !href ||
      href.startsWith("#") ||
      href.startsWith("mailto:") ||
      href.startsWith("http")
    )
      return;
    e.preventDefault();
    loader.classList.remove("hidden");
    loader.classList.add("portal");
    setTimeout(() => {
      location.href = href;
    }, 120);
  });
}
function initNavSoul() {
  const map = {
    Tutorial: ["assets/backgrounds/craft.jpg", "assets/backgrounds/cobble.jpg"],
    Exploração: ["assets/backgrounds/expl.jpg", "assets/backgrounds/vila1.jpg"],
    Criaturas: [
      "assets/backgrounds/pillager.webp",
      "assets/backgrounds/vila1.avif",
    ],
    Construção: [
      "assets/backgrounds/bloco.jpg",
      "assets/backgrounds/castelo.jpg",
    ],
    Inventário: [
      "assets/backgrounds/itens.jpg",
      "assets/backgrounds/mesa.webp",
    ],
    Extras: ["assets/backgrounds/fundo2.jpg", "assets/backgrounds/cherry.webp"],
    Sobre: ["assets/backgrounds/livro.jpg", "assets/backgrounds/fundo.jpg"],
  };
  $$(".nav-link").forEach((a) => {
    const label = a.textContent.trim();
    const m = map[label];
    if (m) {
      const normal = imageUrl(m[0]),
        hover = imageUrl(m[1]);
      a.classList.add("nav-soul");
      a.style.setProperty("--nav-img", cssUrl(normal));
      a.style.setProperty("--nav-hover", cssUrl(hover));
      if (!a.querySelector(".nav-thumb"))
        a.insertAdjacentHTML(
          "afterbegin",
          '<span class="nav-thumb" aria-hidden="true"></span>',
        );
      const thumb = a.querySelector(".nav-thumb");
      thumb.style.backgroundImage = cssUrl(normal);
      a.addEventListener(
        "mouseenter",
        () => (thumb.style.backgroundImage = cssUrl(hover)),
      );
      a.addEventListener(
        "mouseleave",
        () => (thumb.style.backgroundImage = cssUrl(normal)),
      );
    }
  });
}
function initMobile() {
  $(".menu-toggle")?.addEventListener("click", (e) => {
    const nav = $(".nav-group");
    nav?.classList.toggle("open");
    e.currentTarget.setAttribute(
      "aria-expanded",
      nav?.classList.contains("open") ? "true" : "false",
    );
  });
}
function initReveal() {
  const obs = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("visible");
      }),
    { threshold: 0.12 },
  );
  $$(".reveal").forEach((el) => obs.observe(el));
}


function initTips() {
  const main = $("#tip-text"),
    btn = $("#random-tip"),
    grid = $(".mini-tip-grid");
  let last = -1;
  const pick = () => {
    let i = Math.floor(Math.random() * tips.length);
    if (i === last) i = (i + 1) % tips.length;
    last = i;
    if (main) main.textContent = tips[i];
    if (grid) {
      const others = tips
        .filter((_, idx) => idx !== i)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);
      grid.innerHTML = others
        .map((t) => `<button class="mini-tip" type="button">${esc(t)}</button>`)
        .join("");
      $$(".mini-tip", grid).forEach((b) =>
        b.addEventListener("click", () => {
          if (main) main.textContent = b.textContent;
        }),
      );
    }
  };
  btn?.addEventListener("click", pick);
  if (main && grid) pick();
}

function recipeHTML(slots = [], legend = {}) {
  if (!slots.length) {
    return '<p class="muted">Este item não possui receita comum de bancada ou é obtido por exploração.</p>';
  }
  const grid = slots
    .map((key) => {
      if (!key) return '<div class="slot empty"></div>';
      const ing = ingredients[key] || { label: legend[key] || key, img: [] };
      return `<div class="slot" title="${esc(ing.label || legend[key] || key)}">${imgTag(ing.img, "slot-img", ing.label || key)}</div>`;
    })
    .join("");
  const labels = Object.entries(legend)
    .map(
      ([key, value]) =>
        `<span>${ingredients[key] ? imgTag(ingredients[key].img, "legend-img", value) : ""}<b>${esc(value)}</b></span>`,
    )
    .join("");
  return `<div class="recipe">${grid}</div><div class="legend">${labels}</div>`;
}

const modalState = {
  slides: [],
  i: 0,
  entry: null,
  mode: "generic",
  lastFocus: null,
};

function openModal(entry, mode = "generic") {
  const modal = $("#detail-modal");
  if (!modal || !entry) return;
  modalState.lastFocus = document.activeElement;
  modalState.entry = entry;
  modalState.mode = mode;
  modalState.slides =
    entry.variants && entry.variants.length
      ? entry.variants
      : [
          {
            name: entry.name,
            img: entry.img || entry.image,
            desc: entry.desc || entry.text,
            facts: entry.facts || [],
          },
        ];
  modalState.i = 0;
  modal.hidden = false;
  modal.setAttribute("aria-hidden", "false");
  modal.classList.toggle("dragon-modal", entry?.id === "ender-dragon");
  modal.classList.toggle("item-modal", mode === "item");
  modal.classList.toggle("mob-modal", mode === "mob");
  document.body.classList.add("modal-open");
  renderModal();
  $("[data-close-modal]", modal)?.focus({ preventScroll: true });
}

function closeModal() {
  const modal = $("#detail-modal");
  if (!modal) return;
  modal.hidden = true;
  modal.setAttribute("aria-hidden", "true");
  modal.classList.remove(
    "dragon-modal",
    "item-modal",
    "mob-modal",
    "modal-item-tight",
    "modal-mob-balanced",
    "modal-compact",
    "modal-landscape",
    "modal-rich",
  );
  document.body.classList.remove("modal-open");
  modalState.lastFocus?.focus?.({ preventScroll: true });
}

function renderModal() {
  const entry = modalState.entry;
  const slide = modalState.slides[modalState.i] || {};
  if (!entry) return;
  const img = $("#modal-main-img");
  const srcList = preferredImgs(slide.img || entry.img || entry.image);
  if (img) {
    const mainSrc =
      entry.id === "ender-dragon"
        ? imageUrl("assets/selected/mobs/bosses/Ender_Dragon.gif") ||
          srcList[0] ||
          ""
        : srcList[0] || "";
    img.alt = slide.name || entry.name || "Imagem do guia";
    img.hidden = !mainSrc;
    if (mainSrc) img.src = mainSrc;
    else img.removeAttribute("src");
  }
  $("#modal-tag") &&
    ($("#modal-tag").textContent =
      entry.tag || entry.categoryLabel || entry.type || "Guia");
  $("#modal-title") &&
    ($("#modal-title").textContent = slide.name || entry.name || "Detalhe");
  const controls = $(".carousel-controls");
  if (controls) {
    const hasCarousel = modalState.slides.length > 1;
    controls.hidden = !hasCarousel;
    controls.style.display = hasCarousel ? "flex" : "none";
    $("#modal-dots") &&
      ($("#modal-dots").innerHTML = hasCarousel
        ? modalState.slides
            .map(
              (_, i) =>
                `<span class="dot ${i === modalState.i ? "active" : ""}"></span>`,
            )
            .join("")
        : "");
  }
  $("#modal-content") &&
    ($("#modal-content").innerHTML = modalHTML(entry, slide, modalState.mode));
  updateModalLayout();
}

function modalHTML(entry, slide, mode) {
  let pair = { entry, slide };
  if (mode === "item") pair = enhanceItem(entry, slide);
  if (mode === "mob") pair = enhanceMob(entry, slide);
  if (mode === "generic") pair = enhanceGeneric(entry, slide);
  entry = pair.entry;
  slide = pair.slide;
  const extra = slide.extraHTML || entry.extraHTML || "";
  const facts = slide.facts?.length
    ? `<div class="fact-list">${slide.facts.map((f) => `<div>${esc(f)}</div>`).join("")}</div>`
    : "";
  if (mode === "item") {
    return `<h3 class="variant-title">${esc(slide.name || entry.name)}</h3><p>${esc(slide.desc || "")}</p>${facts}<h3>Receita</h3>${recipeHTML(slide.recipe, slide.legend)}<h3>Dica de uso</h3><p>${esc(slide.tip || entry.tip || "Use conforme sua progressão no mundo.")}</p>${extra}`;
  }
  if (mode === "mob") {
    let out = `<h3 class="variant-title">${esc(slide.name || entry.name)}</h3><p>${esc(slide.desc || entry.desc || "")}</p>${facts}`;
    const professions = slide.professions || [];
    if (professions.length) {
      out += `<h3>Profissão e trocas</h3><div class="profession-grid">${professions.map((p) => `<article class="profession"><strong>${esc(p.name)}</strong><span>Bloco: ${esc(p.block)}</span><span>Trocas: ${esc(p.trades)}</span><p>${esc(p.tip || "")}</p></article>`).join("")}</div>`;
    }
    const trades = slide.trades || [];
    if (trades.length) {
      out += `<h3>Exemplos de trocas</h3><div class="trade-grid">${trades.map((t) => `<article class="trade-card"><strong>${esc(t.title)}</strong><span>${esc(t.desc)}</span></article>`).join("")}</div>`;
    }
    return out + extra;
  }
  return `<h3 class="variant-title">${esc(slide.name || entry.name)}</h3><p>${esc(slide.desc || entry.desc || entry.text || "")}</p>${facts}${extra}`;
}

$("#modal-prev")?.addEventListener("click", () => {
  modalState.i =
    (modalState.i - 1 + modalState.slides.length) % modalState.slides.length;
  renderModal();
});
$("#modal-next")?.addEventListener("click", () => {
  modalState.i = (modalState.i + 1) % modalState.slides.length;
  renderModal();
});
$("[data-close-modal]")?.addEventListener("click", closeModal);
$("#detail-modal")?.addEventListener("click", (event) => {
  if (event.target.id === "detail-modal") closeModal();
});
document.addEventListener("keydown", (event) => {
  const modal = $("#detail-modal");
  if (!modal || modal.hidden) return;
  if (event.key === "Escape") closeModal();
});

function renderTabs(container, cats, onChange) {
  if (!container) return;
  container.innerHTML = Object.entries(cats)
    .map(
      ([key, label]) =>
        `<button class="tab tab-btn ${key === "todos" ? "active" : ""}" data-tab="${esc(key)}" type="button">${esc(label)}</button>`,
    )
    .join("");
  container.addEventListener("click", (event) => {
    const button = event.target.closest(".tab");
    if (!button) return;
    $$(".tab", container).forEach((tab) => tab.classList.remove("active"));
    button.classList.add("active");
    onChange(button.dataset.tab);
  });
}

function renderItems() {
  const grid = $("#items-grid");
  if (!grid) return;
  let tab = "todos";
  let query = "";
  renderTabs($("#item-tabs"), itemCategories, (value) => {
    tab = value;
    drawItems();
  });
  $("#item-search")?.addEventListener("input", (event) => {
    query = event.target.value.toLowerCase();
    drawItems();
  });
  grid.addEventListener("click", (event) => {
    const card = event.target.closest("[data-item]");
    if (!card) return;
    const entry = items.find((itemEntry) => itemEntry.id === card.dataset.item);
    if (entry)
      openModal(
        { ...entry, categoryLabel: itemCategories[entry.category] },
        "item",
      );
  });
  function drawItems() {
    const list = items.filter(
      (entry) =>
        (tab === "todos" || entry.category === tab) &&
        `${entry.name} ${entry.short} ${entry.category} ${entry.variants.map((v) => `${v.name} ${v.desc}`).join(" ")}`
          .toLowerCase()
          .includes(query),
    );
    grid.innerHTML = list
      .map((entry) => {
        const variant = entry.variants[0];
        return `<button class="item-card reveal visible" type="button" data-item="${esc(entry.id)}"><div class="item-icon real-icon">${imgTag(variant.img, "", entry.name)}</div><h3>${esc(entry.name)}</h3><p>${esc(entry.short)}</p><span class="tag">${esc(itemCategories[entry.category])}</span>${entry.variants.length > 1 ? `<span class="variant-count">${entry.variants.length} variações</span>` : ""}</button>`;
      })
      .join("");
    $(".empty") && ($(".empty").hidden = list.length > 0);
  }
  drawItems();
}

function renderDiscovery(target, data) {
  const grid = $(target);
  if (!grid) return;
  grid.innerHTML = data
    .map((entry, index) => {
      const normal = imageUrl(entry.img);
      const hover =
        imageUrl((entry.variants && entry.variants[1]?.img) || entry.img) ||
        normal;
      return `<button class="discovery-card soul-card reveal visible" type="button" data-discovery="${index}" style="--img:${cssUrl(normal)}; --hover-img:${cssUrl(hover)}"><div class="discovery-content"><span class="tag">${esc(entry.tag)}</span><h3>${esc(entry.name)}</h3><p>${esc(entry.desc)}</p>${entry.variants?.length > 1 ? `<span class="variant-count">${entry.variants.length} variações</span>` : ""}</div></button>`;
    })
    .join("");
  grid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-discovery]");
    if (!button) return;
    openModal(data[Number(button.dataset.discovery)], "generic");
  });
}

function renderExtras() {
  const originalGrid = $("#extras-grid");
  if (!originalGrid) return;
  let current = "shaders";
  const section =
    originalGrid.closest(".section")?.querySelector(".container") ||
    originalGrid.parentElement;
  section.innerHTML =
    '<div class="extra-choice-grid" id="extra-choices"></div><div class="extra-section-title"><div><span class="eyebrow" id="extra-eyebrow"></span><h2 id="extra-title"></h2></div><p id="extra-desc"></p></div><div class="grid cols-3" id="extras-grid"></div>';
  const choices = $("#extra-choices", section);
  const list = $("#extras-grid", section);
  const drawChoices = () => {
    choices.innerHTML = Object.entries(extraCategories)
      .map(
        ([key, category]) =>
          `<button class="extra-choice ${key === current ? "active" : ""}" type="button" data-extra-cat="${esc(key)}" style="--img:${cssUrl(imageUrl(category.img))}"><div class="extra-choice-content"><span class="tag">${esc(category.tag)}</span><h3>${esc(category.title)}</h3><p>${esc(category.desc)}</p></div></button>`,
      )
      .join("");
  };
  const drawList = () => {
    const category = extraCategories[current];
    $("#extra-eyebrow", section).textContent = "Extras";
    $("#extra-title", section).textContent = category.title;
    $("#extra-desc", section).textContent = category.desc;
    list.innerHTML = category.items
      .map(
        (entry) =>
          `<article class="card extra-card reveal visible"><div class="extra-image">${imgTag(entry.img, "", entry.name)}</div><div class="card-body"><span class="tag">${esc(entry.tag)}</span><h3>${esc(entry.name)}</h3><p>${esc(entry.desc)}</p><a class="btn" href="${esc(entry.link)}" target="_blank" rel="noopener">Abrir página</a><div class="external-note">Link externo só no botão. As imagens do card são locais.</div></div></article>`,
      )
      .join("");
  };
  choices?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-extra-cat]");
    if (!button) return;
    current = button.dataset.extraCat;
    drawChoices();
    drawList();
  });
  drawChoices();
  drawList();
}



function renderMobs() {
  const grid = $("#mobs-grid");
  if (!grid) return;
  const searchInput = $("#mob-search");
  const tabs = $("#mob-tabs");
  const container = grid.parentElement;
  let current = null,
    q = "";
  let meta = $("#mob-browser-meta", container);
  if (!meta) {
    meta = document.createElement("div");
    meta.className = "mob-browser-meta";
    meta.id = "mob-browser-meta";
    grid.before(meta);
  }
  const cats = {
    todos: "Visão geral",
    ...Object.fromEntries(finalMobSections.map((s) => [s.id, s.title])),
  };
  renderTabs(tabs, cats, (t) => {
    current = t === "todos" ? null : t;
    drawMobs();
  });
  searchInput?.addEventListener("input", (e) => {
    q = e.target.value.toLowerCase().trim();
    drawMobs();
  });
  const flat = finalMobSections.flatMap((section) =>
    section.entries.map((entry) => ({
      ...entry,
      __section: section.id,
      __sectionTitle: section.title,
    })),
  );
  const syncTab = () =>
    $$(".tab", tabs).forEach((btn) =>
      btn.classList.toggle("active", btn.dataset.tab === (current || "todos")),
    );
  const badge = (label) => `<span class="badge">${esc(label)}</span>`;
  const cardImg = (entry) => entry.img || entry.variants?.[0]?.img || [];
  const sectionCard = (section) =>
    `<button class="mob-card section-card reveal visible" type="button" data-section="${esc(section.id)}"><div class="mob-thumb">${imgTag(section.img, "", section.title)}</div><h3>${esc(section.title)}</h3><p>${esc(section.desc)}</p><div class="badge-row">${badge(section.entries.length + " cards")}${badge("Abrir seção")}</div></button>`;
  const entryCard = (entry) => {
    const special = entry.id === "ender-dragon";
    const particles = special
      ? '<span class="dragon-particle-field" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>'
      : "";
    const badgeExtra = special
      ? '<span class="dragon-final-badge">Boss final</span>'
      : "";
    return `<button class="mob-card reveal visible ${special ? "dragon-boss-card" : ""}" type="button" data-entry="${esc(entry.id)}">${particles}${badgeExtra}<div class="mob-thumb ${special ? "dragon-thumb" : ""}">${imgTag(cardImg(entry), "", entry.name)}</div><h3>${esc(entry.name)}</h3><p>${esc(entry.short || entry.variants?.[0]?.desc || "")}</p><div class="badge-row"><span class="tag">${esc(entry.tag || entry.type || "Criatura")}</span>${entry.variants?.length > 1 ? `<span class="variant-count">${entry.variants.length} variações</span>` : ""}</div></button>`;
  };
  function setMeta(title, copy, back = false) {
    meta.innerHTML = `${back ? '<button class="mob-back-btn" type="button" id="mob-back-btn">← voltar para as seções</button>' : ""}<div class="mob-meta-copy"><strong>${esc(title)}</strong><div class="search-hint">${esc(copy)}</div></div>`;
    $("#mob-back-btn", meta)?.addEventListener("click", () => {
      current = null;
      syncTab();
      drawMobs();
    });
  }
  function drawMobs() {
    if (q) {
      const list = flat.filter((entry) =>
        `${entry.name} ${entry.short || ""} ${entry.tag || ""} ${entry.__sectionTitle} ${(entry.variants || []).map((v) => `${v.name} ${v.desc || ""} ${(v.facts || []).join(" ")}`).join(" ")}`
          .toLowerCase()
          .includes(q),
      );
      setMeta(
        "Resultados da busca",
        list.length
          ? `Mostrando resultados para “${q}”.`
          : `Nenhum resultado encontrado para “${q}”.`,
        !!current,
      );
      grid.innerHTML = list.map(entryCard).join("");
      $(".empty") && ($(".empty").hidden = list.length > 0);
      return;
    }
    $(".empty") && ($(".empty").hidden = true);
    if (!current) {
      setMeta(
        "Bestiário em seções",
        "Agora as criaturas usam a pasta selected e aparecem por categoria antes do pop-up.",
      );
      grid.innerHTML = finalMobSections.map(sectionCard).join("");
      return;
    }
    const section = finalMobSections.find((s) => s.id === current);
    if (!section) {
      current = null;
      return drawMobs();
    }
    setMeta(section.title, section.desc, true);
    grid.innerHTML = section.entries.map(entryCard).join("");
  }
  grid.onclick = (e) => {
    const sec = e.target.closest("[data-section]");
    if (sec) {
      current = sec.dataset.section;
      syncTab();
      drawMobs();
      return;
    }
    const entryBtn = e.target.closest("[data-entry]");
    if (!entryBtn) return;
    const entry = flat.find((x) => x.id === entryBtn.dataset.entry);
    if (entry) openModal(entry, "mob");
  };
  syncTab();
  drawMobs();
}



function setCardBackground(card, normalSrc, hoverSrc) {
  const normal = imageUrl(normalSrc),
    hover = imageUrl(hoverSrc || normalSrc);
  if (!normal) return;
  card.style.setProperty("--img", cssUrl(normal));
  card.style.setProperty("--hover-img", cssUrl(hover || normal));
  card.style.backgroundImage = `linear-gradient(to top,rgba(0,0,0,.74),rgba(0,0,0,.22) 50%,rgba(0,0,0,.04)), ${cssUrl(normal)}`;
}




function enhanceItem(e, s) {
  const entry = { ...e },
    slide = { ...s };
  if (itemExtras[entry.id]) {
    slide.extraHTML = extraJoin(
      slide.extraHTML,
      itemExtras[entry.id](entry, slide),
    );
  }
  if (entry.id === "torch") {
    slide.facts = withFacts(slide.facts, [
      "Luz não é só estética: ela também organiza caminho e reduz risco.",
    ]);
  }
  return { entry, slide };
}

function enhanceMob(e, s) {
  const entry = { ...e },
    slide = { ...s };
  const fn = mobExtras[entry.id];
  if (fn) {
    slide.extraHTML = extraJoin(slide.extraHTML, fn(entry, slide));
    slide.facts = withFacts(slide.facts, [
      "Onde encontrar, drops e jeito de lidar variam bastante conforme o bioma e a situação.",
    ]);
  }
  return { entry, slide };
}

function enhanceGeneric(e, s) {
  const entry = { ...e },
    slide = { ...s };
  const group = constructionExtras[entry.name]?.[slide.name];
  if (group) slide.extraHTML = extraJoin(slide.extraHTML, group(entry, slide));
  if (
    entry.name === "Fortaleza do Nether" &&
    slide.name === "Fortaleza do Nether"
  ) {
    slide.extraHTML = extraJoin(
      slide.extraHTML,
      chips(
        "Objetivos principais",
        [
          { label: "Blaze rods", img: I("blaze_rod") },
          { label: "Nether wart", img: I("nether_wart") },
          { label: "Wither skeleton", img: E("wither_skeleton") },
          { label: "Baús", img: I("chest") },
        ],
        [
          "Sem blaze rods, você trava a progressão para o End.",
          "Leve blocos para fechar corredores e criar abrigo.",
        ],
      ),
    );
  }
  if (entry.name === "End City" && slide.name === "End City") {
    slide.extraHTML = extraJoin(
      slide.extraHTML,
      chips(
        "Por que explorar",
        [
          { label: "Shulker shell", img: I("shulker_shell") },
          { label: "Élitro possível", img: I("elytra") },
          { label: "Loot encantado", img: I("enchanted_book") },
          { label: "Pérolas para locomoção", img: I("ender_pearl") },
        ],
        [
          "É um dos melhores lugares para loot de fim de jogo.",
          "Cuidado com levitação e queda no vazio.",
        ],
      ),
    );
  }
  if (entry.name === "Vilas" && slide.name?.includes("Vila")) {
    slide.extraHTML = extraJoin(
      slide.extraHTML,
      chips(
        "O que aproveitar",
        [
          { label: "Camas", img: I("red_bed") },
          { label: "Comida", img: I("bread") },
          { label: "Aldeões", img: E("villager") },
          { label: "Golem", img: E("iron_golem") },
        ],
        [
          "Ilumine a vila cedo.",
          "Bloqueie buracos e proteja aldeões antes de depender das trocas.",
        ],
      ),
    );
  }
  return { entry, slide };
}

function fixBlockCardBackgrounds() {
  const backgroundMap = {
    "Tutorial básico": [
      "assets/backgrounds/mine.jpg",
      "assets/backgrounds/craft.jpg",
    ],
    Exploração: [
      "assets/backgrounds/vila1.avif",
      "assets/backgrounds/endcity.webp",
    ],
    Criaturas: [
      "assets/backgrounds/card_criaturas.webp",
      "assets/backgrounds/card_criaturas.webp",
    ],
    Construção: [
      "assets/backgrounds/castelo.jpg",
      "assets/backgrounds/4upd.jpg",
    ],
    Inventário: [
      "assets/backgrounds/card_inventario.png",
      "assets/backgrounds/card_inventario.png",
    ],
    "Mods e shaders": [
      "assets/backgrounds/mods_card.jpg",
      "assets/backgrounds/mods_card.jpg",
    ],
  };
  $$(".block-card").forEach((card) => {
    const title = card.querySelector("h3")?.textContent?.trim();
    const entry = backgroundMap[title];
    if (!entry) return;
    setCardBackground(card, entry[0], entry[1]);
    if (["Inventário", "Criaturas", "Mods e shaders"].includes(title))
      card.classList.add("no-hover");
  });
  const mainGrid = document.querySelector("#tutorial .nav-tile-grid");
  if (mainGrid) {
    mainGrid.classList.remove("cols-4");
    mainGrid.classList.add("cols-3");
  }
}

function imageLooksLandscape(src) {
  const value = String(src || "");
  if (!value) return false;
  if (
    value.includes("/selected/mobs/") ||
    value.includes("/selected/villagers/") ||
    value.includes("/selected/items/")
  )
    return false;
  return (
    value.includes("/backgrounds/") || /\.(jpe?g|webp|avif|png)$/i.test(value)
  );
}

function updateModalLayout() {
  const modal = $("#detail-modal");
  if (!modal || modal.hidden) return;
  const media = $(".modal-media", modal);
  const image = $("#modal-main-img");
  modal.classList.remove(
    "modal-item-tight",
    "modal-mob-balanced",
    "modal-compact",
    "modal-landscape",
    "modal-rich",
  );
  media?.classList.remove("cover");
  if (modalState.entry?.id === "ender-dragon") return;
  const contentText = ($("#modal-content")?.textContent || "").trim();
  const src = image?.getAttribute("src") || "";
  if (modalState.mode === "item") modal.classList.add("modal-item-tight");
  if (modalState.mode === "mob") modal.classList.add("modal-mob-balanced");
  if (modalState.mode === "generic" && imageLooksLandscape(src)) {
    modal.classList.add("modal-landscape");
    media?.classList.add("cover");
  }
  if (contentText.length < 260 && modalState.mode !== "generic")
    modal.classList.add("modal-compact");
  if (contentText.length > 720 || $("#modal-content .detail-panel"))
    modal.classList.add("modal-rich");
}

function init() {
  initLoader();
  initNavSoul();
  fixHeroBackground();
  fixBlockCardBackgrounds();
  initMobile();
  initReveal();
  initTips();
  renderItems();
  renderMobs();
  renderDiscovery("#exploration-grid", explore);
  renderDiscovery("#construction-grid", construction);
  renderExtras();
}

init();
