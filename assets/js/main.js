/* DeLux: interações e animações.
   GSAP + ScrollTrigger para pin/scrub, Lenis para rolagem suave.
   Tudo cai para estático com prefers-reduced-motion. */
(() => {
  const root = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  setupMenu();
  setupDropdown();
  setupForm();
  setupCountdown();

  // Sem GSAP (CDN fora) ou com movimento reduzido: mostra tudo e sai.
  if (!window.gsap || !window.ScrollTrigger || reduce) {
    root.classList.remove("js");
    $$("[data-lazy-video]").forEach((v) => v.load());
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  const ease = "expo.out";

  /* ---------- rolagem suave ---------- */
  let lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach((a) =>
      a.addEventListener("click", (e) => {
        const id = a.getAttribute("href");
        if (id.length < 2) return;
        const el = $(id);
        if (!el) return;
        e.preventDefault();
        closeMenu();
        lenis.scrollTo(el, { offset: id === "#eventos" ? 0 : -40, duration: 1.4 });
      })
    );
  }

  /* ---------- nav: esconde ao descer, sólida após o topo ---------- */
  const nav = $("[data-nav]");
  ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate: (self) => {
      const y = self.scroll();
      nav.classList.toggle("is-solid", y > 40);
      nav.classList.toggle("is-hidden", self.direction === 1 && y > 400 && !$("[data-menu]").classList.contains("is-open"));
    },
  });

  /* ---------- entrada (hero da home e das páginas de evento) ---------- */
  const intro = gsap.timeline({ delay: 0.15, defaults: { ease } });
  intro
    // (a entrada do cabeçalho é feita em CSS: .nav { animation: nav-in })
    .fromTo("[data-intro-line]", { y: 0, yPercent: 110 }, { yPercent: 0, duration: 1.5, stagger: 0.12 }, 0.1)
    .to("[data-intro]", { opacity: 1, y: 0, duration: 1.2, stagger: 0.1 }, 0.45);

  /* ---------- palavras para revelação por scroll ---------- */
  $$("[data-words]").forEach((el) => {
    el.innerHTML = el.textContent
      .trim()
      .split(/\s+/)
      .map((w) => `<span class="w">${w}</span>`)
      .join(" ");
    gsap.to(el.querySelectorAll(".w"), {
      opacity: 1,
      stagger: 0.08,
      ease: "none",
      scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true },
    });
  });

  /* ---------- fade-up genérico ---------- */
  gsap.set("[data-reveal]", { opacity: 0, y: 40 });
  ScrollTrigger.batch("[data-reveal]", {
    start: "top 88%",
    once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1.1, ease, stagger: 0.08 }),
  });

  /* ---------- magnéticos (CTAs) ---------- */
  if (finePointer) {
    $$(".magnetic").forEach((btn) => {
      const xTo = gsap.quickTo(btn, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
      const yTo = gsap.quickTo(btn, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * 0.3);
        yTo((e.clientY - r.top - r.height / 2) * 0.4);
      });
      btn.addEventListener("pointerleave", () => { xTo(0); yTo(0); });
    });
  }

  /* Vídeos sob demanda (galerias e mural): carregam perto da tela e só tocam enquanto visíveis */
  $$("[data-lazy-video]").forEach((v) => {
    let loaded = false;
    const play = () => { if (!loaded) { v.load(); loaded = true; } v.play().catch(() => {}); };
    ScrollTrigger.create({ trigger: v, start: "top 115%", end: "bottom -15%", onEnter: play, onEnterBack: play, onLeave: () => v.pause(), onLeaveBack: () => v.pause() });
  });

  /* Cards de festa (home e /eventos/): vídeo no hover + tilt 3D seguindo o cursor */
    $$("[data-card]").forEach((card) => {
      const m = card.querySelector(".card__media");
      const src = card.dataset.video;
      let v = null;
      if (src && finePointer) {
        card.addEventListener("pointerenter", () => {
          if (!v) {
            v = Object.assign(document.createElement("video"), { src, muted: true, loop: true, playsInline: true, preload: "auto" });
            m.appendChild(v);
          }
          v.play().then(() => card.classList.add("is-playing")).catch(() => {});
        });
        card.addEventListener("pointerleave", () => { card.classList.remove("is-playing"); v && v.pause(); });
      }
      if (finePointer) {
        const rx = gsap.quickTo(m, "rotationX", { duration: 0.6, ease: "power3.out" });
        const ry = gsap.quickTo(m, "rotationY", { duration: 0.6, ease: "power3.out" });
        gsap.set(m, { transformPerspective: 900 });
        card.addEventListener("pointermove", (e) => {
          const r = m.getBoundingClientRect();
          rx(((e.clientY - r.top) / r.height - 0.5) * -10);
          ry(((e.clientX - r.left) / r.width - 0.5) * 12);
        });
        card.addEventListener("pointerleave", () => { rx(0); ry(0); });
      }
    });


  if ($("[data-hero]")) home();
  if ($("[data-ev-hero]")) eventPage();

  /* =======================================================
     HOME
     ======================================================= */
  function home() {
    const hero = $("[data-hero]");
    const media = $("[data-hero-media]");
    const video = $("[data-hero-video]");
    const shade = $("[data-hero-shade]");
    const content = $("[data-hero-content]");
    const stamp = $("[data-hero-stamp]");
    const title = $("[data-hero-title]");

    /* Hover: lanterna que segue o cursor + vídeo e título com paralaxe/tilt */
    if (finePointer) {
      const spot = { x: 70, y: 40 };
      const paint = () => { shade.style.setProperty("--mx", spot.x + "%"); shade.style.setProperty("--my", spot.y + "%"); };
      const sx = gsap.quickTo(spot, "x", { duration: 0.8, ease: "power3.out", onUpdate: paint });
      const sy = gsap.quickTo(spot, "y", { duration: 0.8, ease: "power3.out", onUpdate: paint });
      const vx = gsap.quickTo(video, "x", { duration: 1.4, ease: "power3.out" });
      const vy = gsap.quickTo(video, "y", { duration: 1.4, ease: "power3.out" });
      const rx = gsap.quickTo(title, "rotationX", { duration: 1, ease: "power3.out" });
      const ry = gsap.quickTo(title, "rotationY", { duration: 1, ease: "power3.out" });
      hero.addEventListener("pointermove", (e) => {
        const r = hero.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        sx(px * 100);
        sy(py * 100);
        vx((px - 0.5) * -40);
        vy((py - 0.5) * -26);
        rx((py - 0.5) * -8);
        ry((px - 0.5) * 10);
      });
      hero.addEventListener("pointerleave", () => { rx(0); ry(0); vx(0); vy(0); });
    }

    /* Scroll: hero fixa, o vídeo vira uma moldura e o logo carimba por cima */
    gsap.timeline({
      scrollTrigger: { trigger: hero, start: "top top", end: "+=130%", pin: true, scrub: 1, anticipatePin: 1 },
    })
      .to(content, { y: -120, opacity: 0, ease: "power2.in", duration: 0.5 }, 0)
      .to(media, { clipPath: "inset(12% 9% 12% 9% round 28px)", ease: "power2.inOut", duration: 1 }, 0)
      .to(video, { scale: 1, ease: "none", duration: 1 }, 0)
      .fromTo(stamp, { opacity: 0, scale: 1.6, rotate: -8 }, { opacity: 1, scale: 1, rotate: -3, ease: "back.out(1.6)", duration: 0.45 }, 0.45)
      .to(shade, { opacity: 0.35, duration: 0.6 }, 0.4);

    /* Sobre: fotos da colagem em velocidades diferentes, centradas no meio do trajeto (só desktop) */
    gsap.matchMedia().add("(min-width: 768px)", () => {
      $$("[data-speed]").forEach((el) => {
        const amp = () => parseFloat(el.dataset.speed) * window.innerHeight * 0.5;
        gsap.fromTo(el, { y: () => -amp() }, {
          y: () => amp(),
          ease: "none",
          scrollTrigger: { trigger: ".manifesto__collage", start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true },
        });
      });
    });

    /* Contadores */
    $$("[data-count]").forEach((el) => {
      const to = +el.dataset.count;
      const from = +(el.dataset.from || 0);
      const o = { v: from };
      ScrollTrigger.create({
        trigger: el,
        start: "top 90%",
        once: true,
        onEnter: () =>
          gsap.to(o, { v: to, duration: 2, ease: "power3.out", onUpdate: () => (el.textContent = Math.round(o.v)) }),
      });
    });

    /* Próximo evento: imagem revelada de baixo pra cima com zoom saindo */
    const clip = $("[data-clip]");
    if (clip) {
      gsap.fromTo(clip, { clipPath: "inset(100% 0% 0% 0% round 18px)" }, {
        clipPath: "inset(0% 0% 0% 0% round 18px)", ease: "power3.inOut", duration: 1.6,
        scrollTrigger: { trigger: clip, start: "top 80%" },
      });
      gsap.fromTo(clip.querySelector("img"), { scale: 1.35 }, {
        scale: 1, ease: "none",
        scrollTrigger: { trigger: clip, start: "top bottom", end: "bottom top", scrub: true },
      });
    }

    /* Eventos: rolagem vertical vira pan horizontal (só desktop) */
    const pan = $("[data-pan]");
    const track = $("[data-pan-track]");
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      const dist = () => Math.max(0, track.scrollWidth - pan.clientWidth);
      const tween = gsap.to(track, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: pan, start: "top top", end: () => "+=" + dist(), pin: true, scrub: 1,
          anticipatePin: 1, invalidateOnRefresh: true,
        },
      });
      // cards entram com leve rotação conforme cruzam a tela
      $$("[data-card]").forEach((c) => {
        gsap.fromTo(c, { rotate: 3, y: 60 }, { // gira o card inteiro: imagem e texto juntos
          rotate: 0, y: 0, ease: "none",
          scrollTrigger: { trigger: c, containerAnimation: tween, start: "left right", end: "center center", scrub: true },
        });
      });
    });

    /* Marquee: loop infinito que acelera e inverte com a velocidade do scroll */
    const inner = $("[data-marquee-inner]");
    if (inner) {
      inner.innerHTML += inner.innerHTML;
      const loop = gsap.fromTo(inner, { xPercent: 0 }, { xPercent: -50, ease: "none", duration: 40, repeat: -1 });
      let dir = 1, boost = 0;
      ScrollTrigger.create({
        trigger: "[data-marquee]",
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          dir = self.direction;
          boost = Math.max(boost, Math.min(Math.abs(self.getVelocity()) / 250, 8));
        },
      });
      // timeScale = direção do scroll x (1 + impulso que decai a cada frame)
      gsap.ticker.add(() => {
        boost *= 0.92;
        const ts = dir * (1 + boost);
        loop.timeScale(ts);
        if (loop.progress() <= 0.0001 && ts < 0) loop.progress(0.9999);
      });
    }

    /* Mural de fotos: colunas em direções opostas */
    $$("[data-col]").forEach((col, i) => {
      gsap.fromTo(col, { yPercent: i % 2 ? -18 : 6 }, {
        yPercent: i % 2 ? 6 : -22, ease: "none",
        scrollTrigger: { trigger: ".photos", start: "top bottom", end: "bottom top", scrub: true },
      });
    });
  }

  /* =======================================================
     PÁGINA DE EVENTO
     ======================================================= */
  function eventPage() {
    const media = $("[data-ev-media]");
    const el = media.querySelector(".ev-art") || media.querySelector(":scope > img, :scope > video");
    gsap.to(el, {
      scale: 1, yPercent: 12, ease: "none",
      scrollTrigger: { trigger: "[data-ev-hero]", start: "top top", end: "bottom top", scrub: true },
    });
    gsap.to(".ev-hero__content", {
      y: -80, opacity: 0, ease: "none",
      scrollTrigger: { trigger: "[data-ev-hero]", start: "top top", end: "70% top", scrub: true },
    });

    if (finePointer) {
      const vx = gsap.quickTo(el, "x", { duration: 1.4, ease: "power3.out" });
      $("[data-ev-hero]").addEventListener("pointermove", (e) => vx((e.clientX / window.innerWidth - 0.5) * -30));
    }


    // "Próxima festa": miniatura segue o cursor
    const next = $("[data-next]");
    const peek = $("[data-peek]");
    if (next && peek && finePointer) {
      const px = gsap.quickTo(peek, "x", { duration: 0.6, ease: "power3.out" });
      const py = gsap.quickTo(peek, "y", { duration: 0.6, ease: "power3.out" });
      next.addEventListener("pointerenter", () => gsap.to(peek, { opacity: 1, scale: 1, rotate: -4, duration: 0.5, ease }));
      next.addEventListener("pointerleave", () => gsap.to(peek, { opacity: 0, scale: 0.6, rotate: 0, duration: 0.4 }));
      next.addEventListener("pointermove", (e) => {
        const r = next.getBoundingClientRect();
        px(e.clientX - r.left);
        py(e.clientY - r.top);
      });
    }
  }

  window.addEventListener("load", () => ScrollTrigger.refresh());

  /* =======================================================
     UTILITÁRIOS (rodam mesmo sem GSAP)
     ======================================================= */
  function setupMenu() {
    const b = $("[data-burger]");
    const m = $("[data-menu]");
    if (!b || !m) return;
    b.addEventListener("click", () => {
      const open = !m.classList.contains("is-open");
      m.classList.toggle("is-open", open);
      b.setAttribute("aria-expanded", open);
      m.setAttribute("aria-hidden", !open);
      document.body.style.overflow = open ? "hidden" : "";
    });
    $$("a", m).forEach((a) => a.addEventListener("click", closeMenu));
  }
  // painel "Eventos" do cabeçalho: abre no hover (CSS) e também no toque/teclado
  function setupDropdown() {
    $$("[data-dd]").forEach((dd) => {
      const t = $(".dd__toggle", dd);
      const set = (o) => { dd.classList.toggle("is-open", o); t.setAttribute("aria-expanded", String(o)); };
      t.addEventListener("click", (ev) => {
        if (matchMedia("(hover: hover)").matches) return; // no desktop o link leva à página de eventos
        if (!dd.classList.contains("is-open")) { ev.preventDefault(); set(true); }
      });
      dd.addEventListener("mouseenter", () => t.setAttribute("aria-expanded", "true"));
      dd.addEventListener("mouseleave", () => set(false));
      document.addEventListener("click", (ev) => { if (!dd.contains(ev.target)) set(false); });
      dd.addEventListener("keydown", (ev) => { if (ev.key === "Escape") { set(false); t.blur(); } });
    });
  }
  function closeMenu() {
    const b = $("[data-burger]");
    const m = $("[data-menu]");
    if (!m || !m.classList.contains("is-open")) return;
    m.classList.remove("is-open");
    b.setAttribute("aria-expanded", "false");
    m.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function setupCountdown() {
    const el = $("[data-countdown]");
    if (!el) return;
    const target = new Date(el.dataset.countdown).getTime();
    const out = { d: $('[data-cd="d"]', el), h: $('[data-cd="h"]', el), m: $('[data-cd="m"]', el), s: $('[data-cd="s"]', el) };
    const pad = (n) => String(n).padStart(2, "0");
    const tick = () => {
      let t = Math.max(0, target - Date.now()) / 1000;
      const d = Math.floor(t / 86400); t -= d * 86400;
      const h = Math.floor(t / 3600); t -= h * 3600;
      const m = Math.floor(t / 60);
      const s = Math.floor(t - m * 60);
      out.d.textContent = pad(d); out.h.textContent = pad(h); out.m.textContent = pad(m); out.s.textContent = pad(s);
    };
    tick();
    setInterval(tick, 1000);
  }

  function setupForm() {
    const form = $("[data-form]");
    if (!form) return;
    const ok = $("[data-form-ok]", form);
    const show = (name, bad) => {
      const err = $(`[data-error-for="${name}"]`, form);
      const field = form.elements[name].closest(".field");
      if (field) field.classList.toggle("is-invalid", bad);
      else err.classList.toggle("is-visible", bad);
    };
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nome = form.elements.nome.value.trim();
      const email = form.elements.email.value.trim();
      const termos = form.elements.termos.checked;
      const badNome = nome.length < 2;
      const badEmail = !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
      show("nome", badNome);
      show("email", badEmail);
      show("termos", !termos);
      if (badNome || badEmail || !termos) {
        (badNome ? form.elements.nome : badEmail ? form.elements.email : form.elements.termos).focus();
        return;
      }
      // Demo: sem backend. Aqui entraria a integração (Wix Forms, RD Station, planilha, etc.).
      const btn = form.querySelector('button[type="submit"]');
      btn.disabled = true;
      btn.style.opacity = 0.6;
      setTimeout(() => { ok.hidden = false; form.reset(); btn.disabled = false; btn.style.opacity = ""; }, 700);
    });
  }
})();
