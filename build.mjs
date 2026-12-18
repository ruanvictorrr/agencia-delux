// Gera index.html e eventos/<slug>.html a partir de src/events.mjs.
// Uso: node build.mjs
import { writeFileSync, mkdirSync } from "node:fs";
import { events, wall, SYMPLA_MOENDO } from "./src/events.mjs";

const SITE = "DeLux";
const IG = "https://www.instagram.com/agenciadelux/";
const WA = "https://wa.me/5581981749354";

const esc = (s = "") =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const img = (p, name) => `${p}assets/img/${name}.webp`;
const vid = (p, name) => `${p}assets/video/${name}.mp4`;

const head = ({ p, title, desc, image }) => `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#0b0b0c">
<script>if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("js")</script>
<meta property="og:type" content="website">
<meta property="og:site_name" content="${SITE}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${image}">
<link rel="icon" type="image/png" href="${p}assets/img/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,62..125,100..900;1,62..125,100..900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://unpkg.com/@phosphor-icons/web@2.1.1/src/regular/style.css">
<link rel="stylesheet" href="https://unpkg.com/@phosphor-icons/web@2.1.1/src/bold/style.css">
<link rel="stylesheet" href="${p}assets/css/style.css">
</head>`;

// Mesmas abas do site original (Início, Feijoada do Rosa, Eventos, Fale conosco) + Fotos.
// "Eventos" abre um painel com todas as festas.
const SOCIAL = [
  ["Instagram", IG, "instagram-logo"],
  ["WhatsApp", WA, "whatsapp-logo"],
  ["TikTok", "https://www.tiktok.com/@deluxagencia", "tiktok-logo"],
  ["X", "https://twitter.com/deluxagencia", "x-logo"],
];
const social = (cls) =>
  `<div class="${cls}">${SOCIAL.map(([n, h, i]) => `<a href="${h}" target="_blank" rel="noopener" aria-label="${n}"><i class="ph-bold ph-${i}" aria-hidden="true"></i></a>`).join("")}</div>`;

const navThumb = (e, p) =>
  e.card?.art
    ? `<span class="dd__thumb dd__thumb--art" style="${artStyle(e.card, p)}"><img src="${img(p, e.card.logo)}" alt="" loading="lazy"></span>`
    : `<span class="dd__thumb"><img src="${img(p, e.cover)}" alt="" loading="lazy"></span>`;

const nav = (p, home, current = home ? "home" : "") => {
  const cur = (k) => (current === k ? ' aria-current="page"' : "");
  const links = [
    ["home", `${p}index.html`, "Início"],
    ["feijoada-do-rosa", `${p}eventos/feijoada-do-rosa.html`, "Feijoada do Rosa"],
  ];
  const fotos = `${home ? "" : p + "index.html"}#fotos`;
  const isEvent = current !== "home" && current !== "feijoada-do-rosa" && current !== "";
  return `
<a class="skip" href="#conteudo">Pular para o conteúdo</a>
<header class="nav" data-nav>
  <a class="nav__logo" href="${p}index.html" aria-label="DeLux, página inicial">
    <img src="${img(p, "logo-delux")}" alt="DeLux" width="1400" height="750">
  </a>
  <nav class="nav__links" aria-label="Principal">
    ${links.map(([k, h, t]) => `<a href="${h}"${cur(k)}>${t}</a>`).join("\n    ")}
    <div class="dd" data-dd>
      <a class="dd__toggle" href="${p}eventos/index.html"${isEvent ? ' aria-current="page"' : ""} aria-haspopup="true" aria-expanded="false">Eventos <i class="ph-bold ph-caret-down" aria-hidden="true"></i></a>
      <div class="dd__panel">
        <ul class="dd__grid">
          ${events.map((e) => `<li><a href="${p}eventos/${e.slug}.html"${cur(e.slug)}>${navThumb(e, p)}<span>${esc(e.name)}</span></a></li>`).join("\n          ")}
        </ul>
        <a class="dd__all" href="${p}eventos/index.html">Ver todas as festas <i class="ph-bold ph-arrow-right" aria-hidden="true"></i></a>
      </div>
    </div>
    <a href="${fotos}">Fotos</a>
    <a href="#contato">Fale conosco</a>
  </nav>
  ${social("nav__social")}
  <a class="btn btn--accent btn--sm nav__cta" href="${home ? "#proximo" : p + "eventos/mansao-moendo-na-ladeira.html"}">Carnaval 2027</a>
  <button class="nav__burger" type="button" aria-label="Abrir menu" aria-expanded="false" data-burger><span></span><span></span></button>
</header>
<div class="menu" data-menu aria-hidden="true">
  <a href="${p}index.html">Início</a>
  <a href="${p}eventos/feijoada-do-rosa.html">Feijoada do Rosa</a>
  <a href="${p}eventos/index.html">Eventos</a>
  <a href="${fotos}">Fotos</a>
  <a href="#contato">Fale conosco</a>
  <a class="menu__cta" href="${home ? "#proximo" : p + "eventos/mansao-moendo-na-ladeira.html"}">Carnaval 2027</a>
  ${social("menu__social")}
</div>`;
};

const footer = (p) => `
<footer class="footer" id="contato">
  <div class="footer__top">
    <h2 class="footer__title" data-reveal>Bora viver<br>uma <em class="zap zap--late" data-text="DeLux?">DeLux?</em></h2>
    <a class="btn btn--accent magnetic" href="${IG}" target="_blank" rel="noopener"><i class="ph-bold ph-instagram-logo" aria-hidden="true"></i> Seguir @agenciadelux</a>
  </div>
  <div class="footer__grid">
    <div>
      <h3>Endereço</h3>
      <p>Av. Engenheiro Antônio Góes, 275<br>Pina, Recife, PE</p>
    </div>
    <div>
      <h3>Contato</h3>
      <p><a href="${WA}" target="_blank" rel="noopener">(81) 98174-9354</a><br><a href="${IG}" target="_blank" rel="noopener">Instagram</a></p>
    </div>
    <div class="footer__events">
      <h3>Festas</h3>
      <ul>
        ${events.map((e) => `<li><a href="${p}eventos/${e.slug}.html">${esc(e.name)}</a></li>`).join("\n        ")}
      </ul>
    </div>
  </div>
  <div class="footer__mark" aria-hidden="true"><img src="${img(p, "logo-delux")}" alt="" width="1400" height="750" loading="lazy"></div>
  <p class="footer__legal">© ${new Date().getFullYear()} DeLux. Há mais de 10 anos fazendo história com você.</p>
</footer>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js"></script>
<script src="${p}assets/js/main.js"></script>
</body>
</html>`;

/* ---------------- HOME ---------------- */
const featured = events.find((e) => e.upcoming);
const others = events.filter((e) => !e.upcoming);

// miniatura de um evento: foto validada ou, sem foto, o logo oficial
const thumb = (e) => e.cover || e.card.logo;

const artStyle = (c, p) =>
  `--art-bg:${c.bg || "#141416"};${c.bgImage ? `background-image:${c.dim ? `linear-gradient(rgba(0,0,0,${c.dim}),rgba(0,0,0,${c.dim})),` : ""}url(${img(p, c.bgImage)})` : ""}`;

const card = (e, p = "", href = `eventos/${e.slug}.html`) => {
  const video = e.hero.type === "video" ? e.hero.src : null;
  const media = e.card && e.card.art
    ? `<div class="card__art" style="${artStyle(e.card, p)}"><img class="card__logo" src="${img(p, e.card.logo)}" alt="${esc(e.name)}" loading="lazy"></div>`
    : `<img src="${img(p, e.cover)}" alt="${esc(e.name)}" loading="lazy" width="1080" height="1080">`;
  return `
      <a class="card" href="${href}" data-card ${video ? `data-video="${vid(p, video)}"` : ""}>
        <div class="card__media">
          ${media}
        </div>
        <div class="card__body">
          <h3 class="card__title"><span class="zap zap--light zap--hover" data-text="${esc(e.name)}">${esc(e.name)}</span></h3>
          <p class="card__text">${esc(e.short)}</p>
          <span class="card__go" aria-hidden="true"><i class="ph-bold ph-arrow-up-right"></i></span>
        </div>
      </a>`;
};

const tile = (t, p = "") =>
  t.video
    ? `<figure><video muted loop playsinline preload="none" data-lazy-video poster="${img(p, t.video)}"><source src="${vid(p, t.video)}" type="video/mp4"></video></figure>`
    : `<figure><img src="${img(p, t.img)}" alt="Festa DeLux" loading="lazy"></figure>`;

const cols = [[], [], []];
wall.forEach((t, i) => cols[i % 3].push(t));

const index = `${head({
  p: "",
  title: "DeLux | Há mais de 10 anos fazendo história com você",
  desc: "Feijoada do Rosa, Bloco do Rosa, Esbórnia, DeLux Weekend e muito mais. A agência que faz as festas que Recife não esquece.",
  image: "assets/img/hero-fogo.webp",
})}
<body class="page-home">
${nav("", true)}
<main id="conteudo">

  <section class="hero" data-hero>
    <div class="hero__media" data-hero-media>
      <video class="hero__video" data-hero-video autoplay muted loop playsinline preload="auto" poster="assets/img/hero-poster.webp">
        <source src="assets/video/hero.mp4" type="video/mp4">
      </video>
      <div class="hero__shade" data-hero-shade></div>
    </div>
    <div class="hero__stamp" data-hero-stamp aria-hidden="true">
      <img src="assets/img/logo-delux.webp" alt="" width="1400" height="750">
    </div>
    <div class="hero__content" data-hero-content>
      <p class="eyebrow" data-intro>Agência DeLux, Recife</p>
      <h1 class="hero__title" data-hero-title>
        <span class="line"><span data-intro-line>Se tem <span class="zap zap--light" data-text="DeLux">DeLux</span>,</span></span>
        <span class="line"><span data-intro-line>tem <em class="zap" data-text="história.">história.</em></span></span>
      </h1>
      <p class="hero__sub" data-intro>Há mais de 10 anos criando as festas que Recife não esquece. De janeiro a janeiro.</p>
      <div class="hero__ctas" data-intro>
        <a class="btn btn--accent magnetic" href="#eventos">Ver festas <i class="ph-bold ph-arrow-down-right" aria-hidden="true"></i></a>
        <a class="btn btn--ghost magnetic" href="#fotos">Achar minhas fotos</a>
      </div>
    </div>
  </section>

  <section class="manifesto" id="sobre">
    <div class="manifesto__copy">
      <h2 class="manifesto__title" data-reveal>Há mais de 10 anos fazendo história <em>com você.</em></h2>
      <p class="manifesto__text" data-reveal>De janeiro a janeiro: verão, carnaval, baile, aquela feijoada deliciosa e muita gréa. Se tem DeLux, tem felicidade.</p>
      <dl class="stats" data-reveal>
        <div><dt>anos fazendo história</dt><dd><span data-count="10">0</span>+</dd></div>
        <div><dt>seguidores no Instagram</dt><dd><span data-count="71">0</span> mil</dd></div>
        <div><dt>primeira Feijoada do Rosa</dt><dd><span data-count="2015" data-from="1990">1990</span></dd></div>
      </dl>
    </div>
    <div class="manifesto__collage">
      <figure class="float float--a" data-speed="-0.12"><img src="assets/img/feijoada-foto.webp" alt="Galera na Feijoada do Rosa" loading="lazy" width="1800" height="1200"></figure>
      <figure class="float float--b" data-speed="0.1"><img src="assets/img/hero-fogo.webp" alt="Show de fogo no palco do Projeto X" loading="lazy" width="2000" height="1335"></figure>
      <figure class="float float--c" data-speed="-0.2"><img src="assets/img/ddp-foto.webp" alt="Galera na piscina da DDP Pool Party" loading="lazy" width="1080" height="1920"></figure>
    </div>
  </section>

  <section class="next" id="proximo">
    <div class="next__media" data-clip>
      <img src="assets/img/${featured.cover}.webp" alt="Folia no Bloco do Rosa" loading="lazy" width="2000" height="1333">
    </div>
    <div class="next__info">
      <p class="next__kicker">Próximo evento · Carnaval de Olinda 2027</p>
      <h2 class="next__title" data-reveal>Mansão Moendo<br>na Ladeira</h2>
      <p class="next__lead" data-reveal>${esc(featured.short)} Open bar premium, estrutura completa e quatro dias de folia nas ladeiras.</p>
      <div class="countdown" data-countdown="2027-02-06T09:00:00-03:00" aria-label="Contagem regressiva para o Carnaval">
        <div><span data-cd="d">00</span><small>dias</small></div>
        <div><span data-cd="h">00</span><small>horas</small></div>
        <div><span data-cd="m">00</span><small>min</small></div>
        <div><span data-cd="s">00</span><small>seg</small></div>
      </div>
      <dl class="next__facts">
        <div><dt>Quando</dt><dd>06 a 09 de fevereiro</dd></div>
        <div><dt>Onde</dt><dd>Olinda, PE</dd></div>
        <div><dt>A partir de</dt><dd>R$ 350, em até 12x</dd></div>
      </dl>
      <div class="next__ctas">
        <a class="btn btn--accent magnetic" href="${SYMPLA_MOENDO}" target="_blank" rel="noopener">Comprar ingresso <i class="ph-bold ph-ticket" aria-hidden="true"></i></a>
        <a class="link-arrow" href="eventos/${featured.slug}.html">Detalhes do evento <i class="ph-bold ph-arrow-right" aria-hidden="true"></i></a>
      </div>
    </div>
  </section>

  <section class="events" id="eventos" data-pan>
    <div class="events__track" data-pan-track>
      <div class="events__intro">
        <h2 class="events__title">Nossas<br>festas</h2>
        <p>Cada festa tem nome, cara e página própria. Escolha a sua e veja como foi.</p>
        <span class="events__hint" aria-hidden="true"><i class="ph-bold ph-arrow-right"></i></span>
      </div>
      ${others.map((e) => card(e)).join("")}
      <a class="events__all" href="eventos/">Ver todas as festas <i class="ph-bold ph-arrow-right" aria-hidden="true"></i></a>
    </div>
  </section>

  <div class="marquee" data-marquee aria-hidden="true">
    <div class="marquee__inner" data-marquee-inner>
      ${["Feijoada do Rosa", "Bloco do Rosa", "Esbórnia", "DeLux Weekend", "DDP Pool Party", "DeLux na Copa", "Halloween", "Vibe Solar", "Fica Comigo", "Projeto X"]
        .map((t) => `<span>${t}</span><img src="assets/img/logo-delux.webp" alt="" width="1400" height="750">`)
        .join("")}
    </div>
  </div>

  <section class="photos" id="fotos">
    <div class="photos__aside">
      <h2 class="photos__title" data-reveal>Encontre suas fotos vivendo uma <span class="zap zap--light" data-text="DeLux.">DeLux.</span></h2>
      <p data-reveal>Cadastre-se e receba o link dos álbuns de cada festa, além de novidades e descontos antes de todo mundo.</p>
      <form class="form" data-form novalidate>
        <div class="field">
          <label for="f-nome">Nome</label>
          <input id="f-nome" name="nome" type="text" autocomplete="name" required>
          <small class="field__error" data-error-for="nome">Conta pra gente como você se chama.</small>
        </div>
        <div class="field">
          <label for="f-email">E-mail</label>
          <input id="f-email" name="email" type="email" autocomplete="email" required>
          <small class="field__error" data-error-for="email">Esse e-mail não parece válido.</small>
        </div>
        <div class="field">
          <label for="f-whats">WhatsApp <span class="field__opt">(opcional)</span></label>
          <input id="f-whats" name="whatsapp" type="tel" autocomplete="tel" inputmode="tel">
        </div>
        <label class="check"><input type="checkbox" name="termos" required> <span>Aceito receber comunicações da DeLux.</span></label>
        <small class="field__error" data-error-for="termos">Marque para continuar.</small>
        <button class="btn btn--accent magnetic" type="submit">Quero minhas fotos <i class="ph-bold ph-camera" aria-hidden="true"></i></button>
        <p class="form__ok" data-form-ok role="status" hidden><i class="ph-bold ph-check-circle" aria-hidden="true"></i> Cadastro feito. Os próximos álbuns chegam no seu e-mail.</p>
      </form>
    </div>
    <div class="photos__wall" aria-label="Momentos das festas DeLux">
      ${cols
        .map(
          (c, i) => `<div class="photos__col" data-col="${i}">
        ${c.map((t) => tile(t)).join("\n        ")}
      </div>`
        )
        .join("\n      ")}
    </div>
  </section>
</main>
${footer("")}`;

writeFileSync("index.html", index);

/* ---------------- EVENT PAGES ---------------- */
mkdirSync("eventos", { recursive: true });

events.forEach((e, i) => {
  const p = "../";
  const next = events[(i + 1) % events.length];
  const h = e.hero;
  const heroMedia =
    h.type === "video"
      ? `<video autoplay muted loop playsinline preload="auto" poster="${img(p, h.poster)}"><source src="${vid(p, h.src)}" type="video/mp4"></video>`
      : h.type === "art"
      ? `<div class="ev-art" style="--c1:${h.colors[0]};--c2:${h.colors[1]};--c3:${h.colors[2]};${h.bgImage ? `--art-img:url(${img(p, h.bgImage)})` : ""}"><span class="ev-art__blob ev-art__blob--a"></span><span class="ev-art__blob ev-art__blob--b"></span><img class="ev-art__logo" src="${img(p, h.logo)}" alt="" data-art-logo></div>`
      : `<img src="${img(p, h.src)}" alt="${esc(e.name)}" fetchpriority="high"${h.position ? ` style="object-position:${h.position}"` : ""}>`;

  const items = [
    ...(e.videos || []).map((v) => `<video autoplay muted loop playsinline preload="none" data-lazy-video><source src="${vid(p, v)}" type="video/mp4"></video>`),
    ...e.gallery.map((g) => `<img src="${img(p, g)}" alt="${esc(e.name)}" loading="lazy">`),
  ];
  // Linhas determinísticas num grid de 12 colunas: 7+5, 4+4+4, 6+6... e a última fecha certinho.
  const spans = [];
  const rows = [[7, 5], [4, 4, 4], [6, 6]];
  const tail = { 1: [12], 2: [7, 5], 3: [4, 4, 4], 4: [7, 5, 6, 6] };
  let left = items.length, r = 0;
  while (left > 0) {
    if (left <= 4) { spans.push(...tail[left]); break; }
    const row = rows[r++ % rows.length];
    spans.push(...row);
    left -= row.length;
  }
  const gallery = items
    .map((m, k) => `<figure class="g-item${spans[k] === 12 ? " g-item--wide" : ""}" style="--span:${spans[k]}" data-reveal>${m}</figure>`)
    .join("\n      ");

  const html = `${head({
    p,
    title: `${e.name} | DeLux`,
    desc: `${e.short} ${e.when}, ${e.where}.`,
    image: `${p}assets/img/${thumb(e)}.webp`,
  })}
<body class="page-event page-event--${h.type}">
${nav(p, false, e.slug)}
<main id="conteudo">
  <section class="ev-hero" data-ev-hero>
    <div class="ev-hero__media" data-ev-media>${heroMedia}</div>
    <div class="ev-hero__content">
      ${e.logo && h.type !== "art" ? `<img class="ev-hero__logo" src="${img(p, e.logo)}" alt="" data-intro>` : ""}
      <h1 class="ev-hero__title"><span class="line"><span data-intro-line><span class="zap zap--light zap--title" data-text="${esc(e.name)}">${esc(e.name)}</span></span></span></h1>
      <p class="ev-hero__short" data-intro>${esc(e.short)}</p>
    </div>
  </section>

  <section class="ev-intro">
    <p class="ev-intro__text" data-words>${esc(e.intro)}</p>
    <dl class="ev-facts">
      <div data-reveal><dt><i class="ph ph-calendar-blank" aria-hidden="true"></i> Quando</dt><dd>${esc(e.when)}</dd></div>
      <div data-reveal><dt><i class="ph ph-map-pin" aria-hidden="true"></i> Onde</dt><dd>${esc(e.where)}</dd></div>
      <div data-reveal><dt><i class="ph ph-sparkle" aria-hidden="true"></i> Formato</dt><dd>${esc(e.format)}</dd></div>
    </dl>
  </section>

  <section class="ev-high" data-count-items="${e.highlights.length}">
    ${e.highlights
      .map(([k, v]) => `<div class="ev-high__item" data-reveal><strong>${esc(k)}</strong><span>${esc(v)}</span></div>`)
      .join("\n    ")}
  </section>

  <section class="ev-gallery">
    ${gallery ? `<div class="ev-gallery__grid">
      ${gallery}
    </div>` : ""}
    <div class="ev-cta" data-reveal>
      ${e.note ? `<p>${esc(e.note)}</p>` : ""}
      <a class="btn btn--accent magnetic" href="${e.cta.href}" target="_blank" rel="noopener">${esc(e.cta.label)} <i class="ph-bold ph-arrow-up-right" aria-hidden="true"></i></a>
    </div>
  </section>

  <a class="ev-next" href="${next.slug}.html" data-next>
    <span class="ev-next__label">Próxima festa</span>
    <span class="ev-next__name">${esc(next.name)} <i class="ph-bold ph-arrow-right" aria-hidden="true"></i></span>
    <img class="ev-next__peek" src="${img(p, thumb(next))}" alt="" loading="lazy" data-peek${next.card && next.card.art ? ` style="background:${next.card.bg || "#141416"};object-fit:contain;padding:28px"` : ""}>
  </a>
</main>
${footer(p)}`;

  writeFileSync(`eventos/${e.slug}.html`, html);
});

const list = `${head({
  p: "../",
  title: "Festas | DeLux",
  desc: "Todas as festas da DeLux: Feijoada do Rosa, Bloco do Rosa, Esbórnia, DeLux Weekend, DDP Pool Party e mais.",
  image: "../assets/img/feijoada-foto.webp",
})}
<body class="page-list">
${nav("../", false, "eventos")}
<main id="conteudo">
  <section class="list">
    <header class="list__head">
      <h1 class="list__title"><span class="line"><span data-intro-line>Nossas festas</span></span></h1>
      <p data-intro>Cada festa tem nome, cara e página própria. Escolha a sua e veja como foi.</p>
    </header>
    <div class="list__grid">
      ${events.map((e) => card(e, "../", `${e.slug}.html`)).join("")}
    </div>
  </section>
</main>
${footer("../")}`;
writeFileSync("eventos/index.html", list);

console.log(`ok: index.html + eventos/index.html + ${events.length} páginas de evento`);
