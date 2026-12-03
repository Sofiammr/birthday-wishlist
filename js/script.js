"use strict";

const search = document.querySelector("#gift-search");
const navigation = document.querySelector("#category-nav");
const categoryList = document.querySelector("#category-list");
const status = document.querySelector("#catalog-status");
const giftTemplate = document.querySelector("#gift-template");

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function normalize(text) {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase("es");
}

function webUrl(value) {
  if (!value) return "";
  try {
    const url = new URL(value, document.baseURI);
    return ["http:", "https:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}

function createGift(gift, headingLevel) {
  const column = element("div", "col");
  const card = giftTemplate.content.cloneNode(true);
  const image = card.querySelector("img");
  const source = webUrl(gift.image);
  if (source) {
    image.alt = gift.imageAlt ?? "";
    image.addEventListener("error", () => image.remove(), { once: true });
    image.src = source;
  } else {
    image.remove();
  }

  card.querySelector(".card-title").replaceWith(element(headingLevel, "card-title h5", gift.name));
  card.querySelector(".card-text").textContent = gift.description ?? "";
  const link = card.querySelector("a");
  const href = webUrl(gift.url);
  if (href) link.href = href;
  else link.remove();
  column.append(card);
  return column;
}

function groupGifts(gifts) {
  const groups = new Map();
  for (const gift of gifts) {
    const label = gift.group?.trim() || "";
    if (!groups.has(label)) groups.set(label, []);
    groups.get(label).push(gift);
  }
  return groups;
}

function createCategory(category) {
  const details = element("details", "category");
  details.id = category.id;
  const summary = element("summary");
  const icon = element("span", "category-icon", category.icon);
  icon.setAttribute("aria-hidden", "true");
  summary.append(icon, element("span", "", category.name));
  const body = element("div", "category-body");
  details.append(summary, body);

  const link = element("a", "nav-link-pill", category.name);
  link.href = "#" + category.id;

  const entries = [];
  for (const [label, gifts] of groupGifts(category.gifts)) {
    const section = element("div", "gift-group");
    if (label) section.append(element("h3", "h6", label));
    const grid = element("div", "row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-3");
    const cards = gifts.map(gift => {
      const node = createGift(gift, label ? "h4" : "h3");
      const keywords = normalize([gift.name, gift.description, label, category.name].join(" "));
      grid.append(node);
      return { node, keywords };
    });
    section.append(grid);
    body.append(section);
    entries.push({ section, cards });
  }

  if (!entries.length) {
    body.append(element("p", "empty-category", "Todavía no hay regalos en esta categoría."));
  }

  return { details, link, entries, summary };
}

function initCatalog(categories) {
  const views = categories.map(createCategory);
  const hasGifts = categories.some(category => category.gifts.length > 0);
  let previousOpen = null;
  let active = null;

  function openFromHash(shouldScroll = false) {
    active?.link.removeAttribute("aria-current");
    active = views.find(view => "#" + view.details.id === location.hash && !view.details.hidden);
    if (!active) return;
    active.details.open = true;
    active.link.setAttribute("aria-current", "location");
    if (shouldScroll) active.details.scrollIntoView();
  }

  for (const view of views) {
    navigation.append(view.link);
    categoryList.append(view.details);
    view.link.addEventListener("click", () => {
      view.details.open = true;
      view.summary.focus({ preventScroll: true });
    });
  }

  navigation.hidden = false;
  search.disabled = false;
  status.textContent = hasGifts ? "" : "Próximamente encontrarás aquí mis ideas de regalo.";
  status.hidden = hasGifts;
  openFromHash(true);
  window.addEventListener("hashchange", () => openFromHash());

  search.addEventListener("input", () => {
    const query = normalize(search.value.trim());
    const terms = query ? query.split(/\s+/) : [];
    if (query && !previousOpen) previousOpen = views.map(view => view.details.open);
    let total = 0;
    for (const [index, view] of views.entries()) {
      let count = 0;
      for (const { section, cards } of view.entries) {
        let groupCount = 0;
        for (const { node, keywords } of cards) {
          const matches = terms.every(term => keywords.includes(term));
          node.hidden = !matches;
          if (matches) groupCount++;
        }
        section.hidden = groupCount === 0;
        count += groupCount;
      }
      total += count;
      view.details.hidden = view.link.hidden = Boolean(query) && count === 0;
      if (query) view.details.open = count > 0;
      else if (previousOpen) view.details.open = previousOpen[index];
    }
    if (!query) previousOpen = null;

    navigation.hidden = Boolean(query) && total === 0;
    status.hidden = !query && hasGifts;
    if (query) {
      status.textContent = total === 0 ? "No se encontraron regalos." :
        total === 1 ? "1 regalo encontrado." : `${total} regalos encontrados.`;
    } else {
      status.textContent = hasGifts ? "" : "Próximamente encontrarás aquí mis ideas de regalo.";
    }
  });
}

async function loadCatalog() {
  try {
    const response = await fetch("./data/gifts.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    initCatalog(data.categories);
  } catch (error) {
    status.textContent = "No se pudo cargar la lista de regalos. Intenta recargar la página.";
    console.error("No se pudo cargar el catálogo", error);
  }
}

loadCatalog();
