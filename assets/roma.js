/* Pagina "Roma da qui": monumenti + itinerario bus 246 → Metro A (→ B) disegnato in mappa */
const STOP = { n: "Aurelia/Da Rosate", c: [41.89436, 12.41632] };
/* Tracciato del bus 246 dalla fermata a Cornelia lungo Via Aurelia (OSRM su dati OpenStreetMap) */
const BUS = [[41.89433,12.41637],[41.89481,12.41706],[41.89511,12.41759],[41.8954,12.41804],[41.89599,12.41898],[41.89642,12.41979],[41.89685,12.42063],[41.89734,12.42164],[41.89775,12.42253],[41.89804,12.42328],[41.89817,12.42368],[41.89834,12.42435],[41.89848,12.42512],[41.89855,12.42585],[41.89858,12.4263],[41.89845,12.42729],[41.89843,12.42774],[41.89851,12.42844],[41.89848,12.42925],[41.89831,12.4299],[41.89853,12.43017],[41.89873,12.42939],[41.89914,12.42917],[41.90004,12.42853],[41.90053,12.42808],[41.90092,12.4276],[41.90164,12.42694],[41.90227,12.42642],[41.90333,12.42568],[41.90347,12.42525]];
const A = [
  ["Cornelia", 41.90347, 12.42525], ["Baldo degli Ubaldi", 41.89903, 12.43358], ["Valle Aurelia", 41.90283, 12.44132],
  ["Cipro", 41.90711, 12.44821], ["Ottaviano", 41.90967, 12.45796], ["Lepanto", 41.91281, 12.46476],
  ["Flaminio", 41.91230, 12.47569], ["Spagna", 41.90679, 12.48101], ["Barberini", 41.90468, 12.48838],
  ["Repubblica", 41.90261, 12.49707], ["Termini", 41.90166, 12.50079]
];
const B = [["Termini", 41.90166, 12.50079], ["Cavour", 41.89476, 12.49334], ["Colosseo", 41.89094, 12.49190]];

const MON = [
  { n: "Musei Vaticani e Cappella Sistina", e: "🖼️", c: [41.90647, 12.45364], to: "Cipro", d: "Le collezioni dei Papi e il Giudizio Universale di Michelangelo.", tip: "In alternativa il bus 247, dalla stessa fermata, arriva direttamente a Cipro." },
  { n: "Basilica e Piazza San Pietro", e: "⛪", c: [41.90223, 12.45651], to: "Ottaviano", d: "Il colonnato del Bernini e la cupola di Michelangelo." },
  { n: "Castel Sant'Angelo", e: "🏰", c: [41.90306, 12.46630], to: "Lepanto", d: "Il mausoleo di Adriano, con terrazza panoramica sul Tevere." },
  { n: "Piazza del Popolo", e: "⛲", c: [41.91078, 12.47637], to: "Flaminio", d: "Le chiese gemelle, l'obelisco e la salita al Pincio." },
  { n: "Piazza di Spagna e Trinità dei Monti", e: "🌸", c: [41.90599, 12.48227], to: "Spagna", d: "La scalinata più famosa del mondo e Via dei Condotti." },
  { n: "Fontana di Trevi", e: "🪙", c: [41.90093, 12.48331], to: "Barberini", d: "La moneta nella fontana, per tornare a Roma." },
  { n: "Pantheon", e: "🏛️", c: [41.89861, 12.47687], to: "Spagna", d: "Il tempio con la cupola in calcestruzzo più grande dell'antichità." },
  { n: "Piazza Navona", e: "🎨", c: [41.89921, 12.47306], to: "Spagna", d: "La Fontana dei Quattro Fiumi e il Borromini." },
  { n: "Galleria Borghese", e: "🗿", c: [41.91420, 12.49210], to: "Barberini", d: "Bernini e Caravaggio nel cuore di Villa Borghese (su prenotazione)." },
  { n: "Colosseo", e: "🏟️", c: [41.89021, 12.49223], to: "Colosseo", d: "L'Anfiteatro Flavio, simbolo di Roma nel mondo." },
  { n: "Foro Romano e Palatino", e: "🏺", c: [41.89246, 12.48532], to: "Colosseo", d: "Il cuore politico e religioso della Roma antica." }
];

const W = { wait: 5, bus: 8, access: 3, perStop: 2, transfer: 5 };
const idx = name => A.findIndex(s => s[0] === name);

function plan(m) {
  const legs = [], geo = [];
  const w1 = walkMin(distM([HOME.lat, HOME.lng], STOP.c));
  legs.push({ k: "walk", t: `A piedi fino alla fermata ${STOP.n}`, s: fmtM(distM([HOME.lat, HOME.lng], STOP.c)), m: w1 });
  geo.push({ k: "walk", p: [[HOME.lat, HOME.lng], STOP.c] });
  legs.push({ k: "bus", t: "Bus 246 direzione Cornelia", s: "Capolinea Cornelia (Metro A) · attesa media inclusa", m: W.wait + W.bus });
  geo.push({ k: "bus", p: BUS });
  let end;
  if (m.to === "Colosseo") {
    const n = A.length - 1;
    legs.push({ k: "A", t: "Metro A direzione Anagnina", s: `${n} fermate fino a Termini`, m: W.access + n * W.perStop });
    legs.push({ k: "B", t: "Metro B direzione Laurentina", s: "2 fermate fino a Colosseo · cambio a Termini", m: W.transfer + 2 * W.perStop });
    geo.push({ k: "A", p: A.map(s => [s[1], s[2]]) });
    geo.push({ k: "B", p: B.map(s => [s[1], s[2]]) });
    end = B[2];
  } else {
    const n = idx(m.to);
    legs.push({ k: "A", t: "Metro A direzione Anagnina", s: `${n} ${n === 1 ? "fermata" : "fermate"} fino a ${m.to}`, m: W.access + n * W.perStop });
    geo.push({ k: "A", p: A.slice(0, n + 1).map(s => [s[1], s[2]]) });
    end = A[n];
  }
  const dEnd = distM([end[1], end[2]], m.c);
  legs.push({ k: "walk", t: `A piedi fino a ${m.n}`, s: fmtM(dEnd), m: walkMin(dEnd) });
  geo.push({ k: "walk", p: [[end[1], end[2]], m.c] });
  const tot = legs.reduce((a, l) => a + l.m, 0);
  return { legs, geo, tot, round: Math.round(tot / 5) * 5, stations: geo.filter(g => g.k === "A" || g.k === "B") };
}

const gmaps = m => "https://www.google.com/maps/dir/?api=1&travelmode=transit&origin=" + encodeURIComponent(HOME.addr) + "&destination=" + encodeURIComponent(m.n + ", Roma");
const STYLE = {
  walk: { color: "#8a8178", weight: 4, dashArray: "2 8", lineCap: "round" },
  bus: { color: "#6b4bb8", weight: 6, opacity: 0.9 },
  A: { color: "#e8692b", weight: 7, opacity: 0.95 },
  B: { color: "#1d5fb5", weight: 7, opacity: 0.95 }
};
const ICO = { walk: "🚶", bus: "246", A: "A", B: "B" };

document.addEventListener("DOMContentLoaded", () => {
  const list = document.getElementById("monList"), box = document.getElementById("itin");
  const plans = MON.map(plan);
  list.innerHTML = MON.map((m, i) => `<li><button class="mon" data-i="${i}" aria-pressed="false">
      <span class="thumb" aria-hidden="true">${m.e}</span>
      <span><h3>${m.n}</h3><p>${m.d}</p></span>
      <span class="time">~${plans[i].round}′<small>con i mezzi</small></span></button></li>`).join("");

  let map = null, route = null, monMarkers = [];
  if (window.L) {
    map = L.map("romaMap", { zoomControl: true }).setView([41.9005, 12.455], 13);
    baseTiles(map);
    L.marker([HOME.lat, HOME.lng], { icon: homeIcon(), zIndexOffset: 1000 }).addTo(map).bindPopup(`<b>Casa Cammeo</b><br>${HOME.addr}`);
    /* rete metro di sfondo */
    L.polyline(A.map(s => [s[1], s[2]]), { color: "#e8692b", weight: 3, opacity: 0.25 }).addTo(map);
    L.polyline(B.map(s => [s[1], s[2]]), { color: "#1d5fb5", weight: 3, opacity: 0.25 }).addTo(map);
    monMarkers = MON.map((m, i) => L.marker(m.c, { icon: L.divIcon({ className: "", html: `<div class="pin-poi" style="background:#1f1b16;width:34px;height:34px;font-size:17px">${m.e}</div>`, iconSize: [34, 34], iconAnchor: [17, 17] }) })
      .addTo(map).bindTooltip(m.n, { direction: "top", offset: [0, -14] }).on("click", () => select(i)));
  }

  function select(i, initial) {
    const m = MON[i], p = plans[i];
    list.querySelectorAll(".mon").forEach(b => b.setAttribute("aria-pressed", +b.dataset.i === i));
    box.innerHTML = `<div class="itin-head"><div><span class="eyebrow" style="margin:0">Itinerario consigliato</span><h3 style="margin:6px 0 0">${m.e} ${m.n}</h3></div><b>~${p.round}′</b></div>
      <ol class="legs">${p.legs.map(l => `<li><span class="leg-ico leg-${l.k}">${ICO[l.k]}</span><span><b>${l.t}</b><br><small>${l.s}</small></span><span class="min">${l.m}′</span></li>`).join("")}</ol>
      ${m.tip ? `<p class="small muted">💡 ${m.tip}</p>` : ""}
      <a class="btn btn-primary" href="${gmaps(m)}" target="_blank" rel="noopener"><svg><use href="#i-ext"/></svg>Orari in tempo reale su Google Maps</a>`;
    if (!map) return;
    if (route) map.removeLayer(route);
    route = L.featureGroup();
    p.geo.forEach(g => L.polyline(g.p, STYLE[g.k]).addTo(route));
    p.stations.forEach(g => g.p.forEach(c => L.circleMarker(c, { radius: 4, color: "#fff", weight: 2, fillColor: STYLE[g.k].color, fillOpacity: 1 }).addTo(route)));
    route.addTo(map);
    map.flyToBounds(route.getBounds().pad(0.12), { duration: 0.7 });
    monMarkers[i].openTooltip();
    if (!initial && window.innerWidth < 980) document.getElementById("romaMap").scrollIntoView({ behavior: "smooth", block: "start" });
  }
  list.addEventListener("click", e => { const b = e.target.closest(".mon"); if (b) select(+b.dataset.i); });
  const q = new URLSearchParams(location.search).get("meta");
  select(q !== null && MON[+q] ? +q : 1, true);
});
