/* ============================================================
   EDITA AQUÍ TU CONTENIDO. Las fechas y textos son de ejemplo:
   cámbialos por los reales (venta de boletos en mayo, concierto en septiembre).
   Fotos: guárdalas en assets/img/ (WebP o JPEG comprimido, ~1200 px de ancho).
   Si una foto no existe, la tarjeta muestra un fondo de franjas.
   Evita datos sensibles: en GitHub Pages público todo es visible.
   ============================================================ */

const trip = {
  saleDate: "2026-05-16",     // día en que salieron los boletos
  concertDate: "2026-09-12"   // día del concierto
};

const moments = [
  { date: "2026-05-16", title: "Se abrió la venta",       context: "Fila virtual, nervios y mucha fe.",        photo: "assets/img/01-venta.webp" },
  { date: "2026-05-16", title: "¡Conseguimos boletos!",   context: "Capturas de pantalla antes de respirar.",  photo: "assets/img/02-boletos.webp" },
  { date: "2026-06-20", title: "Cuenta regresiva",        context: "Primer repaso de canciones del setlist.",  photo: "assets/img/03-cuenta.webp" },
  { date: "2026-07-25", title: "Maratón de videos",       context: "Los de siempre, otra vez.",                photo: "assets/img/04-maraton.webp" },
  { date: "2026-08-30", title: "Preparando el look",      context: "Outfit listo, merch lista.",               photo: "assets/img/05-look.webp" },
  { date: "2026-09-12", title: "El día del concierto",    context: "Lo esperamos cuatro meses. Valió cada día.", photo: "assets/img/06-concierto.webp", final: true }
];

// Títulos de ejemplo; cambia los enlaces por los exactos de Spotify o YouTube.
const songs = [
  { title: "God's Menu",    artist: "Stray Kids", why: "La primera que cantamos juntas.",     url: "https://www.youtube.com/results?search_query=Stray+Kids+God%27s+Menu" },
  { title: "Chk Chk Boom",  artist: "Stray Kids", why: "La que sonó toda la cuenta regresiva.", url: "https://www.youtube.com/results?search_query=Stray+Kids+Chk+Chk+Boom" },
  { title: "Lalalala",      artist: "Stray Kids", why: "Para gritar en el concierto.",         url: "https://www.youtube.com/results?search_query=Stray+Kids+Lalalala" }
];

const capsule = {
  phrase: "Stay con Stay.",
  places: ["La sala de espera virtual", "Nuestra ciudad", "El recinto del concierto"],
  notes: ["Lo más difícil: esperar la fila virtual.", "Lo mejor: cantar todo, sin pena.", "Siguiente meta: otro concierto, juntas."]
};

const closing = "Gracias por hacer de este camino lo mejor del año, Thayli. Te quiero.";

/* ============================================================
   Código (no necesitas editarlo)
   ============================================================ */

const MONTHS = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
const $ = (id) => document.getElementById(id);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  Object.assign(node, props);
  children.forEach((c) => node.append(c));
  return node;
}

function parseDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function renderTimeline() {
  const groups = {};
  [...moments]
    .sort((a, b) => parseDate(a.date) - parseDate(b.date))
    .forEach((m) => {
      const month = parseDate(m.date).getMonth();
      (groups[month] ||= []).push(m);
    });

  Object.keys(groups).forEach((month) => {
    const cards = el("div", { className: "cards" });
    groups[month].forEach((m) => {
      const d = parseDate(m.date);
      const img = el("img", { src: m.photo, alt: m.title, loading: "lazy", width: 800, height: 600 });
      img.onerror = () => img.remove();
      cards.append(
        el("article", { className: "card" + (m.final ? " card-final" : "") }, [
          el("figure", {}, [img]),
          el("div", { className: "card-body" }, [
            el("time", { dateTime: m.date, textContent: `${d.getDate()} de ${MONTHS[d.getMonth()]}` }),
            el("h4", { textContent: m.title }),
            el("p", { textContent: m.context })
          ])
        ])
      );
    });
    const name = MONTHS[month][0].toUpperCase() + MONTHS[month].slice(1);
    $("timeline-list").append(el("div", { className: "month" }, [el("h3", { textContent: name }), cards]));
  });
}

function renderMusic() {
  const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>';
  songs.forEach((s) => {
    const link = el("a", { className: "song-link", href: s.url, target: "_blank", rel: "noopener noreferrer" });
    link.setAttribute("aria-label", `Escuchar ${s.title} de ${s.artist}`);
    link.innerHTML = arrow;
    $("music-list").append(
      el("li", { className: "song" }, [
        el("h3", { textContent: s.title }),
        el("p", { className: "song-artist", textContent: s.artist }),
        el("p", { className: "song-why", textContent: s.why }),
        link
      ])
    );
  });
}

/* Cápsula: días entre boleto y concierto (cuenta una vez al verse) */
function renderCapsule() {
  const total = Math.round((parseDate(trip.concertDate) - parseDate(trip.saleDate)) / 86400000);
  const out = $("days-count");
  out.textContent = reduceMotion ? total : 0;
  $("cap-phrase").textContent = `“${capsule.phrase}”`;
  capsule.places.forEach((p) => $("cap-places").append(el("li", { textContent: p })));
  capsule.notes.forEach((n) => $("cap-notes").append(el("li", { textContent: n })));
  if (reduceMotion) return;

  const io = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    io.disconnect();
    const start = performance.now(), dur = 1200;
    (function tick(now) {
      const t = Math.min((now - start) / dur, 1);
      out.textContent = Math.round(total * (1 - Math.pow(1 - t, 3)));
      if (t < 1) requestAnimationFrame(tick);
    })(start);
  }, { threshold: 0.6 });
  io.observe(out);
}

/* Barra de progreso: escribe transform directo, sin re-render */
function initProgress() {
  const bar = $("progress");
  let queued = false;
  const update = () => {
    queued = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(scrollY / max, 1) : 0})`;
  };
  addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}

renderTimeline();
renderMusic();
renderCapsule();
initProgress();
$("closing-text").textContent = closing;
