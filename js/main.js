/* Logique du portfolio : rendu des sections, album automatique, visionneuse, thème. */
"use strict";

const $ = (id) => document.getElementById(id);

/* ---------- 1. Rendu des sections ---------- */
function chips(id, items) {
  $(id).innerHTML = items.map((x) => `<li>${x}</li>`).join("");
}

function renderProfil() {
  $("hi").src = IMG(PHOTO_ACCUEIL);
  chips("dom", DOMAINES);
  chips("log", LOGICIELS);
}

function renderCompetences() {
  $("sk").innerHTML = COMPETENCES.map(([titre, texte]) =>
    `<div class="rv"><h3>${titre}</h3><p>${texte}</p></div>`).join("");
}

function renderParcours() {
  $("tl").innerHTML = EXPERIENCES.map((e) => `
    <div class="job rv">
      <small>${e.date}</small>
      <h3>${e.poste}</h3>
      <em>${e.societe}</em>
      <ul>${e.details.map((d) => `<li>${d}</li>`).join("")}</ul>
    </div>`).join("");
  $("ed").innerHTML = FORMATIONS.map(([titre, lieu]) =>
    `<div class="rv"><h3>${titre}</h3><p>${lieu}</p></div>`).join("");
}

function renderChantiers() {
  $("pr").innerHTML = CHANTIERS.map((c) => {
    const visuel = c.photo
      ? `<div class="im"><img data-photo="${c.photo}" alt="${c.titre}" src="${IMG(c.photo)}"></div>`
      : `<div class="t">${c.repere}</div>`;
    return `
    <article class="card rv">
      ${visuel}
      <div class="b"><small>${c.meta}</small><h3>${c.titre}</h3><p>${c.texte}</p></div>
    </article>`;
  }).join("");
}

function renderVideos() {
  $("vd").innerHTML = VIDEOS.map((v) => `
    <figure>
      <video controls playsinline preload="metadata" poster="${v.poster}" src="${v.src}"></video>
      <figcaption><b>${v.titre}</b>${v.texte}</figcaption>
    </figure>`).join("");
}

/* ---------- 2. Album automatique ---------- */
const album = {
  photos: PHOTOS.map((p) => ({ cat: p.cat, legende: p.legende, src: IMG(p.n), n: p.n })),
  filtre: "Tout",
  affichees: [],
  index: 0
};

function ordreCategorie(nom) {
  const i = CATEGORIES.findIndex((c) => c.nom === nom);
  return i < 0 ? CATEGORIES.length : i;
}

function renderAlbum() {
  const barre = $("fl");
  const triees = [...album.photos].sort((a, b) => ordreCategorie(a.cat) - ordreCategorie(b.cat));
  const noms = [...new Set(triees.map((p) => p.cat))];

  /* Filtres */
  barre.querySelectorAll("button").forEach((b) => b.remove());
  ["Tout", ...noms].forEach((cat) => {
    const b = document.createElement("button");
    b.textContent = cat === "Tout" ? `Tout (${triees.length})` : cat;
    b.setAttribute("aria-pressed", cat === album.filtre);
    b.onclick = () => { album.filtre = cat; renderAlbum(); };
    barre.insertBefore(b, barre.querySelector(".sp"));
  });

  /* Photos affichées, groupées par catégorie */
  album.affichees = triees.filter((p) => album.filtre === "Tout" || p.cat === album.filtre);
  let k = 0;
  $("mas").innerHTML = noms
    .filter((nom) => album.affichees.some((p) => p.cat === nom))
    .map((nom) => {
      const lot = album.affichees.filter((p) => p.cat === nom);
      const info = CATEGORIES.find((c) => c.nom === nom);
      return `
      <div class="groupe">
        <div class="groupe-tete">
          <h3>${nom}</h3><span class="nb">${lot.length} photo${lot.length > 1 ? "s" : ""}</span>
          ${info ? `<p>${info.description}</p>` : ""}
        </div>
        <div class="mas">${lot.map((p) => `
          <button class="ph" data-v="${k++}">
            <img loading="lazy" alt="${p.legende}" src="${p.src}"><span>${p.legende}</span>
          </button>`).join("")}
        </div>
      </div>`;
    }).join("");
}

function ajouterPhotos(fichiers) {
  [...fichiers].forEach((f) => {
    const lecteur = new FileReader();
    lecteur.onload = () => {
      const im = new Image();
      im.onload = () => {
        const k = Math.min(1, 1000 / Math.max(im.width, im.height));
        const c = document.createElement("canvas");
        c.width = im.width * k; c.height = im.height * k;
        c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
        album.photos.push({ cat: "Mes ajouts", legende: f.name.replace(/\.[^.]+$/, ""), src: c.toDataURL("image/jpeg", 0.8) });
        album.filtre = "Mes ajouts";
        renderAlbum();
      };
      im.src = lecteur.result;
    };
    lecteur.readAsDataURL(f);
  });
}

/* ---------- 3. Visionneuse ---------- */
const visionneuse = { liste: [], i: 0 };

function ouvrir(liste, i) {
  visionneuse.liste = liste; visionneuse.i = i;
  afficher();
  $("lb").classList.add("on");
}
function afficher() {
  const p = visionneuse.liste[visionneuse.i];
  $("li").src = p.src; $("li").alt = p.legende;
  $("lc").textContent = `${p.legende} (${visionneuse.i + 1}/${visionneuse.liste.length})`;
}
function naviguer(d) {
  const n = visionneuse.liste.length;
  visionneuse.i = (visionneuse.i + d + n) % n;
  afficher();
}
function fermer() { $("lb").classList.remove("on"); }

/* ---------- 4. Thème clair / sombre ---------- */
function basculerTheme() {
  const r = document.documentElement;
  const sombre = r.dataset.theme ? r.dataset.theme === "dark" : matchMedia("(prefers-color-scheme:dark)").matches;
  r.dataset.theme = sombre ? "light" : "dark";
}

/* ---------- 5. Animations (apparition, compteurs) ---------- */
function compteur(el) {
  const m = el.textContent.match(/^(\D*)(\d+)(.*)$/);
  if (!m || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  const cible = +m[2];
  let v = 0;
  (function pas() {
    v = Math.min(cible, v + Math.max(1, cible / 30));
    el.textContent = m[1] + Math.round(v) + m[3];
    if (v < cible) requestAnimationFrame(pas);
  })();
}
function animer() {
  document.querySelectorAll(".stats b").forEach(compteur);
  const obs = new IntersectionObserver((entrees) => entrees.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); obs.unobserve(e.target); }
  }), { threshold: 0.1 });
  document.querySelectorAll(".rv").forEach((x) => obs.observe(x));
}

/* ---------- 6. Menu burger (mobile) ---------- */
function basculerMenu(ouvrir) {
  const menu = $("menu"), burger = $("burger");
  const ouvert = typeof ouvrir === "boolean" ? ouvrir : !menu.classList.contains("open");
  menu.classList.toggle("open", ouvert);
  burger.setAttribute("aria-expanded", ouvert);
  burger.setAttribute("aria-label", ouvert ? "Fermer le menu" : "Ouvrir le menu");
}
function brancherMenu() {
  $("burger").onclick = () => basculerMenu();
  $("menu").querySelectorAll("a").forEach((a) => a.addEventListener("click", () => basculerMenu(false)));
  document.addEventListener("click", (e) => { if (!e.target.closest("nav")) basculerMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") basculerMenu(false); });
  matchMedia("(min-width:821px)").addEventListener("change", () => basculerMenu(false));
}

/* ---------- 7. Branchement des événements ---------- */
function brancher() {
  document.addEventListener("click", (e) => {
    const ph = e.target.closest(".ph");
    if (ph) return ouvrir(album.affichees, +ph.dataset.v);
    const im = e.target.closest(".card img");
    if (im) {
      const n = +im.dataset.photo;
      const p = PHOTOS.find((x) => x.n === n);
      ouvrir([{ src: IMG(n), legende: p ? p.legende : im.alt }], 0);
    }
  });
  document.addEventListener("keydown", (e) => {
    if (!$("lb").classList.contains("on")) return;
    if (e.key === "Escape") fermer();
    if (e.key === "ArrowLeft") naviguer(-1);
    if (e.key === "ArrowRight") naviguer(1);
  });
  $("lp").onclick = () => naviguer(-1);
  $("ln").onclick = () => naviguer(1);
  $("lx").onclick = fermer;
  $("up").onchange = (e) => ajouterPhotos(e.target.files);
  $("th").onclick = basculerTheme;
  brancherMenu();
}

/* ---------- Démarrage ---------- */
renderProfil();
renderCompetences();
renderParcours();
renderChantiers();
renderVideos();
renderAlbum();
brancher();
animer();
