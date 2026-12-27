// ============================================================================
// M'Vie Cake — Hero Slider & GSAP Cinematic Animations (Glacé Architecture)
// ============================================================================
(() => {
  const cakes = window.HERO_CAKES;
  const PSRC = window.PARTICLE_SRC;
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

  // ---------- Hạt / lá bay tạo chiều sâu ----------
  const LAYOUT = [
    { x: 3, y: 18, s: 64, depth: 0.9, r: -30 },
    { x: 26, y: 8, s: 32, depth: 0.3, r: 20 },
    { x: 33, y: 30, s: 28, depth: 0.25, r: 60 },
    { x: 62, y: 26, s: 44, depth: 0.5, r: -10 },
    { x: 88, y: 6, s: 58, depth: 0.85, r: 40 },
    { x: 8, y: 86, s: 58, depth: 0.95, r: 15 },
    { x: 52, y: 6, s: 26, depth: 0.2, r: -40 },
    { x: 80, y: 62, s: 28, depth: 0.25, r: 75 },
    { x: 58, y: 90, s: 48, depth: 0.7, r: -60 },
    { x: 44, y: 60, s: 22, depth: 0.15, r: 30 },
  ];
  const LAYOUT_MOBILE = [
    { x: -4, y: 42, s: 54, depth: 0.9, r: -30 },
    { x: 84, y: 38, s: 48, depth: 0.85, r: 40 },
    { x: 12, y: 54, s: 26, depth: 0.3, r: 20 },
    { x: 74, y: 52, s: 28, depth: 0.35, r: 60 },
    { x: 28, y: 44, s: 20, depth: 0.2, r: -40 },
    { x: 64, y: 66, s: 22, depth: 0.25, r: 75 },
    { x: 4, y: 70, s: 36, depth: 0.6, r: -60 },
    { x: 88, y: 72, s: 32, depth: 0.55, r: 30 },
  ];

  function spawnParticles(d, { instant = false } = {}) {
    const isMobile = window.innerWidth < 720;
    const list = (isMobile ? LAYOUT_MOBILE : LAYOUT).map((p, idx) => {
      const el = document.createElement("div");
      el.className = "particle" + (p.depth > 0.8 ? " is-front" : "");
      const size = p.s * (d.particle === "lemon" ? 0.9 : d.particle === "leaf" ? 0.8 : 0.82);
      el.style.width = size + "px";
      el.style.left = p.x + "vw";
      el.style.top = p.y + "vh";
      el.style.filter = `blur(${((1 - p.depth) * 3).toFixed(1)}px) brightness(${0.55 + p.depth * 0.45})`;
      el.innerHTML = `<img src="${PSRC[d.particle]}" alt="">`;
      el.dataset.depth = p.depth;
      particlesEl.appendChild(el);

      const inner = el.firstElementChild;
      gsap.set(inner, { rotation: p.r });
      const float = gsap.to(inner, {
        y: `+=${8 + p.depth * 14}`,
        x: `+=${(idx % 2 ? -1 : 1) * (4 + p.depth * 6)}`,
        rotation: p.r + (idx % 2 ? -14 : 14),
        duration: 3 + (idx % 4) * 0.7,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay: idx * 0.15,
      });
      el._float = float;

      if (!instant) {
        gsap.fromTo(
          el,
          { y: window.innerHeight * (0.35 + p.depth * 0.4), opacity: 0, rotation: (idx % 2 ? 1 : -1) * 120, scale: 0.6 },
          { y: 0, opacity: 1, rotation: 0, scale: 1, duration: 1.4 + p.depth * 0.4, ease: "expo.out", delay: 0.25 + idx * 0.045 }
        );
      }
      return el;
    });
    return list;
  }

  function removeParticles(list) {
    list.forEach((el, idx) => {
      const depth = +el.dataset.depth;
      gsap.to(el, {
        y: -window.innerHeight * (0.35 + depth * 0.5),
        x: (idx % 2 ? 1 : -1) * 60 * depth,
        rotation: (idx % 2 ? -1 : 1) * 160,
        opacity: 0,
        duration: 1 + depth * 0.3,
        ease: "power3.in",
        delay: idx * 0.025,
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

    // 1. Chữ cũ bay lên + mờ
    tl.to(titleEl.querySelectorAll(".line > span"), { yPercent: -110, opacity: 0, duration: 0.6, stagger: 0.08, ease: "power3.in" }, 0);
    tl.to(descEl.querySelectorAll(".w"), { y: -12, opacity: 0, filter: "blur(4px)", duration: 0.45, stagger: 0.006, ease: "power2.in" }, 0);
    tl.to(".hero__actions", { opacity: 0, y: -10, duration: 0.4, ease: "power2.in" }, 0.1);

    // 2. Marquee phía sau
    tl.to(marqueeTrack, { opacity: 0, filter: "blur(10px)", duration: 0.6, ease: "power2.in" }, 0);
    tl.add(() => renderMarquee(next), 0.65);
    tl.fromTo(marqueeTrack, { opacity: 0, filter: "blur(10px)" }, { opacity: 1, filter: "blur(0px)", duration: 1.2, ease: "power2.out" }, 0.7);

    // 3. Bánh cũ bay lên, bánh mới trồi lên
    const oldCup = currentCup;
    if (oldCup) {
      tl.to(oldCup, { yPercent: -35 * dir, opacity: 0, scale: 0.86, rotation: -6 * dir, filter: "blur(8px)", duration: 0.95, ease: "power3.in" }, 0.05);
      tl.add(() => oldCup.remove());
    }
    const newCup = makeCup(next);
    currentCup = newCup;
    gsap.set(newCup, { xPercent: -50, yPercent: -50, left: "50%", top: "50%" });
    tl.fromTo(
      newCup,
      { yPercent: -50 + 60 * dir, opacity: 0, scale: 0.9, rotation: 8 * dir, filter: "blur(6px)" },
      { yPercent: -50, opacity: 1, scale: 1, rotation: 0, filter: "blur(0px)", duration: 1.4, ease: "expo.out" },
      0.55
    );

    // 4. Hạt bay
    removeParticles(currentParticles);
    tl.add(() => (currentParticles = spawnParticles(next)), 0.35);

    // 5. Chữ mới
    tl.add(() => {
      const lines = renderTitle(next);
      const words = renderDesc(next);
      gsap.fromTo(lines, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1, stagger: 0.1, ease: "expo.out" });
      gsap.fromTo(words, { y: 14, opacity: 0, filter: "blur(4px)" }, { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.8, stagger: 0.01, ease: "power3.out", delay: 0.2 });
      gsap.fromTo(".hero__actions", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", delay: 0.35 });
    }, 0.7);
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
    cupX(mouse.x * 16);
    cupRot(mouse.x * 2.0);
    mqY(mouse.y * -14);
    currentParticles.forEach((el) => {
      const d = +el.dataset.depth;
      const img = el.firstElementChild;
      img.style.translate = `${(-mouse.x * 54 * d).toFixed(1)}px ${(-mouse.y * 36 * d).toFixed(1)}px`;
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

  // ---------- Intro mở đầu (Nhanh & mượt, không giữ ẩn header khi vào subpage) ----------
  async function init() {
    const d = cakes[0];
    setActive(0);
    renderMarquee(d);
    const lines = renderTitle(d);
    const words = renderDesc(d);
    currentCup = makeCup(d);
    gsap.set(currentCup, { xPercent: -50, yPercent: -50, left: "50%", top: "50%" });

    // Preload ảnh đầu tiên ngay, các ảnh sau tải ngầm
    await preload(d.image);
    Promise.all([...cakes.slice(1).map((c) => preload(c.image)), ...Object.values(PSRC).map(preload)]);

    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.from(".bg", { opacity: 0, duration: 0.7, ease: "power2.out" }, 0)
      .from(marqueeTrack, { opacity: 0, x: 140, duration: 1.3, ease: "power3.out" }, 0.05)
      .from(currentCup, { yPercent: 18, opacity: 0, scale: 0.9, rotation: 4, duration: 1.15 }, 0.1)
      .from(".hero__eyebrow", { y: 12, opacity: 0, duration: 0.65 }, 0.18)
      .from(lines, { yPercent: 105, opacity: 0, duration: 0.85, stagger: 0.08 }, 0.22)
      .from(words, { y: 10, opacity: 0, duration: 0.55, stagger: 0.008, ease: "power3.out" }, 0.35)
      .from(".hero__actions", { y: 12, opacity: 0, duration: 0.7 }, 0.48)
      .from(".tagline", { y: 14, opacity: 0, duration: 0.75 }, 0.3)
      .from(".tagline-desc", { y: 14, opacity: 0, duration: 0.75 }, 0.38)
      .from(".thumb", { y: 26, opacity: 0, duration: 0.75, stagger: 0.06, clearProps: "transform,opacity" }, 0.45)
      .from(".progress, .socials a", { opacity: 0, duration: 0.7, stagger: 0.06 }, 0.6)
      .add(() => (currentParticles = spawnParticles(d)), 0.2)
      .add(() => {
        busy = false;
        restartAutoplay();
        if (!onHome()) autoplay.pause();
      }, 0.95);
  }

  init();
})();
