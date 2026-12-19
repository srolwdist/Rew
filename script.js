/* ============================================================
   EDITA AQUÍ TU CONTENIDO. El resto del archivo no hace falta tocarlo.
   Fotos: guárdalas en assets/img/ (WebP o JPEG comprimido, ~1200 px de ancho).
   Si una foto no existe, la tarjeta muestra un fondo azul en su lugar.
   Evita datos sensibles: en GitHub Pages público todo es visible.
   ============================================================ */

const moments = [
  { date: "2026-01-04", title: "Primer plan del año",   context: "Empezamos con el pie derecho.",   photo: "assets/img/01-enero.webp" },
  { date: "2026-02-14", title: "Un día cualquiera",     context: "De los que no se planean.",       photo: "assets/img/02-febrero.webp" },
  { date: "2026-04-10", title: "Escapada de primavera", context: "Camino, risas y mala orientación.", photo: "assets/img/03-abril.webp" },
  { date: "2026-04-28", title: "Algo que celebramos",   context: "Valió cada esfuerzo.",            photo: "assets/img/04-abril.webp" },
  { date: "2026-07-19", title: "Vacaciones",            context: "El mejor atardecer del año.",     photo: "assets/img/05-julio.webp" },
  { date: "2026-09-15", title: "Noche de fiesta",       context: "Con la gente que importa.",       photo: "assets/img/06-septiembre.webp" },
  { date: "2026-12-12", title: "Cena de fin de año",    context: "Cerrando con todos juntos.",      photo: "assets/img/07-diciembre.webp" }
];

const songs = [
  { title: "Título de la canción 1", artist: "Artista", why: "La escuché en el viaje de abril.",  url: "https://open.spotify.com/" },
  { title: "Título de la canción 2", artist: "Artista", why: "Sonaba en todas partes en verano.", url: "https://www.youtube.com/" },
  { title: "Título de la canción 3", artist: "Artista", why: "Me acompañó en días largos.",       url: "https://open.spotify.com/" }
];

const capsule = {
  phrase: "Lo importante casi nunca avisa.",
  places: ["Mi ciudad", "La playa", "Casa de mis abuelos"],
  notes: ["Aprendí a descansar sin culpa.", "Mejor café del año: el de la esquina.", "Meta para 2027: más fotos, menos pantalla."]
};

const closing = "Gracias por ser parte de este año. Nos vemos en el siguiente.";

/* ============================================================
   Código (no necesitas editarlo)
   ============================================================ */

const MONTHS = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
const $ = (id) => document.getElementById(id);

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

/* Línea del tiempo agrupada por mes */
function renderTimeline() {
  const groups = {};
  [...moments]
    .sort((a, b) => parseDate(a.date) - parseDate(b.date))
    .forEach((m) => {
      const month = parseDate(m.date).getMonth();
      (groups[month] ||= []).push(m);
    });

  const list = $("timeline-list");
  Object.keys(groups).forEach((month) => {
    const cards = el("div", { className: "cards" });
    groups[month].forEach((m) => {
      const d = parseDate(m.date);
      const img = el("img", { src: m.photo, alt: m.title, loading: "lazy", width: 800, height: 600 });
      img.onerror = () => img.remove();
      const card = el("article", { className: "card" }, [
        el("figure", {}, [img]),
        el("div", { className: "card-body" }, [
          el("time", { dateTime: m.date, textContent: `${d.getDate()} de ${MONTHS[d.getMonth()]}` }),
          el("h4", { textContent: m.title }),
          el("p", { textContent: m.context })
        ])
      ]);
      cards.append(card);
    });
    list.append(el("div", { className: "month" }, [el("h3", { textContent: MONTHS[month][0].toUpperCase() + MONTHS[month].slice(1) }), cards]));
  });
}

/* Canciones con enlace externo */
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

/* Cápsula: contador, frase, lugares y notas */
function renderCapsule() {
  const start = new Date(2026, 0, 1);
  const days = Math.min(365, Math.floor((new Date() - start) / 86400000) + 1);
  $("days-count").textContent = Math.max(days, 0);
  $("cap-phrase").textContent = `“${capsule.phrase}”`;
  capsule.places.forEach((p) => $("cap-places").append(el("li", { textContent: p })));
  capsule.notes.forEach((n) => $("cap-notes").append(el("li", { textContent: n })));
}

renderTimeline();
renderMusic();
renderCapsule();
$("closing-text").textContent = closing;
