/* Parti condivise tra le pagine: header, menu, animazioni, contatti, utilità geo */
window.HOME = { lat: 41.89450, lng: 12.41505, label: "Casa Cammeo", addr: "Via Federico Cammeo 13, 00167 Roma" };
/* Lingua dalla pagina (<html lang>) e percorso base (le pagine in /en/ usano data-base="../") */
window.LANG = (document.documentElement.lang || "it").slice(0, 2) === "en" ? "en" : "it";
window.BASE = document.documentElement.dataset.base || "";
window.t = function (it, en) { return LANG === "en" ? en : it; };

window.distM = function (a, b) {
  const R = 6371000, r = Math.PI / 180;
  const dLat = (b[0] - a[0]) * r, dLng = (b[1] - a[1]) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
};
/* minuti a piedi: linea d'aria × 1,25 (percorso reale) a 80 m/min */
window.walkMin = function (m) { return Math.max(1, Math.round((m * 1.25) / 80)); };
window.fmtM = function (m) {
  if (LANG === "en") return m < 1000 ? Math.round(m / 10) * 10 + " m (" + Math.round(m * 3.281 / 10) * 10 + " ft)" : (m / 1000).toFixed(1) + " km (" + (m / 1609).toFixed(1) + " mi)";
  return m < 1000 ? Math.round(m / 10) * 10 + " m" : (m / 1000).toFixed(1).replace(".", ",") + " km";
};
window.walkTxt = function (m) { return walkMin(m) + t(" min a piedi", "-min walk"); };

window.baseTiles = function (map) {
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    maxZoom: 19
  }).addTo(map);
};
window.homeIcon = function () {
  return L.divIcon({ className: "", html: '<div class="pin-home"><span>⌂</span></div>', iconSize: [44, 44], iconAnchor: [22, 44], popupAnchor: [0, -40] });
};

document.addEventListener("DOMContentLoaded", function () {
  const header = document.querySelector(".site-header");
  const sticky = document.getElementById("stickyCta");
  const onScroll = () => {
    header && header.classList.toggle("scrolled", window.scrollY > 8);
    sticky && sticky.classList.toggle("show", window.scrollY > window.innerHeight * 0.7);
  };
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  const mb = document.querySelector(".menu-btn"), mm = document.getElementById("mmenu");
  if (mb && mm) {
    mb.addEventListener("click", () => { const o = mm.classList.toggle("open"); mb.setAttribute("aria-expanded", o); });
    mm.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { mm.classList.remove("open"); mb.setAttribute("aria-expanded", false); }));
  }

  const els = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
    els.forEach(el => io.observe(el));
  } else els.forEach(el => el.classList.add("in"));

  /* Contatti: compaiono solo i canali configurati in config.js */
  const box = document.getElementById("contactActions");
  if (box) {
    const c = window.CASA_CONFIG || {};
    const items = [];
    const wa = [].concat(c.whatsapp || []).map(w => typeof w === "string" ? { nome: "", numero: w } : w).filter(w => w.numero);
    wa.forEach(w => items.push(`<a class="btn btn-primary" href="https://wa.me/${encodeURIComponent(w.numero)}?text=${encodeURIComponent(t("Ciao, vorrei informazioni su Casa Cammeo.", "Hi! I'd like some info about Casa Cammeo."))}" target="_blank" rel="noopener"><svg><use href="#i-chat"/></svg>WhatsApp${w.nome ? " " + w.nome : ""}</a>`));
    if (c.email) items.push(`<a class="btn btn-ghost" href="mailto:${c.email}?subject=${encodeURIComponent(t("Disponibilità Casa Cammeo", "Casa Cammeo availability"))}"><svg><use href="#i-mail"/></svg>Email</a>`);
    if (c.telefono) items.push(`<a class="btn btn-ghost" href="tel:${c.telefono.replace(/\s/g, "")}"><svg><use href="#i-phone"/></svg>${c.telefono}</a>`);
    if (c.booking) items.push(`<a class="btn btn-ghost" href="${c.booking}" target="_blank" rel="noopener"><svg><use href="#i-ext"/></svg>${t("Prenota su Booking.com", "Book on Booking.com")}</a>`);
    if (c.airbnb) items.push(`<a class="btn btn-ghost" href="${c.airbnb}" target="_blank" rel="noopener"><svg><use href="#i-ext"/></svg>${t("Vedi su Airbnb", "See it on Airbnb")}</a>`);
    box.innerHTML = items.length ? items.join("") : `<p class="muted">${t("I contatti saranno disponibili a breve.", "Contact details coming soon.")}</p>`;
  }
});
