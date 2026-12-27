// ============================================================================
// M'Vie Cake — Hero Slider & GSAP Cinematic Animations (Baby Blue Pastel Edition)
// ============================================================================
(() => {
  const cakes = window.HERO_CAKES;
  const AUTOPLAY_MS = 6000;

  const $ = (s) => document.querySelector(s);
  const titleEl = $("#title");
  const descEl = $("#desc");
  const cupStage = $("#cupStage");
  const thumbsEl = $("#thumbs");
  const marqueeTrack = $("#marqueeTrack");
  const particlesEl = $("#particles");
  const progressBar = $("#progressBar");

  let current = 0;
  let busy = true;
  let currentCup = null;
  let currentParticles = [];
  let marqueeTween = null;
  let autoplay = null;
  const mouse = { x: 0, y: 0 };

  const preload = (src) =>
    new Promise((res) => {
      const i = new Image();
      i.onload = i.onerror = res;
      i.src = src;
    });

  // ---------- Crisp inline SVG pastry sparkles / petals (NO coffee beans!) ----------
  const PARTICLE_SVG = {
    blue: `<svg viewBox="0 0 40 40" fill="none"><path d="M20 3L23.5 16.5L37 20L23.5 23.5L20 37L16.5 23.5L3 20L16.5 16.5L20 3Z" fill="rgba(255,255,255,0.85)" stroke="rgba(37,80,116,0.22)" stroke-width="1"/></svg>`,
    berry: `<svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="14" fill="rgba(255,255,255,0.72)" stroke="rgba(155,199,232,0.55)" stroke-width="1.5"/><circle cx="15" cy="14" r="4" fill="rgba(255,255,255,0.95)"/></svg>`,
    matcha: `<svg viewBox="0 0 40 40" fill="none"><path d="M32 8C20 8 10 16 8 32C24 30 32 20 32 8Z" fill="rgba(130,174,116,0.45)" stroke="rgba(53,92,50,0.28)" stroke-width="1.2"/></svg>`,
    butter: `<svg viewBox="0 0 40 40" fill="none"><rect x="10" y="10" width="20" height="20" rx="6" transform="rotate(20 20 20)" fill="rgba(255,244,214,0.82)" stroke="rgba(184,120,56,0.28)" stroke-width="1.2"/></svg>`,
  };

  // ---------- Thumbnails ----------
  cakes.forEach((d, i) => {
    const b = document.createElement("button");
    b.className = "thumb";
    b.setAttribute("role", "tab");
    b.setAttribute("aria-label", `${d.titleTop} ${d.titleBottom}`);
    b.innerHTML = `<img src="${d.image}" alt="${d.titleTop}">`;
    b.addEventListener("click", () => goTo(i));
    thumbsEl.appendChild(b);
  });
  const thumbs = [...thumbsEl.children];

  // ---------- Helpers dựng chữ ----------
  function renderTitle(d) {
    titleEl.innerHTML = `<span class="line"><span>${d.titleTop}</span></span><span class="line"><span>${d.titleBottom}</span></span>`;
    return titleEl.querySelectorAll(".line > span");
  }
  function renderDesc(d) {
    descEl.innerHTML = d.desc
      .split(" ")
      .map((w) => `<span class="w">${w}</span>`)
      .join(" ");
    return descEl.querySelectorAll(".w");
  }
  function renderMarquee(d) {
    const text = d.marquee;
    marqueeTrack.innerHTML = Array.from({ length: 6 }, () => `<span class="marquee__item">${text}</span>`).join("");
    if (marqueeTween) marqueeTween.kill();
    gsap.set(marqueeTrack, { x: 0 });
    marqueeTween = gsap.to(marqueeTrack, {
      x: () => -marqueeTrack.scrollWidth / 2,
      duration: 42,
      ease: "none",
      repeat: -1,
    });
  }
  function makeCup(d) {
    const el = document.createElement("div");
    el.className = "cup";
    el.innerHTML = `<img src="${d.image}" alt="${d.titleTop} ${d.titleBottom}">`;
    cupStage.appendChild(el);
    return el;
  }

  // ---------- Hạt ánh sáng / cánh lá pastel bay nhẹ ----------
  const LAYOUT = [
    { x: 5, y: 20, s: 28, depth: 0.85, r: -15 },
    { x: 25, y: 12, s: 20, depth: 0.35, r: 20 },
    { x: 35, y: 78, s: 24, depth: 0.5, r: 40 },
    { x: 64, y: 22, s: 26, depth: 0.55, r: -10 },
    { x: 88, y: 12, s: 32, depth: 0.85, r: 30 },
    { x: 10, y: 84, s: 30, depth: 0.9, r: 15 },
    { x: 78, y: 72, s: 22, depth: 0.4, r: 50 },
    { x: 56, y: 88, s: 26, depth: 0.65, r: -35 },
  ];
  const LAYOUT_MOBILE = [
    { x: 4, y: 42, s: 24, depth: 0.8, r: -15 },
    { x: 86, y: 38, s: 24, depth: 0.8, r: 30 },
    { x: 12, y: 66, s: 18, depth: 0.4, r: 20 },
    { x: 80, y: 68, s: 20, depth: 0.5, r: 45 },
  ];

  function spawnParticles(d, { instant = false } = {}) {
    const isMobile = window.innerWidth < 720;
    const svg = PARTICLE_SVG[d.particle] || PARTICLE_SVG.blue;
    return (isMobile ? LAYOUT_MOBILE : LAYOUT).map((p, idx) => {
      const el = document.createElement("div");
      el.className = "particle" + (p.depth > 0.8 ? " is-front" : "");
      el.style.width = p.s + "px";
      el.style.left = p.x + "vw";
      el.style.top = p.y + "vh";
      el.style.opacity = (0.45 + p.depth * 0.45).toFixed(2);
      el.innerHTML = svg;
      el.dataset.depth = p.depth;
      particlesEl.appendChild(el);

      const inner = el.firstElementChild;
      gsap.set(inner, { rotation: p.r });
      const float = gsap.to(inner, {
        y: `+=${8 + p.depth * 12}`,
        x: `+=${(idx % 2 ? -1 : 1) * (4 + p.depth * 5)}`,
        rotation: p.r + (idx % 2 ? -16 : 16),
        duration: 3.4 + (idx % 4) * 0.7,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay: idx * 0.15,
      });
      el._float = float;

      if (!instant) {
        gsap.fromTo(
          el,
          { y: 60, opacity: 0, scale: 0.5 },
          { y: 0, opacity: 0.45 + p.depth * 0.45, scale: 1, duration: 1.1, ease: "expo.out", delay: 0.15 + idx * 0.04 }
        );
      }
      return el;
    });
  }

  function removeParticles(list) {
    list.forEach((el, idx) => {
      gsap.to(el, {
        y: -70,
        opacity: 0,
        scale: 0.5,
        duration: 0.7,
        ease: "power2.in",
        delay: idx * 0.02,
        onComplete: () => {
          el._float && el._float.kill();
          el.remove();
        },
      });
    });
  }

  // ---------- Chuyển dòng bánh ----------
  function setActive(i) {
    thumbs.forEach((t, k) => {
      t.classList.toggle("is-active", k === i);
      t.setAttribute("aria-selected", k === i);
    });
    const d = cakes[i];
    document.body.dataset.theme = d.id;
    document.documentElement.style.setProperty("--accent", d.accent);
  }

  function goTo(i, { fromAuto = false } = {}) {
    if (busy || i === current) {
      if (!fromAuto) restartAutoplay();
      return;
    }
    busy = true;
    const dir = i > current || (current === cakes.length - 1 && i === 0) ? 1 : -1;
    const next = cakes[i];
    current = i;
    setActive(i);
    restartAutoplay();

    const tl = gsap.timeline({ defaults: { ease: "power3.inOut" }, onComplete: () => (busy = false) });

    tl.to(titleEl.querySelectorAll(".line > span"), { yPercent: -110, opacity: 0, duration: 0.55, stagger: 0.07, ease: "power3.in" }, 0);
    tl.to(descEl.querySelectorAll(".w"), { y: -10, opacity: 0, duration: 0.4, stagger: 0.005, ease: "power2.in" }, 0);
    tl.to(".hero__actions", { opacity: 0, y: -8, duration: 0.35, ease: "power2.in" }, 0.08);

    tl.to(marqueeTrack, { opacity: 0, duration: 0.5, ease: "power2.in" }, 0);
    tl.add(() => renderMarquee(next), 0.55);
    tl.fromTo(marqueeTrack, { opacity: 0 }, { opacity: 1, duration: 0.9, ease: "power2.out" }, 0.6);

    const oldCup = currentCup;
    if (oldCup) {
      tl.to(oldCup, { yPercent: -50 - 28 * dir, opacity: 0, scale: 0.88, rotation: -5 * dir, duration: 0.8, ease: "power3.in" }, 0.05);
      tl.add(() => oldCup.remove());
    }
    const newCup = makeCup(next);
    currentCup = newCup;
    gsap.set(newCup, { xPercent: -50, yPercent: -50, left: "50%", top: "50%" });
    tl.fromTo(
      newCup,
      { yPercent: -50 + 42 * dir, opacity: 0, scale: 0.9, rotation: 6 * dir },
      { yPercent: -50, opacity: 1, scale: 1, rotation: 0, duration: 1.2, ease: "expo.out" },
      0.45
    );

    removeParticles(currentParticles);
    tl.add(() => (currentParticles = spawnParticles(next)), 0.3);

    tl.add(() => {
      const lines = renderTitle(next);
      const words = renderDesc(next);
      gsap.fromTo(lines, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.09, ease: "expo.out" });
      gsap.fromTo(words, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.008, ease: "power3.out", delay: 0.16 });
      gsap.fromTo(".hero__actions", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", delay: 0.28 });
    }, 0.58);
  }

  // ---------- Autoplay + thanh tiến độ ----------
  function restartAutoplay() {
    if (autoplay) autoplay.kill();
    autoplay = gsap.fromTo(
      progressBar,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: AUTOPLAY_MS / 1000,
        ease: "none",
        onComplete: () => goTo((current + 1) % cakes.length, { fromAuto: true }),
      }
    );
  }
  thumbsEl.addEventListener("mouseenter", () => autoplay && autoplay.pause());
  thumbsEl.addEventListener("mouseleave", () => autoplay && onHome() && autoplay.resume());
  document.addEventListener("visibilitychange", () => {
    if (!autoplay) return;
    document.hidden || !onHome() ? autoplay.pause() : autoplay.resume();
  });

  // ---------- Điều khiển phím, cuộn, vuốt ----------
  const onHome = () => (document.body.dataset.view || "home") === "home";
  const nextSlide = () => onHome() && goTo((current + 1) % cakes.length);
  const prevSlide = () => onHome() && goTo((current - 1 + cakes.length) % cakes.length);
  window.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") nextSlide();
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") prevSlide();
  });
  let wheelLock = false;
  window.addEventListener(
    "wheel",
    (e) => {
      if (!onHome() || wheelLock || Math.abs(e.deltaY) < 25) return;
      wheelLock = true;
      e.deltaY > 0 ? nextSlide() : prevSlide();
      setTimeout(() => (wheelLock = false), 1400);
    },
    { passive: true }
  );
  let touchX = null;
  window.addEventListener("touchstart", (e) => (touchX = e.touches[0].clientX), { passive: true });
  window.addEventListener("touchend", (e) => {
    if (touchX === null || !onHome()) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) dx < 0 ? nextSlide() : prevSlide();
    touchX = null;
  });

  // ---------- Parallax mượt theo chuột ----------
  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX / window.innerWidth - 0.5;
    mouse.y = e.clientY / window.innerHeight - 0.5;
  });
  const cupX = gsap.quickTo(cupStage, "x", { duration: 1.2, ease: "power3.out" });
  const cupRot = gsap.quickTo(cupStage, "rotation", { duration: 1.2, ease: "power3.out" });
  const mqY = gsap.quickTo(".marquee", "y", { duration: 1.4, ease: "power3.out" });
  gsap.ticker.add(() => {
    cupX(mouse.x * 14);
    cupRot(mouse.x * 1.8);
    mqY(mouse.y * -12);
    currentParticles.forEach((el) => {
      const d = +el.dataset.depth;
      const svg = el.firstElementChild;
      if (svg) svg.style.translate = `${(-mouse.x * 46 * d).toFixed(1)}px ${(-mouse.y * 32 * d).toFixed(1)}px`;
    });
  });

  // ---------- Menu mobile ----------
  $("#burger").addEventListener("click", (e) => {
    e.currentTarget.classList.toggle("is-open");
    $("#nav").classList.toggle("is-open");
  });

  window.HomeSlider = {
    pause: () => autoplay && autoplay.pause(),
    resume: () => autoplay && autoplay.resume(),
  };

  // ---------- Intro mở đầu nhanh & mượt ----------
  async function init() {
    const d = cakes[0];
    setActive(0);
    renderMarquee(d);
    const lines = renderTitle(d);
    const words = renderDesc(d);
    currentCup = makeCup(d);
    gsap.set(currentCup, { xPercent: -50, yPercent: -50, left: "50%", top: "50%" });

    await preload(d.image);
    Promise.all(cakes.slice(1).map((c) => preload(c.image)));

    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.from(".bg", { opacity: 0, duration: 0.6, ease: "power2.out" }, 0)
      .from(marqueeTrack, { opacity: 0, x: 120, duration: 1.1, ease: "power3.out" }, 0.05)
      .from(currentCup, { yPercent: 14, opacity: 0, scale: 0.92, duration: 1.0 }, 0.08)
      .from(".hero__eyebrow", { y: 10, opacity: 0, duration: 0.6 }, 0.14)
      .from(lines, { yPercent: 105, opacity: 0, duration: 0.8, stagger: 0.08 }, 0.18)
      .from(words, { y: 10, opacity: 0, duration: 0.5, stagger: 0.006, ease: "power3.out" }, 0.3)
      .from(".hero__actions", { y: 10, opacity: 0, duration: 0.65 }, 0.42)
      .from(".tagline", { y: 12, opacity: 0, duration: 0.7 }, 0.25)
      .from(".tagline-desc", { y: 12, opacity: 0, duration: 0.7 }, 0.32)
      .from(".thumb", { y: 22, opacity: 0, duration: 0.7, stagger: 0.06, clearProps: "transform,opacity" }, 0.38)
      .from(".progress, .socials a", { opacity: 0, duration: 0.6, stagger: 0.05 }, 0.55)
      .add(() => (currentParticles = spawnParticles(d)), 0.18)
      .add(() => {
        busy = false;
        restartAutoplay();
        if (!onHome()) autoplay.pause();
      }, 0.85);
  }

  init();
})();
