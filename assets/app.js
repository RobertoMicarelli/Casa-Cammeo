/* Home: galleria + lightbox, planimetria interattiva, mappa servizi (IT / EN) */
const PHOTOS = [
  { n: "10", room: "soggiorno", cap: t("Soggiorno luminoso con porte-finestre", "Bright living room with French doors"), wide: true },
  { n: "04", room: "corte", cap: t("Corte privata con tavolino e olivo", "Private patio with bistro table and olive tree") },
  { n: "07", room: "soggiorno", cap: t("Soggiorno con angolo cottura", "Living room with kitchenette") },
  { n: "14", room: "camera", cap: t("Camera matrimoniale", "Bedroom with double bed") },
  { n: "09", room: "soggiorno", cap: t("Zona pranzo e cucina", "Dining area and kitchenette") },
  { n: "03", room: "bagno", cap: t("Bagno con box doccia e scaldasalviette", "Bathroom with shower and heated towel rail") },
  { n: "17", room: "camera", cap: t("Camera con scrivania per lavorare", "Bedroom with a work desk"), wide: true },
  { n: "05", room: "soggiorno", cap: t("Soggiorno con divano e zona pranzo", "Living room with sofa and dining area") },
  { n: "01", room: "corte", cap: t("Corte privata, accesso dal soggiorno", "Private patio, right off the living room") },
  { n: "06", room: "soggiorno", cap: t("Angolo cottura e divano", "Kitchenette and sofa") },
  { n: "15", room: "camera", cap: t("Camera, vista verso il bagno", "Bedroom, looking toward the bathroom") },
  { n: "11", room: "soggiorno", cap: t("Tavolo da pranzo e cucina", "Dining table and kitchenette") },
  { n: "16", room: "camera", cap: t("Camera con armadio", "Bedroom with wardrobe") },
  { n: "13", room: "soggiorno", cap: t("Divano letto matrimoniale aperto", "Double sofa bed, opened up") },
  { n: "12", room: "soggiorno", cap: t("Soggiorno con divano letto aperto", "Living room with the sofa bed out") },
  { n: "02", room: "palazzo", cap: t("Ingresso del palazzo", "Building entrance") },
  { n: "08", room: "palazzo", cap: t("Androne condominiale", "Building lobby") }
];

const ROOMS = {
  soggiorno: {
    t: t("Soggiorno con angolo cottura", "Living room & kitchenette"),
    d: t("Si entra direttamente in un ambiente luminoso con porte-finestre sulla corte. L'angolo cottura ha piano cottura, cappa, microonde e macchina del caffè a capsule; il tavolo da pranzo ospita quattro persone. Il divano si apre in un letto matrimoniale.",
         "You walk straight into a bright, open space with French doors onto the patio. The kitchenette has a stovetop, range hood, microwave and a capsule coffee machine, and the dining table seats four. The sofa pulls out into a double bed."),
    tags: t(["Aria condizionata", "Divano letto", "Tavolo per 4"], ["Air conditioning", "Sofa bed", "Seats 4"])
  },
  camera: {
    t: t("Camera matrimoniale", "Bedroom"),
    d: t("Camera tranquilla con letto matrimoniale, comodini, armadio e una scrivania con sedia: perfetta per chi lavora da remoto. Porta-finestra con inferiata e aria condizionata.",
         "A quiet bedroom with a double bed, nightstands, a wardrobe and a desk with a chair, so working remotely is easy. French door with security bars, plus air conditioning."),
    tags: t(["Scrivania", "Armadio", "Aria condizionata"], ["Work desk", "Wardrobe", "Air conditioning"])
  },
  bagno: {
    t: t("Bagno", "Bathroom"),
    d: t("Bagno con finestra, box doccia, lavabo, sanitari e scaldasalviette.",
         "Bathroom with a window, shower, sink, toilet and a heated towel rail."),
    tags: t(["Box doccia", "Finestra", "Scaldasalviette"], ["Shower", "Window", "Heated towel rail"])
  },
  corte: {
    t: t("Due corti private", "Two private patios"),
    d: t("Due spazi esterni a uso esclusivo: una corte con tavolino e sedie all'ombra di un olivo, perfetta per la colazione, e una corte laterale lungo Via Bartolomeo Dusi.",
         "Two outdoor spaces that are yours alone: one with a little table and chairs in the shade of an olive tree (perfect for breakfast), and a second, narrower one along the side of the building."),
    tags: t(["Uso esclusivo", "Tavolino", "Verde"], ["Just for you", "Bistro table", "Greenery"])
  }
};

/* POI verificati su OpenStreetMap (nov 2026) */
const POI = [
  { n: "Carrefour Market", s: t("Supermercato · Via Gregorio XI", "Supermarket · Via Gregorio XI"), c: [41.89486, 12.41401], k: "shop" },
  { n: t("Fermata Aurelia/Da Rosate", "Bus stop Aurelia/Da Rosate"), s: t("Bus 246 · 246P · 247 → Metro A", "Buses 246 · 246P · 247 → Metro Line A"), c: [41.89436, 12.41632], k: "bus" },
  { n: t("Fermata Gregorio XI/Dusi", "Bus stop Gregorio XI/Dusi"), s: "Bus 546", c: [41.89506, 12.41386], k: "bus" },
  { n: "Ristorante Benvenetto", s: t("Ristorante · Via Aurelia", "Restaurant · Via Aurelia"), c: [41.89438, 12.41609], k: "food" },
  { n: "Il Postiglione", s: t("Ristorante · Via Aurelia", "Restaurant · Via Aurelia"), c: [41.89470, 12.41650], k: "food" },
  { n: t("Basilica N. S. di Guadalupe", "Our Lady of Guadalupe Basilica"), s: t("Chiesa · Via Aurelia 675", "Church · Via Aurelia 675"), c: [41.89385, 12.41680], k: "other" },
  { n: t("Area giochi", "Playground"), s: "Via Gregorio XI", c: [41.89680, 12.41506], k: "park" },
  { n: "Parco Umberto Lenzini", s: t("Parco pubblico", "Public park"), c: [41.89694, 12.41564], k: "park" },
  { n: t("Farmacia", "Pharmacy"), s: "Via Ugo da Porta Ravegnana", c: [41.89598, 12.41836], k: "health" },
  { n: t("Scuola", "School"), s: "Via Gregorio XI", c: [41.89901, 12.41693], k: "other" },
  { n: "Parco Melvin Jones", s: t("Parco pubblico", "Public park"), c: [41.88973, 12.41695], k: "park" },
  { n: t("Supermercato CTS", "CTS supermarket"), s: "Via Raffaele Conforti", c: [41.89357, 12.40830], k: "shop" },
  { n: "Metro A · Cornelia", s: t("Capolinea bus 246", "End of the line for bus 246"), c: [41.90347, 12.42525], k: "metro" }
];
const KIND = {
  shop: { c: "#b5542b", i: "🛒" }, bus: { c: "#6b4bb8", i: "🚌" }, food: { c: "#d9a441", i: "🍝" },
  park: { c: "#5d6b3a", i: "🌳" }, health: { c: "#1a9a6c", i: "✚" }, metro: { c: "#e8692b", i: "M" }, other: { c: "#8a8178", i: "•" }
};
const MEDIA = BASE + "media/";

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- galleria ---------- */
  const g = document.getElementById("gallery");
  g.innerHTML = PHOTOS.map((p, i) => `<button data-i="${i}" data-room="${p.room}" class="${p.wide ? "wide" : ""}" aria-label="${t("Apri foto", "Open photo")}: ${p.cap}">
      <img src="${MEDIA}f${p.n}-s.jpg" srcset="${MEDIA}f${p.n}-s.jpg 600w, ${MEDIA}f${p.n}.jpg 1600w" sizes="(min-width:1040px) 25vw, (min-width:720px) 33vw, 50vw" alt="${p.cap}" loading="lazy" decoding="async"><span class="cap">${p.cap}</span></button>`).join("");

  let visible = PHOTOS.map((_, i) => i), cur = 0;
  const setFilter = f => {
    document.querySelectorAll("#foto .filter").forEach(b => b.setAttribute("aria-pressed", b.dataset.f === f));
    visible = [];
    g.querySelectorAll("button").forEach(b => {
      const show = f === "all" || b.dataset.room === f;
      b.classList.toggle("hidden", !show);
      if (show) visible.push(+b.dataset.i);
    });
  };
  document.querySelectorAll("#foto .filter").forEach(b => b.addEventListener("click", () => setFilter(b.dataset.f)));

  const lb = document.getElementById("lightbox"), img = document.getElementById("lbImg");
  const show = k => {
    cur = (k + visible.length) % visible.length;
    const p = PHOTOS[visible[cur]];
    img.src = `${MEDIA}f${p.n}.jpg`; img.alt = p.cap;
    document.getElementById("lbCap").textContent = p.cap;
    document.getElementById("lbCount").textContent = `${cur + 1} / ${visible.length}`;
  };
  g.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; show(visible.indexOf(+b.dataset.i)); lb.showModal(); });
  document.getElementById("lbClose").onclick = () => lb.close();
  document.getElementById("lbPrev").onclick = () => show(cur - 1);
  document.getElementById("lbNext").onclick = () => show(cur + 1);
  lb.addEventListener("keydown", e => { if (e.key === "ArrowLeft") show(cur - 1); if (e.key === "ArrowRight") show(cur + 1); });
  lb.addEventListener("click", e => { if (e.target.id === "lbStage") lb.close(); });
  let x0 = null;
  lb.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 45) show(cur + (dx < 0 ? 1 : -1)); x0 = null; });

  /* ---------- planimetria ---------- */
  const panel = document.getElementById("roomPanel");
  const pick = r => {
    const R = ROOMS[r];
    document.querySelectorAll(".plan-svg [data-room]").forEach(el => el.classList.toggle("active", el.dataset.room === r));
    document.querySelectorAll(".room-tabs .filter").forEach(b => b.setAttribute("aria-pressed", b.dataset.room === r));
    const thumbs = PHOTOS.filter(p => p.room === r).slice(0, 4);
    panel.innerHTML = `<h3>${R.t}</h3><p class="muted">${R.d}</p>
      <ul class="chips" style="margin:0 0 16px">${R.tags.map(x => `<li style="background:var(--accent-soft);border-color:transparent;color:var(--accent)">${x}</li>`).join("")}</ul>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">${thumbs.map(p => `<img src="${MEDIA}f${p.n}-s.jpg" alt="${p.cap}" style="border-radius:8px;aspect-ratio:1;object-fit:cover" loading="lazy">`).join("")}</div>
      <button class="btn btn-ghost" style="margin-top:16px" data-go="${r}">${t("Vedi tutte le foto di questo ambiente →", "See all photos of this room →")}</button>`;
    panel.querySelector("[data-go]").onclick = () => { setFilter(r); document.getElementById("foto").scrollIntoView(); };
  };
  document.querySelectorAll(".plan-svg [data-room]").forEach(el => {
    el.addEventListener("click", () => pick(el.dataset.room));
    el.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(el.dataset.room); } });
  });
  document.querySelectorAll(".room-tabs .filter").forEach(b => b.addEventListener("click", () => pick(b.dataset.room)));
  pick("soggiorno");

  /* ---------- mappa servizi ---------- */
  const H = [HOME.lat, HOME.lng];
  const list = document.getElementById("poiList");
  const rows = POI.map(p => ({ ...p, d: distM(H, p.c) })).sort((a, b) => a.d - b.d);
  if (window.L) {
    const map = L.map("map", { scrollWheelZoom: false }).setView([41.8955, 12.4165], 16);
    baseTiles(map);
    L.marker(H, { icon: homeIcon(), zIndexOffset: 1000 }).addTo(map).bindPopup(`<b>Casa Cammeo</b><br>${HOME.addr}`);
    [200, 500].forEach(r => L.circle(H, { radius: r, color: "#b5542b", weight: 1, dashArray: "4 6", fill: r === 200, fillOpacity: 0.04 }).addTo(map));
    rows.forEach(p => {
      const k = KIND[p.k];
      p.m = L.marker(p.c, { icon: L.divIcon({ className: "", html: `<div class="pin-poi" style="background:${k.c}">${k.i}</div>`, iconSize: [28, 28], iconAnchor: [14, 14] }) })
        .addTo(map).bindPopup(`<b>${p.n}</b><br>${p.s}<br>${fmtM(p.d)} · ${walkTxt(p.d)}`);
    });
    window._poiMap = map;
  }
  list.innerHTML = rows.map((p, i) => `<li tabindex="0" data-i="${i}"><span class="poi-ico" style="background:${KIND[p.k].c}">${KIND[p.k].i}</span><span><b>${p.n}</b><br><span class="small muted">${p.s}</span></span><span class="poi-dist">${fmtM(p.d)}<small>${walkTxt(p.d)}</small></span></li>`).join("")
    + `<li style="cursor:default"><span class="poi-ico" style="background:#1d3f7a">🛡️</span><span><b>${t("Commissariato di P.S. Aurelio", "Aurelio Police Station (Polizia di Stato)")}</b><br><span class="small muted">Via Aurelia 660</span></span><span class="poi-dist">${t("a pochi passi", "steps away")}</span></li>`;
  list.addEventListener("click", e => {
    const li = e.target.closest("li[data-i]"); if (!li || !window._poiMap) return;
    const p = rows[+li.dataset.i];
    window._poiMap.flyTo(p.c, 17, { duration: 0.6 }); p.m.openPopup();
    if (window.innerWidth < 960) document.getElementById("map").scrollIntoView({ block: "center" });
  });
  list.addEventListener("keydown", e => { if (e.key === "Enter") e.target.click(); });
});
