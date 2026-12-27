// ============================================================================
// M'Vie Cake — Hero Slider & GSAP Smooth Animations (Zero-Glitch Edition)
// ============================================================================
(() => {
  const cakes = window.HERO_CAKES;
  const AUTOPLAY_MS = 6500;

  const $ = (s) => document.querySelector(s);
  const titleEl = $("#title");
  const descEl = $("#desc");
  const cupStage = $("#cupStage");
  const thumbsEl = $("#thumbs");
  const marqueeTrack = $("#marqueeTrack");
  const particlesEl = $("#particles");
  const progressBar = $("#progressBar");

  let current = 0;
  let slideTl = null;
  let currentCup = null;
  let currentParticles = [];
  let marqueeTween = null;
  let autoplay = null;

  const preload = (src) =>
    new Promise((res) => {
      const i = new Image();
      i.onload = i.onerror = res;
      i.src = src;
    });

  // ---------- Crisp inline SVG pastry sparkles / petals ----------
  const PARTICLE_SVG = {
    blue: `<svg viewBox="0 0 40 40" fill="none"><path d="M20 3L23.5 16.5L37 20L23.5 23.5L20 37L16.5 23.5L3 20L16.5 16.5L20 3Z" fill="rgba(255,255,255,0.85)" stroke="rgba(29,68,102,0.22)" stroke-width="1"/></svg>`,
    berry: `<svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="14" fill="rgba(255,255,255,0.72)" stroke="rgba(155,199,232,0.55)" stroke-width="1.5"/><circle cx="15" cy="14" r="4" fill="rgba(255,255,255,0.95)"/></svg>`,
    matcha: `<svg viewBox="0 0 40 40" fill="none"><path d="M32 8C20 8 10 16 8 32C24 30 32 20 32 8Z" fill="rgba(130,174,116,0.45)" stroke="rgba(53,92,50,0.28)" stroke-width="1.2"/></svg>`,
    butter: `<svg viewBox="0 0 40 40" fill="none"><rect x="10" y="10" width="20" height="20" rx="6" transform="rotate(20 20 20)" fill="rgba(255,244,214,0.82)" stroke="rgba(184,120,56,0.28)" stroke-width="1.2"/></svg>`,
  };

  // ---------- Thumbnails ----------
  cakes.forEach((d, i) => {
    const b = document.createElement("button");
    b.className = "thumb";
    b.type = "button";
    b.setAttribute("role", "tab");
    b.setAttribute("aria-label", `${d.titleTop} ${d.titleBottom}`);
    b.innerHTML = `<img src="${d.image}" alt="${d.titleTop}">`;
    b.addEventListener("click", () => goTo(i));
    thumbsEl.appendChild(b);
  });
  const thumbs = [...thumbsEl.children];

  // ---------- Helpers ----------
  function renderTitle(d) {
    titleEl.innerHTML = `<span class="line"><span>${d.titleTop}</span></span><span class="line"><span>${d.titleBottom}</span></span>`;
    return titleEl.querySelectorAll(".line > span");
  }
  function renderDesc(d) {
    descEl.textContent = d.desc;
    return descEl;
  }
  function renderMarquee(d) {
    const text = d.marquee;
    marqueeTrack.innerHTML = Array.from({ length: 6 }, () => `<span class="marquee__item">${text}</span>`).join("");
    if (marqueeTween) marqueeTween.kill();
    gsap.set(marqueeTrack, { x: 0 });
    marqueeTween = gsap.to(marqueeTrack, {
      x: () => -marqueeTrack.scrollWidth / 2,
      duration: 46,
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

  // ---------- Subtle floating particles ----------
  const LAYOUT = [
    { x: 5, y: 22, s: 24, depth: 0.8, r: -15 },
    { x: 24, y: 12, s: 18, depth: 0.35, r: 20 },
    { x: 66, y: 20, s: 22, depth: 0.55, r: -10 },
    { x: 88, y: 14, s: 28, depth: 0.85, r: 30 },
    { x: 9, y: 82, s: 26, depth: 0.9, r: 15 },
    { x: 80, y: 74, s: 20, depth: 0.45, r: 45 },
  ];
  const LAYOUT_MOBILE = [
    { x: 5, y: 42, s: 20, depth: 0.8, r: -15 },
    { x: 86, y: 40, s: 20, depth: 0.8, r: 30 },
    { x: 12, y: 68, s: 16, depth: 0.4, r: 20 },
    { x: 82, y: 68, s: 18, depth: 0.5, r: 45 },
  ];

  function clearParticlesNow() {
    currentParticles.forEach((el) => {
      el._float && el._float.kill();
      gsap.killTweensOf(el);
      el.remove();
    });
    currentParticles = [];
  }

  function spawnParticles(d) {
    clearParticlesNow();
    const isMobile = window.innerWidth < 720;
    const svg = PARTICLE_SVG[d.particle] || PARTICLE_SVG.blue;
    currentParticles = (isMobile ? LAYOUT_MOBILE : LAYOUT).map((p, idx) => {
      const el = document.createElement("div");
      el.className = "particle";
      el.style.width = p.s + "px";
      el.style.left = p.x + "vw";
      el.style.top = p.y + "vh";
      el.innerHTML = svg;
      el.dataset.depth = p.depth;
      particlesEl.appendChild(el);

      const inner = el.firstElementChild;
      gsap.set(inner, { rotation: p.r });
      el._float = gsap.to(inner, {
        y: `+=${7 + p.depth * 10}`,
        x: `+=${(idx % 2 ? -1 : 1) * (3 + p.depth * 4)}`,
        rotation: p.r + (idx % 2 ? -12 : 12),
        duration: 3.6 + (idx % 3) * 0.8,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay: idx * 0.12,
      });

      gsap.fromTo(
        el,
        { y: 24, opacity: 0, scale: 0.6 },
        { y: 0, opacity: 0.42 + p.depth * 0.42, scale: 1, duration: 0.75, ease: "power3.out", delay: idx * 0.03 }
      );
      return el;
    });
  }

  // ---------- Active Theme ----------
  function setActive(i) {
    thumbs.forEach((t, k) => {
      t.classList.toggle("is-active", k === i);
      t.setAttribute("aria-selected", k === i);
    });
    const d = cakes[i];
    document.body.dataset.theme = d.id;
    document.documentElement.style.setProperty("--accent", d.accent);
  }

  // ---------- Chuyển slide mượt mà, KHÔNG kẹt / KHÔNG mờ chồng ----------
  function goTo(i, { fromAuto = false } = {}) {
    if (i === current) {
      if (!fromAuto) restartAutoplay();
      return;
    }

    // Hủy animation cũ ngay nếu người dùng bấm nhanh liên tục
    if (slideTl) {
      slideTl.kill();
      slideTl = null;
    }
    gsap.killTweensOf([titleEl, descEl, ".hero__actions", marqueeTrack, ...cupStage.children]);

    const dir = i > current || (current === cakes.length - 1 && i === 0) ? 1 : -1;
    const next = cakes[i];
    current = i;
    setActive(i);
    restartAutoplay();

    // Dọn sạch các cup cũ thừa nếu có
    const existingCups = [...cupStage.children];
    const oldCup = existingCups.pop() || null;
    existingCups.forEach((c) => c.remove());

    const tl = gsap.timeline();
    slideTl = tl;

    // 1. Thoát mượt chữ + bánh cũ (0.0s -> 0.36s)
    tl.to(titleEl.querySelectorAll(".line > span"), { yPercent: -105, opacity: 0, duration: 0.32, stagger: 0.04, ease: "power2.in" }, 0);
    tl.to(descEl, { y: -10, opacity: 0, duration: 0.28, ease: "power2.in" }, 0);
    tl.to(".hero__actions", { y: -8, opacity: 0, duration: 0.26, ease: "power2.in" }, 0.04);
    tl.to(marqueeTrack, { opacity: 0, duration: 0.3, ease: "power2.in" }, 0);

    if (oldCup) {
      tl.to(oldCup, { y: -36 * dir, opacity: 0, scale: 0.92, duration: 0.36, ease: "power2.in" }, 0);
      tl.add(() => oldCup.remove(), 0.37);
    }

    // 2. Đổi nội dung & bánh mới vào sau khi bánh cũ đã thoát sạch (0.38s -> 1.05s)
    tl.add(() => {
      renderMarquee(next);
      const lines = renderTitle(next);
      renderDesc(next);
      spawnParticles(next);

      const newCup = makeCup(next);
      currentCup = newCup;

      gsap.fromTo(marqueeTrack, { opacity: 0 }, { opacity: 1, duration: 0.7, ease: "power2.out" });
      gsap.fromTo(
        newCup,
        { y: 40 * dir, opacity: 0, scale: 0.92 },
        { y: 0, opacity: 1, scale: 1, duration: 0.85, ease: "expo.out", clearProps: "transform" }
      );
      gsap.fromTo(
        lines,
        { yPercent: 105, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.72, stagger: 0.07, ease: "expo.out", clearProps: "transform" }
      );
      gsap.fromTo(
        descEl,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, delay: 0.1, ease: "power3.out", clearProps: "transform" }
      );
      gsap.fromTo(
        ".hero__actions",
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, delay: 0.18, ease: "power3.out", clearProps: "transform" }
      );
    }, 0.38);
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
        onComplete: () => onHome() && goTo((current + 1) % cakes.length, { fromAuto: true }),
      }
    );
  }
  thumbsEl.addEventListener("mouseenter", () => autoplay && autoplay.pause());
  thumbsEl.addEventListener("mouseleave", () => autoplay && onHome() && autoplay.resume());
  document.addEventListener("visibilitychange", () => {
    if (!autoplay) return;
    document.hidden || !onHome() ? autoplay.pause() : autoplay.resume();
  });

  // ---------- Điều khiển phím & vuốt ngang mobile ----------
  const onHome = () => (document.body.dataset.view || "home") === "home";
  const nextSlide = () => onHome() && goTo((current + 1) % cakes.length);
  const prevSlide = () => onHome() && goTo((current - 1 + cakes.length) % cakes.length);

  window.addEventListener("keydown", (e) => {
    if (!onHome()) return;
    if (e.key === "ArrowRight") nextSlide();
    if (e.key === "ArrowLeft") prevSlide();
  });

  let touchX = null;
  let touchY = null;
  window.addEventListener("touchstart", (e) => {
    touchX = e.touches[0].clientX;
    touchY = e.touches[0].clientY;
  }, { passive: true });
  window.addEventListener("touchend", (e) => {
    if (touchX === null || !onHome()) return;
    const dx = e.changedTouches[0].clientX - touchX;
    const dy = e.changedTouches[0].clientY - touchY;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      dx < 0 ? nextSlide() : prevSlide();
    }
    touchX = null;
    touchY = null;
  });

  // ---------- Parallax nhẹ chỉ chạy khi chuột di chuyển ở trang Home ----------
  const cupX = gsap.quickTo(cupStage, "x", { duration: 0.9, ease: "power3.out" });
  const cupY = gsap.quickTo(cupStage, "y", { duration: 0.9, ease: "power3.out" });
  window.addEventListener("mousemove", (e) => {
    if (!onHome()) return;
    const mx = e.clientX / window.innerWidth - 0.5;
    const my = e.clientY / window.innerHeight - 0.5;
    cupX(mx * 12);
    cupY(my * 8);
  }, { passive: true });

  // ---------- Menu mobile ----------
  $("#burger").addEventListener("click", (e) => {
    e.currentTarget.classList.toggle("is-open");
    $("#nav").classList.toggle("is-open");
  });

  window.HomeSlider = {
    pause: () => autoplay && autoplay.pause(),
    resume: () => autoplay && autoplay.resume(),
  };

  // ---------- Intro mở đầu siêu mượt, không giật ----------
  async function init() {
    const d = cakes[0];
    setActive(0);
    renderMarquee(d);
    const lines = renderTitle(d);
    renderDesc(d);
    currentCup = makeCup(d);

    await preload(d.image);
    Promise.all(cakes.slice(1).map((c) => preload(c.image)));

    spawnParticles(d);

    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.fromTo(currentCup, { y: 24, opacity: 0, scale: 0.94 }, { y: 0, opacity: 1, scale: 1, duration: 0.9, clearProps: "transform" }, 0.05)
      .fromTo(".hero__eyebrow", { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, clearProps: "transform" }, 0.08)
      .fromTo(lines, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.75, stagger: 0.08, clearProps: "transform" }, 0.12)
      .fromTo(descEl, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, clearProps: "transform" }, 0.22)
      .fromTo(".hero__actions", { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, clearProps: "transform" }, 0.3)
      .fromTo(".tagline, .tagline-desc", { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, stagger: 0.07, clearProps: "transform" }, 0.18)
      .fromTo(".thumb", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, stagger: 0.05, clearProps: "transform,opacity" }, 0.28)
      .add(() => {
        restartAutoplay();
        if (!onHome()) autoplay.pause();
      }, 0.6);
  }

  init();
})();
