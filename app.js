// V2 依賴 data.js (LOCATIONS, MEDIA_ITEMS) 與 i18n.js (I18N)

function getSavedLang() {
  try {
    const saved = localStorage.getItem("campus_tour_v2_lang");
    if (saved && I18N[saved]) return saved;
  } catch (e) {}
  return "zh";
}

function saveLang(lang) {
  try {
    localStorage.setItem("campus_tour_v2_lang", lang);
  } catch (e) {}
}

function loadSavedPositions() {
  try {
    const raw = localStorage.getItem("campus_tour_v2_positions");
    if (!raw) return;
    const saved = JSON.parse(raw);
    LOCATIONS.forEach((loc) => {
      if (saved[loc.id] && typeof saved[loc.id].x === "number" && typeof saved[loc.id].y === "number") {
        loc.mapPos = saved[loc.id];
      }
    });
  } catch (e) {}
}

function savePositions() {
  try {
    const map = {};
    LOCATIONS.forEach((loc) => {
      map[loc.id] = loc.mapPos;
    });
    localStorage.setItem("campus_tour_v2_positions", JSON.stringify(map));
  } catch (e) {}
}

loadSavedPositions();

const state = {
  lang: getSavedLang(),
  activeZone: LOCATIONS[0].id,
  activeType: "all",
  search: "",
  selectedMapZone: LOCATIONS[0].id,
  adjustMode: false
};

const els = {
  mapSchematic: document.getElementById("mapSchematic"),
  planOverlayToggle: document.getElementById("planOverlayToggle"),
  planOverlayImg: document.getElementById("planOverlayImg"),
  adjustPinsToggle: document.getElementById("adjustPinsToggle"),
  copyPosBtn: document.getElementById("copyPosBtn"),
  zonePreview: document.getElementById("zonePreview"),
  syncedBadge: document.getElementById("syncedBadge"),
  zoneTabs: document.getElementById("zoneTabs"),
  typeSelect: document.getElementById("typeSelect"),
  searchInput: document.getElementById("searchInput"),
  resultsMeta: document.getElementById("resultsMeta"),
  mediaGrid: document.getElementById("mediaGrid"),
  modal: document.getElementById("mediaModal"),
  modalTitle: document.getElementById("modalTitle"),
  modalMedia: document.getElementById("modalMedia"),
  modalMeta: document.getElementById("modalMeta"),
  modalClose: document.getElementById("modalClose")
};

function t() {
  return I18N[state.lang] || I18N.zh;
}

function getLocationById(id) {
  return LOCATIONS.find((z) => z.id === id);
}

function zText(field) {
  if (!field) return "";
  return field[state.lang] || field.zh || "";
}

function selectLocation(locationId, scrollToGallery = false) {
  state.selectedMapZone = locationId;
  state.activeZone = locationId;
  renderMapHotspots();
  renderZoneSidebar(locationId);
  renderZoneTabs();
  renderMediaGrid();
  if (scrollToGallery) {
    document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" });
  }
}

function applyTranslations() {
  const dict = t();
  document.documentElement.lang = dict.htmlLang;
  document.title = dict.pageTitle;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (typeof dict[key] === "string") {
      el.textContent = dict[key];
    }
  });

  els.searchInput.placeholder = dict.searchPlaceholder;

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === state.lang);
  });

  renderMapHotspots();
  renderZoneSidebar(state.selectedMapZone);
  renderZoneTabs();
  renderMediaGrid();
}

function renderMapHotspots() {
  const existing = els.mapSchematic.querySelectorAll(".hotspot");
  existing.forEach((node) => node.remove());

  LOCATIONS.forEach((loc) => {
    const btn = document.createElement("button");
    btn.className = `hotspot ${state.selectedMapZone === loc.id ? "active" : ""} ${state.adjustMode ? "dragging-mode" : ""}`;
    btn.style.left = `${loc.mapPos.x}%`;
    btn.style.top = `${loc.mapPos.y}%`;
    btn.style.setProperty("--zone-color", loc.color);
    btn.type = "button";
    btn.innerHTML = `<span class="hotspot-pulse"></span><span>${loc.icon} ${zText(loc.shortName)}</span>`;

    if (state.adjustMode) {
      btn.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        btn.setPointerCapture(e.pointerId);
        const onMove = (ev) => {
          const rect = els.mapSchematic.getBoundingClientRect();
          const x = Math.max(3, Math.min(97, Math.round(((ev.clientX - rect.left) / rect.width) * 1000) / 10));
          const y = Math.max(3, Math.min(97, Math.round(((ev.clientY - rect.top) / rect.height) * 1000) / 10));
          loc.mapPos = { x, y };
          btn.style.left = `${x}%`;
          btn.style.top = `${y}%`;
        };
        const onUp = () => {
          btn.removeEventListener("pointermove", onMove);
          btn.removeEventListener("pointerup", onUp);
          savePositions();
        };
        btn.addEventListener("pointermove", onMove);
        btn.addEventListener("pointerup", onUp);
      });
    } else {
      btn.addEventListener("click", () => {
        // 點擊地圖位置時，同步更新右側預覽與下方圖庫
        selectLocation(loc.id, false);
      });
    }
    els.mapSchematic.appendChild(btn);
  });
}

function renderZoneSidebar(locId) {
  const dict = t();
  const loc = getLocationById(locId) || LOCATIONS[0];
  const locItems = MEDIA_ITEMS.filter((item) => item.zone === loc.id);
  const images = locItems.filter((item) => item.type === "image");
  const videos = locItems.filter((item) => item.type === "video");
  const thumbs = images.slice(0, 3);

  els.zonePreview.innerHTML = `
    <div class="zone-preview-card">
      <h3><span>${loc.icon}</span><span>${zText(loc.name)}</span></h3>
      <p>${zText(loc.description)}</p>
      <p style="font-weight:600; color: var(--primary); font-size:0.88rem;">
        ${dict.zoneStats(images.length, videos.length)}
      </p>
      <div class="zone-mini-grid">
        ${thumbs
          .map(
            (item) => `
          <img src="${getThumbUrl(item.id, 400)}" alt="${item.name}" loading="lazy" data-open-id="${item.id}" />
        `
          )
          .join("")}
      </div>
      <button class="btn-primary" type="button" id="jumpToZoneBtn">
        ${dict.jumpToZone(locItems.length)}
      </button>
    </div>
  `;

  els.zonePreview.querySelectorAll("[data-open-id]").forEach((img) => {
    img.addEventListener("click", () => {
      const item = MEDIA_ITEMS.find((m) => m.id === img.dataset.openId);
      if (item) openModal(item);
    });
  });

  document.getElementById("jumpToZoneBtn")?.addEventListener("click", () => {
    selectLocation(loc.id, true);
  });
}

function renderZoneTabs() {
  const dict = t();
  const allBtn = `
    <button class="tab-btn ${state.activeZone === "all" ? "active" : ""}" data-zone="all" type="button">
      ${dict.allTab(MEDIA_ITEMS.length)}
    </button>
  `;
  const locBtns = LOCATIONS.map((loc) => {
    const count = MEDIA_ITEMS.filter((m) => m.zone === loc.id).length;
    return `
      <button class="tab-btn ${state.activeZone === loc.id ? "active" : ""}" data-zone="${loc.id}" type="button">
        ${loc.icon} ${zText(loc.shortName)} (${count})
      </button>
    `;
  }).join("");

  els.zoneTabs.innerHTML = allBtn + locBtns;
  els.zoneTabs.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const zoneId = btn.dataset.zone;
      state.activeZone = zoneId;
      if (zoneId !== "all") {
        state.selectedMapZone = zoneId;
        renderMapHotspots();
        renderZoneSidebar(zoneId);
      }
      renderZoneTabs();
      renderMediaGrid();
    });
  });
}

function getFilteredItems() {
  const q = state.search.trim().toLowerCase();
  return MEDIA_ITEMS.filter((item) => {
    if (state.activeZone !== "all" && item.zone !== state.activeZone) return false;
    if (state.activeType !== "all" && item.type !== state.activeType) return false;
    if (q && !item.name.toLowerCase().includes(q)) return false;
    return true;
  });
}

function renderMediaGrid() {
  const dict = t();
  const items = getFilteredItems();
  const imgCount = items.filter((i) => i.type === "image").length;
  const vidCount = items.filter((i) => i.type === "video").length;
  els.resultsMeta.textContent = dict.resultsMeta(items.length, imgCount, vidCount);

  if (state.activeZone !== "all") {
    const loc = getLocationById(state.activeZone);
    if (loc) {
      els.syncedBadge.style.display = "inline-flex";
      els.syncedBadge.textContent = `${loc.icon} ${dict.syncedBadge(zText(loc.name))}`;
    }
  } else {
    els.syncedBadge.style.display = "none";
  }

  if (items.length === 0) {
    els.mediaGrid.innerHTML = `<p style="color:var(--text-muted); padding:2rem 0;">${dict.emptyMsg}</p>`;
    return;
  }

  els.mediaGrid.innerHTML = items
    .map((item) => {
      const loc = getLocationById(item.zone);
      const isVideo = item.type === "video";
      return `
        <article class="media-card" data-id="${item.id}">
          <div class="thumb-wrap">
            <img src="${getThumbUrl(item.id, 600)}" alt="${item.name}" loading="lazy" />
            <span class="badge-type ${isVideo ? "video" : ""}">${isVideo ? dict.badgeVideo : dict.badgePhoto}</span>
            ${isVideo ? `<div class="play-overlay"><div class="play-circle">▶</div></div>` : ""}
          </div>
          <div class="card-body">
            <div class="card-title" title="${item.name}">${item.name}</div>
            <div class="card-meta">
              <span>${loc ? zText(loc.shortName) : ""}</span>
              <span>${item.size}</span>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  els.mediaGrid.querySelectorAll(".media-card").forEach((card) => {
    card.addEventListener("click", () => {
      const item = MEDIA_ITEMS.find((m) => m.id === card.dataset.id);
      if (item) openModal(item);
    });
  });
}

function openModal(item) {
  const dict = t();
  const loc = getLocationById(item.zone);
  els.modalTitle.textContent = item.name;
  els.modalMeta.textContent = dict.modalMeta(loc ? zText(loc.name) : "", item.size);

  if (item.type === "video") {
    els.modalMedia.innerHTML = `<iframe src="${getPreviewUrl(item.id)}" allow="autoplay; fullscreen" allowfullscreen></iframe>`;
  } else {
    els.modalMedia.innerHTML = `<img src="${getThumbUrl(item.id, 1600)}" alt="${item.name}" />`;
  }

  els.modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  els.modal.classList.remove("open");
  els.modalMedia.innerHTML = "";
  document.body.style.overflow = "";
}

function init() {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextLang = btn.dataset.lang;
      if (nextLang && I18N[nextLang]) {
        state.lang = nextLang;
        saveLang(nextLang);
        applyTranslations();
      }
    });
  });

  els.planOverlayToggle?.addEventListener("change", (e) => {
    els.planOverlayImg?.classList.toggle("visible", e.target.checked);
  });

  els.adjustPinsToggle?.addEventListener("change", (e) => {
    state.adjustMode = e.target.checked;
    if (els.copyPosBtn) {
      els.copyPosBtn.style.display = state.adjustMode ? "inline-flex" : "none";
    }
    renderMapHotspots();
  });

  els.copyPosBtn?.addEventListener("click", async () => {
    const coords = {};
    LOCATIONS.forEach((loc) => {
      coords[loc.id] = loc.mapPos;
    });
    const text = JSON.stringify(coords, null, 2);
    try {
      await navigator.clipboard.writeText(text);
      const orig = t().copyPosBtn;
      els.copyPosBtn.textContent = t().copyPosDone;
      setTimeout(() => {
        els.copyPosBtn.textContent = orig;
      }, 1800);
    } catch (err) {
      prompt("複製以下座標 JSON：", text);
    }
  });

  applyTranslations();

  els.typeSelect.addEventListener("change", (e) => {
    state.activeType = e.target.value;
    renderMediaGrid();
  });

  els.searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderMediaGrid();
  });

  els.modalClose.addEventListener("click", closeModal);
  els.modal.addEventListener("click", (e) => {
    if (e.target === els.modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && els.modal.classList.contains("open")) {
      closeModal();
    }
  });
}

init();
