/* Home: galleria + lightbox, planimetria interattiva, mappa servizi */
const PHOTOS = [
  { n: "10", room: "soggiorno", cap: "Soggiorno luminoso con porte-finestre", wide: true },
  { n: "04", room: "corte", cap: "Corte privata con tavolino e olivo" },
  { n: "07", room: "soggiorno", cap: "Soggiorno con angolo cottura" },
  { n: "14", room: "camera", cap: "Camera matrimoniale" },
  { n: "09", room: "soggiorno", cap: "Zona pranzo e cucina" },
  { n: "03", room: "bagno", cap: "Bagno con box doccia e scaldasalviette" },
  { n: "17", room: "camera", cap: "Camera con scrivania per lavorare", wide: true },
  { n: "05", room: "soggiorno", cap: "Soggiorno con divano e zona pranzo" },
  { n: "01", room: "corte", cap: "Corte privata, accesso dal soggiorno" },
  { n: "06", room: "soggiorno", cap: "Angolo cottura e divano" },
  { n: "15", room: "camera", cap: "Camera, vista verso il bagno" },
  { n: "11", room: "soggiorno", cap: "Tavolo da pranzo e cucina" },
  { n: "16", room: "camera", cap: "Camera con armadio" },
  { n: "13", room: "soggiorno", cap: "Divano letto matrimoniale aperto" },
  { n: "12", room: "soggiorno", cap: "Soggiorno con divano letto aperto" },
  { n: "02", room: "palazzo", cap: "Ingresso del palazzo" },
  { n: "08", room: "palazzo", cap: "Androne condominiale" }
];

const ROOMS = {
  soggiorno: { t: "Soggiorno con angolo cottura", d: "Si entra direttamente in un ambiente luminoso con porte-finestre sulla corte. L'angolo cottura ha piano cottura, cappa, microonde e macchina del caffè a capsule; il tavolo da pranzo ospita quattro persone. Il divano si apre in un letto matrimoniale.", tags: ["Aria condizionata", "Divano letto", "Tavolo per 4"] },
  camera: { t: "Camera matrimoniale", d: "Camera tranquilla con letto matrimoniale, comodini, armadio e una scrivania con sedia: perfetta per chi lavora da remoto. Porta-finestra con inferiata e aria condizionata.", tags: ["Scrivania", "Armadio", "Aria condizionata"] },
  bagno: { t: "Bagno", d: "Bagno con finestra, box doccia, lavabo, sanitari e scaldasalviette.", tags: ["Box doccia", "Finestra", "Scaldasalviette"] },
  corte: { t: "Due corti private", d: "Due spazi esterni a uso esclusivo: una corte con tavolino e sedie all'ombra di un olivo, perfetta per la colazione, e una corte laterale lungo Via Bartolomeo Dusi.", tags: ["Uso esclusivo", "Tavolino", "Verde"] }
};

/* POI verificati su OpenStreetMap (nov 2026) */
const POI = [
  { n: "Carrefour Market", s: "Supermercato · Via Gregorio XI", c: [41.89486, 12.41401], k: "shop" },
  { n: "Fermata Aurelia/Da Rosate", s: "Bus 246 · 246P · 247 → Metro A", c: [41.89436, 12.41632], k: "bus" },
  { n: "Fermata Gregorio XI/Dusi", s: "Bus 546", c: [41.89506, 12.41386], k: "bus" },
  { n: "Ristorante Benvenetto", s: "Ristorante · Via Aurelia", c: [41.89438, 12.41609], k: "food" },
  { n: "Il Postiglione", s: "Ristorante · Via Aurelia", c: [41.89470, 12.41650], k: "food" },
  { n: "Basilica N. S. di Guadalupe", s: "Chiesa · Via Aurelia 675", c: [41.89385, 12.41680], k: "other" },
  { n: "Area giochi", s: "Via Gregorio XI", c: [41.89680, 12.41506], k: "park" },
  { n: "Parco Umberto Lenzini", s: "Parco pubblico", c: [41.89694, 12.41564], k: "park" },
  { n: "Farmacia", s: "Via Ugo da Porta Ravegnana", c: [41.89598, 12.41836], k: "health" },
  { n: "Scuola", s: "Via Gregorio XI", c: [41.89901, 12.41693], k: "other" },
  { n: "Parco Melvin Jones", s: "Parco pubblico", c: [41.88973, 12.41695], k: "park" },
  { n: "Supermercato CTS", s: "Via Raffaele Conforti", c: [41.89357, 12.40830], k: "shop" },
  { n: "Metro A · Cornelia", s: "Capolinea bus 246", c: [41.90347, 12.42525], k: "metro" }
];
const KIND = {
  shop: { c: "#b5542b", i: "🛒" }, bus: { c: "#6b4bb8", i: "🚌" }, food: { c: "#d9a441", i: "🍝" },
  park: { c: "#5d6b3a", i: "🌳" }, health: { c: "#1a9a6c", i: "✚" }, metro: { c: "#e8692b", i: "M" }, other: { c: "#8a8178", i: "•" }
};

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- galleria ---------- */
  const g = document.getElementById("gallery");
  g.innerHTML = PHOTOS.map((p, i) => `<button data-i="${i}" data-room="${p.room}" class="${p.wide ? "wide" : ""}" aria-label="Apri foto: ${p.cap}">
      <img src="media/f${p.n}-s.jpg" srcset="media/f${p.n}-s.jpg 600w, media/f${p.n}.jpg 1600w" sizes="(min-width:1040px) 25vw, (min-width:720px) 33vw, 50vw" alt="${p.cap}" loading="lazy" decoding="async"><span class="cap">${p.cap}</span></button>`).join("");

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
    img.src = `media/f${p.n}.jpg`; img.alt = p.cap;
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
  const pick = (r, scrollToPhotos) => {
    const R = ROOMS[r];
    document.querySelectorAll(".plan-svg [data-room]").forEach(el => el.classList.toggle("active", el.dataset.room === r));
    document.querySelectorAll(".room-tabs .filter").forEach(b => b.setAttribute("aria-pressed", b.dataset.room === r));
    const thumbs = PHOTOS.filter(p => p.room === r).slice(0, 4);
    panel.innerHTML = `<h3>${R.t}</h3><p class="muted">${R.d}</p>
      <ul class="chips" style="margin:0 0 16px">${R.tags.map(t => `<li style="background:var(--accent-soft);border-color:transparent;color:var(--accent)">${t}</li>`).join("")}</ul>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">${thumbs.map(p => `<img src="media/f${p.n}-s.jpg" alt="${p.cap}" style="border-radius:8px;aspect-ratio:1;object-fit:cover" loading="lazy">`).join("")}</div>
      <button class="btn btn-ghost" style="margin-top:16px" data-go="${r}">Vedi tutte le foto di questo ambiente →</button>`;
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
    [200, 500].forEach(r => L.circle(H, { radius: r, color: "#b5542b", weight: 1, dashArray: "4 6", fill: r === 200, fillOpacity: 0.04 }).addTo(map)
      .bindTooltip(r + " m", { permanent: true, direction: "top", className: "", offset: [0, 0] }).openTooltip([H[0] + r / 111000, H[1]]));
    rows.forEach(p => {
      const k = KIND[p.k];
      p.m = L.marker(p.c, { icon: L.divIcon({ className: "", html: `<div class="pin-poi" style="background:${k.c}">${k.i}</div>`, iconSize: [28, 28], iconAnchor: [14, 14] }) })
        .addTo(map).bindPopup(`<b>${p.n}</b><br>${p.s}<br>${fmtM(p.d)} · ${walkMin(p.d)} min a piedi`);
    });
    window._poiMap = map;
  }
  list.innerHTML = rows.map((p, i) => `<li tabindex="0" data-i="${i}"><span class="poi-ico" style="background:${KIND[p.k].c}">${KIND[p.k].i}</span><span><b>${p.n}</b><br><span class="small muted">${p.s}</span></span><span class="poi-dist">${fmtM(p.d)}<small>${walkMin(p.d)} min a piedi</small></span></li>`).join("")
    + `<li style="cursor:default"><span class="poi-ico" style="background:#1d3f7a">🛡️</span><span><b>Commissariato di P.S. Aurelio</b><br><span class="small muted">Via Aurelia 660</span></span><span class="poi-dist">a pochi passi</span></li>`;
  list.addEventListener("click", e => {
    const li = e.target.closest("li[data-i]"); if (!li || !window._poiMap) return;
    const p = rows[+li.dataset.i];
    window._poiMap.flyTo(p.c, 17, { duration: 0.6 }); p.m.openPopup();
    if (window.innerWidth < 960) document.getElementById("map").scrollIntoView({ block: "center" });
  });
  list.addEventListener("keydown", e => { if (e.key === "Enter") e.target.click(); });
});
