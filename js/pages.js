// ============================================================================
// M'Vie Cake — Thực Đơn, Đặt Bánh (Chọn Size), Giỏ Hàng & Gửi Đơn Messenger
// ============================================================================
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const vnd = (n) => new Intl.NumberFormat("vi-VN").format(n) + "đ";
  const VIEWS = ["home", "menu", "shop", "contact"];
  const STORE = window.MVIE_STORE;

  // ================= THỰC ĐƠN (HÀNG NGÀY + SINH NHẬT) =================
  function renderMenuCards(list, targetSel) {
    $(targetSel).innerHTML = list
      .map(
        (c) => `
      <article class="menu-cat">
        <img class="menu-cat__img" src="${c.image}" alt="${c.category}" loading="lazy">
        <div>
          <h3>${c.category}</h3>
          <p class="menu-cat__note">${c.note}</p>
          ${c.items
            .map(
              (i) => `
            <div class="menu-item">
              <div class="menu-item__row">
                <span>${i.name}</span>
                <span class="menu-item__dots"></span>
                <span class="menu-item__price">${i.priceText || vnd(i.price) + (i.unit ? " " + i.unit : "")}</span>
              </div>
              <p class="menu-item__desc">${i.desc}</p>
            </div>`
            )
            .join("")}
        </div>
      </article>`
      )
      .join("");
  }

  renderMenuCards(window.MENU_DAILY, "#menuDailyGrid");
  renderMenuCards(window.MENU_BIRTHDAY, "#menuBirthdayGrid");

  // ================= ĐẶT BÁNH (SHOP) =================
  const products = window.PRODUCTS;
  const byId = Object.fromEntries(products.map((p) => [p.id, p]));
  const selectedOpt = Object.fromEntries(products.map((p) => [p.id, 0]));

  $("#shopGrid").innerHTML = products
    .map((p) => {
      const opt0 = p.options[0];
      const optsHtml =
        p.options.length > 1
          ? `<div class="product__opts" data-opts="${p.id}">
              ${p.options
                .map(
                  (o, idx) =>
                    `<button type="button" class="opt-chip${idx === 0 ? " is-active" : ""}" data-pid="${p.id}" data-oidx="${idx}">${o.label}</button>`
                )
                .join("")}
            </div>`
          : "";

      return `
      <article class="product" data-type="${p.type}" data-id="${p.id}">
        <div class="product__media">
          <span class="product__tag">${p.tag}</span>
          <img src="${p.image}" alt="${p.name}" loading="lazy">
        </div>
        <div class="product__body">
          <h3 class="product__name">${p.name}</h3>
          <p class="product__desc">${p.desc}</p>
          ${optsHtml}
          <div class="product__foot">
            <span class="product__price" data-price="${p.id}">${vnd(opt0.price)}</span>
            <button type="button" class="add-btn" data-add="${p.id}">Thêm vào giỏ</button>
          </div>
        </div>
      </article>`;
    })
    .join("");

  // Lọc danh mục sản phẩm (chống kẹt animation khi bấm nhanh)
  $("#filters").addEventListener("click", (e) => {
    const btn = e.target.closest(".filter");
    if (!btn || btn.classList.contains("is-active")) return;
    $$(".filter").forEach((f) => f.classList.toggle("is-active", f === btn));
    const f = btn.dataset.filter;
    const cards = $$(".product");
    gsap.killTweensOf(cards);
    const shown = cards.filter((c) => f === "all" || c.dataset.type === f);
    cards.forEach((c) => {
      c.style.display = shown.includes(c) ? "" : "none";
      c.style.opacity = "";
      c.style.transform = "";
    });
    gsap.fromTo(shown, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.03, ease: "power3.out", clearProps: "transform,opacity" });
  });

  // Chọn size / phân loại ngay trên thẻ bánh
  $("#shopGrid").addEventListener("click", (e) => {
    const chip = e.target.closest(".opt-chip");
    if (chip) {
      const pid = chip.dataset.pid;
      const oidx = Number(chip.dataset.oidx);
      selectedOpt[pid] = oidx;
      const wrap = chip.parentElement;
      $$(".opt-chip", wrap).forEach((c) => c.classList.toggle("is-active", c === chip));
      const priceEl = $(`[data-price="${pid}"]`);
      if (priceEl) priceEl.textContent = vnd(byId[pid].options[oidx].price);
      return;
    }

    const btn = e.target.closest("[data-add]");
    if (!btn) return;
    const pid = btn.dataset.add;
    const oidx = selectedOpt[pid] || 0;
    addToCart(pid, oidx, btn.closest(".product").querySelector(".product__media img"));
    btn.classList.add("is-added");
    btn.textContent = "Đã thêm ✓";
    setTimeout(() => {
      btn.classList.remove("is-added");
      btn.textContent = "Thêm vào giỏ";
    }, 1200);
  });

  // ================= GIỎ HÀNG =================
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem("mvie-glace-cart") || "{}"); } catch (_) { cart = {}; }
  const save = () => { try { localStorage.setItem("mvie-glace-cart", JSON.stringify(cart)); } catch (_) {} };

  const countEl = $("#cartCount");
  function parseKey(key) {
    const [pid, idxStr] = key.split("::");
    const p = byId[pid];
    if (!p) return null;
    const opt = p.options[Number(idxStr)] || p.options[0];
    return { p, opt };
  }

  function renderCart() {
    const keys = Object.keys(cart).filter((k) => parseKey(k) && cart[k] > 0);
    const count = keys.reduce((s, k) => s + cart[k], 0);
    const total = keys.reduce((s, k) => s + cart[k] * parseKey(k).opt.price, 0);

    countEl.textContent = count;
    countEl.classList.toggle("has-items", count > 0);
    $("#cartEmpty").hidden = keys.length > 0;
    $("#cartTotal").textContent = vnd(total);
    $("#checkoutBtn").disabled = keys.length === 0;

    $("#cartList").innerHTML = keys
      .map((k) => {
        const { p, opt } = parseKey(k);
        return `<li class="cart-item">
          <img src="${p.image}" alt="${p.name}">
          <div>
            <div class="cart-item__name">${p.name}</div>
            <div class="cart-item__opt">${opt.label}</div>
            <div class="cart-item__price">${vnd(opt.price)}</div>
          </div>
          <div class="qty">
            <button data-dec="${k}" aria-label="Bớt">−</button>
            <span>${cart[k]}</span>
            <button data-inc="${k}" aria-label="Thêm">+</button>
          </div>
        </li>`;
      })
      .join("");
  }

  function addToCart(pid, oidx, sourceImg) {
    const key = `${pid}::${oidx}`;
    const p = byId[pid];
    const opt = p.options[oidx] || p.options[0];
    cart[key] = (cart[key] || 0) + 1;
    save();
    flyToCart(sourceImg, () => {
      renderCart();
      countEl.classList.remove("bump");
      void countEl.offsetWidth;
      countEl.classList.add("bump");
    });
    toast(`Đã thêm ${p.name} (${opt.label})`);
  }

  // Ảnh bánh bay mượt vào giỏ
  function flyToCart(img, done) {
    if (!img) return done();
    const from = img.getBoundingClientRect();
    const to = $("#cartBtn").getBoundingClientRect();
    const clone = img.cloneNode();
    Object.assign(clone.style, {
      position: "fixed", left: from.left + "px", top: from.top + "px",
      width: from.width + "px", height: from.height + "px",
      objectFit: "contain", zIndex: 60, pointerEvents: "none", margin: 0,
    });
    document.body.appendChild(clone);
    gsap.timeline({ onComplete: () => { clone.remove(); done(); } })
      .to(clone, { y: -36, scale: 0.82, duration: 0.24, ease: "power2.out" })
      .to(clone, {
        x: to.left + to.width / 2 - (from.left + from.width / 2),
        y: to.top + to.height / 2 - (from.top + from.height / 2),
        scale: 0.08, opacity: 0.4, rotation: 22,
        duration: 0.72, ease: "power3.in",
      });
  }

  $("#cartList").addEventListener("click", (e) => {
    const inc = e.target.closest("[data-inc]");
    const dec = e.target.closest("[data-dec]");
    if (inc) cart[inc.dataset.inc]++;
    if (dec && --cart[dec.dataset.dec] <= 0) delete cart[dec.dataset.dec];
    if (inc || dec) { save(); renderCart(); }
  });

  const openCart = () => document.body.classList.add("cart-open");
  const closeCart = () => document.body.classList.remove("cart-open");
  $("#cartBtn").addEventListener("click", openCart);
  $("#cartClose").addEventListener("click", closeCart);
  $("#cartOverlay").addEventListener("click", closeCart);
  window.addEventListener("keydown", (e) => e.key === "Escape" && closeCart());

  // Gửi đơn thật qua Messenger M'Vie Cake
  $("#checkoutBtn").addEventListener("click", async () => {
    const keys = Object.keys(cart).filter((k) => parseKey(k) && cart[k] > 0);
    if (!keys.length) return;
    let total = 0;
    const lines = keys.map((k, idx) => {
      const { p, opt } = parseKey(k);
      const sub = opt.price * cart[k];
      total += sub;
      return `${idx + 1}. ${p.name} (${opt.label}) x${cart[k]} = ${vnd(sub)}`;
    });
    const orderMsg =
      `🎂 ĐƠN ĐẶT BÁNH M’VIE CAKE\n` +
      `--------------------------\n` +
      lines.join("\n") +
      `\n--------------------------\n` +
      `Tạm tính: ${vnd(total)}\n` +
      `Nhờ tiệm xác nhận đơn giúp mình nhé!`;

    try { await navigator.clipboard.writeText(orderMsg); } catch (_) {}
    toast("Đã copy đơn hàng! Đang mở Messenger M’Vie Cake...");
    setTimeout(() => {
      window.open(STORE.messengerUrl, "_blank", "noopener,noreferrer");
    }, 450);
  });

  renderCart();

  // Toast
  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("is-show"), 2600);
  }

  // ================= FORM LIÊN HỆ / ĐẶT BÁNH =================
  const form = $("#contactForm");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const errEl = $("#formError");
    const fields = { name: $("#cName"), phone: $("#cPhone"), message: $("#cMsg") };
    Object.values(fields).forEach((f) => f.parentElement.classList.remove("is-invalid"));
    let err = "";
    if (!fields.name.value.trim()) { err = "Vui lòng nhập tên của bạn."; fields.name.parentElement.classList.add("is-invalid"); }
    else if (fields.phone.value.trim().length < 8) { err = "Vui lòng nhập số điện thoại hợp lệ."; fields.phone.parentElement.classList.add("is-invalid"); }
    else if (fields.message.value.trim().length < 4) { err = "Vui lòng ghi rõ loại bánh hoặc yêu cầu."; fields.message.parentElement.classList.add("is-invalid"); }
    errEl.textContent = err;
    if (err) {
      gsap.fromTo(form, { x: -8 }, { x: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
      return;
    }

    const msgText =
      `💌 YÊU CẦU TƯ VẤN / ĐẶT BÁNH M’VIE CAKE\n` +
      `Khách hàng: ${fields.name.value.trim()}\n` +
      `SĐT/Zalo: ${fields.phone.value.trim()}\n` +
      `Nhu cầu: ${$("#cTopic").value}\n` +
      `Nội dung: ${fields.message.value.trim()}`;
    try { await navigator.clipboard.writeText(msgText); } catch (_) {}

    const ok = $("#formSuccess");
    ok.hidden = false;
    gsap.fromTo(ok, { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.6, ease: "expo.out" });
    gsap.fromTo(ok.children, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, delay: 0.1, ease: "expo.out" });
    setTimeout(() => {
      gsap.to(ok, { opacity: 0, duration: 0.4, onComplete: () => { ok.hidden = true; form.reset(); } });
    }, 5500);
  });

  // ================= CHUYỂN TRANG CURTAIN (Chống kẹt khi bấm chuyển tab nhanh) =================
  const views = Object.fromEntries($$(".view").map((v) => [v.dataset.view, v]));
  const curtain = $("#curtain");
  let currentView = null;
  let pageTl = null;

  function setNav(name) {
    $$("[data-link]").forEach((a) => a.classList.toggle("is-active", a.dataset.link === name));
    $("#nav").classList.remove("is-open");
    $("#burger").classList.remove("is-open");
  }

  function animateIn(name) {
    const v = views[name];
    if (name === "home") {
      gsap.killTweensOf(".hero > section");
      gsap.fromTo(".hero > section", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, stagger: 0.07, ease: "power3.out", clearProps: "transform,opacity" });
      return;
    }
    const items = $$("[data-anim], .menu-cat, .product:not([style*='none'])", v);
    gsap.killTweensOf(items);
    gsap.fromTo(items, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.03, ease: "power3.out", clearProps: "transform,opacity" });
  }

  function swap(name) {
    Object.entries(views).forEach(([k, v]) => (v.hidden = k !== name));
    document.body.dataset.view = name;
    if (views[name].scrollTo) views[name].scrollTop = 0;
    name === "home" ? window.HomeSlider && window.HomeSlider.resume() : window.HomeSlider && window.HomeSlider.pause();
  }

  function show(name, { instant = false } = {}) {
    if (!VIEWS.includes(name)) name = "home";
    if (name === currentView) return;
    setNav(name);
    closeCart();
    if (pageTl) {
      pageTl.kill();
      pageTl = null;
      gsap.set(curtain, { scaleY: 0 });
    }
    if (instant || currentView === null) {
      currentView = name;
      swap(name);
      if (name !== "home") animateIn(name);
      return;
    }
    currentView = name;
    pageTl = gsap.timeline({ onComplete: () => (pageTl = null) })
      .set(curtain, { transformOrigin: "bottom" })
      .to(curtain, { scaleY: 1, duration: 0.36, ease: "power3.inOut" })
      .add(() => swap(name))
      .set(curtain, { transformOrigin: "top" })
      .to(curtain, { scaleY: 0, duration: 0.44, ease: "power3.inOut" })
      .add(() => animateIn(name), "-=0.25");
  }

  const fromHash = () => (location.hash || "#home").slice(1);
  window.addEventListener("hashchange", () => show(fromHash()));
  $$("[data-link]").forEach((a) => a.addEventListener("click", () => setNav(a.dataset.link)));
  show(fromHash(), { instant: true });
})();
