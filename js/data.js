// ============================================================================
// M'Vie Cake — Dữ liệu sản phẩm đồng bộ 100% từ Menu V7 & Menu Bánh Sinh Nhật
// ============================================================================

window.MVIE_STORE = {
  name: "M’Vie Cake",
  tagline: "Ngọt Dịu Thanh Mát",
  taglineSub: "Làm mới thủ công mỗi ngày tại An Thạnh 73, Thuận An.\nÍt ngọt, thanh béo từ bơ sữa nhập & trứng tươi loại 1.",
  address: "An Thạnh 73, Thuận An, TP. HCM / Bình Dương",
  hours: "09:00 – 20:30 · Nhận order mỗi ngày",
  preorderNote: "Bánh sinh nhật vui lòng đặt trước 1–2 ngày để tiệm chuẩn bị chu đáo nhất.",
  facebookUrl: "https://www.facebook.com/profile.php?id=61589434797320",
  messengerUrl: "https://m.me/61589434797320",
  mapsUrl: "https://maps.google.com/?cid=7208207137531774292",
  mapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2568.1132289326024!2d106.69651170981918!3d10.9481456260313!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3174d7005a9e705f%3A0x64087ad7c83fc554!2sM'Vie%20Cake!5e1!3m2!1svi!2s!4v1792040624750!5m2!1svi!2s"
};

// ---------- 4 Món Chủ Đạo Hiển Thị Ở Hero (Tương Ứng 4 Tone Màu M'Vie Cake) ----------
window.HERO_CAKES = [
  {
    id: "gatoflan",
    titleTop: "Gato Flan",
    titleBottom: "& Choco Caramel",
    desc: "Cốt bánh sô-cô-la mềm ẩm hoà quyện cùng lớp flan caramel béo mịn tan chảy. Ngọt dịu thanh nhẹ, có size nhỏ 30K và ổ lớn sinh nhật.",
    marquee: "Gato Flan Choco Caramel",
    image: "assets/cakes/bday_gato_flan.webp",
    particle: "bean",
    accent: "#d9b078",
    shopFilter: "gatoflan",
  },
  {
    id: "pannacotta",
    titleTop: "Panna Cotta",
    titleBottom: "& Kem Sữa Tươi",
    desc: "Hũ panna cotta mát lạnh béo nhẹ cùng sốt dâu, chanh dây, việt quất tươi — và dòng bánh kem sữa tươi sinh nhật thanh ngọt đặc trưng M’Vie.",
    marquee: "M'Vie Panna Cotta",
    image: "assets/cakes/studio_panna_cotta.webp",
    particle: "lemon",
    accent: "#9bc7e8",
    shopFilter: "pannacotta",
  },
  {
    id: "matcha",
    titleTop: "Gato Flan",
    titleBottom: "& Matcha Nhật",
    desc: "Trà xanh matcha đậm hương thanh chát nhẹ kết hợp lớp flan sữa tươi mịn màng. Lựa chọn hoàn hảo cho tín đồ ít ngọt.",
    marquee: "Ceremonial Matcha Flan",
    image: "assets/cakes/round_matcha_large.webp",
    particle: "leaf",
    accent: "#b7c98a",
    shopFilter: "gatoflan",
  },
  {
    id: "bltm",
    titleTop: "Bông Lan",
    titleBottom: "& Trứng Muối Phô Mai",
    desc: "Cốt bông lan mềm xốp phủ đầy chà bông, sốt dầu trứng sánh mịn và phô mai viên béo ngậy. Có tô 750ml, 1000ml và ổ sinh nhật.",
    marquee: "Bông Lan Trứng Muối",
    image: "assets/cakes/bday_bltm.webp",
    particle: "lemon",
    accent: "#e5b869",
    shopFilter: "bltm",
  },
];

window.PARTICLE_SRC = {
  bean: "assets/cakes/coffee-bean.webp",
  leaf: "assets/cakes/leaf.webp",
  lemon: "assets/cakes/lemon.webp",
};

// ---------- Trang Thực Đơn (Menu V7 Hàng Ngày) ----------
window.MENU_DAILY = [
  {
    category: "Gato Flan",
    note: "Bánh tươi mỗi ngày · Ít ngọt thanh béo",
    image: "assets/cakes/oval_choco_small.webp",
    items: [
      { name: "Gato Flan Choco Nhỏ", desc: "Bánh hình oval nhỏ gọn · 1 cái", price: 30000 },
      { name: "Gato Flan Matcha Nhỏ", desc: "Cốt trà xanh đậm vị · 1 cái", price: 30000 },
      { name: "Gato Flan Choco Lớn", desc: "Ổ tròn trụ ăn gia đình · 1 cái", price: 160000 },
      { name: "Gato Flan Matcha Lớn", desc: "Ổ tròn trụ matcha flan · 1 cái", price: 180000 },
    ],
  },
  {
    category: "Panna Cotta",
    note: "Sốt trái cây tươi · Chanh dây, Dâu, Việt quất",
    image: "assets/cakes/studio_panna_cotta.webp",
    items: [
      { name: "Panna Cotta Lẻ (50ml / 120ml)", desc: "Hũ 50ml: 8K · Hũ 120ml: 12K", priceText: "8K / 12K" },
      { name: "Combo 6 Hũ Tiết Kiệm", desc: "Hũ 50ml: 45K · Hũ 120ml: 65K", priceText: "45K / 65K" },
      { name: "Combo 10 Hũ Tiệc Trà", desc: "Hũ 50ml: 75K · Hũ 120ml: 115K", priceText: "75K / 115K" },
      { name: "Combo 20 Hũ Sự Kiện", desc: "Hũ 50ml: 155K · Hũ 120ml: 235K", priceText: "155K / 235K" },
    ],
  },
  {
    category: "Bánh Su Kem",
    note: "Vỏ mềm thơm bơ · Nhân kem vani béo mịn",
    image: "assets/cakes/sukem_box_6.webp",
    items: [
      { name: "Su Kem Hộp 6 Bánh", desc: "Hộp gọn xinh ăn vặt mỗi ngày", price: 35000 },
      { name: "Su Kem Hộp 9 Bánh", desc: "Hộp kraft thắt nơ xanh pastel", price: 50000 },
      { name: "Su Kem Hộp 12 Bánh", desc: "12 bánh tròn vàng nướng mới mỗi ngày", price: 65000 },
    ],
  },
  {
    category: "Bông Lan Trứng Muối",
    note: "Full chà bông · Sốt dầu trứng · Phô mai viên",
    image: "assets/cakes/bltm_750.webp",
    items: [
      { name: "Bông Lan Tô 750ml", desc: "Tô giấy đầy ắp chà bông & phô mai viên", price: 45000 },
      { name: "Bông Lan Tô 1000ml", desc: "Tô lớn full phô mai & trứng muối béo ngậy", price: 70000 },
    ],
  },
];

// ---------- Trang Thực Đơn (Menu Bánh Sinh Nhật Đặt Trước 1-2 Ngày) ----------
window.MENU_BIRTHDAY = [
  {
    category: "01 · Bánh Kem Sữa",
    note: "Kem sữa tươi ít ngọt thanh nhẹ · Cốt bông lan mềm ẩm",
    image: "assets/cakes/bday_kem_sua.webp",
    items: [
      { name: "Size 12cm", desc: "Nhỏ xinh 2–3 người", price: 180000 },
      { name: "Size 14cm", desc: "Tiệc ấm cúng 4–5 người", price: 220000 },
      { name: "Size 16cm", desc: "Phổ biến nhất 6–8 người", price: 280000 },
      { name: "Size 18cm", desc: "Tiệc gia đình 8–10 người", price: 350000 },
      { name: "Size 20cm", desc: "Ổ lớn tiệc đông 10–14 người", price: 400000 },
    ],
  },
  {
    category: "02 · Bông Lan Trứng Muối",
    note: "Full chà bông · Sốt dầu trứng · Phô mai viên béo ngậy",
    image: "assets/cakes/bday_bltm.webp",
    items: [
      { name: "Size 14cm", desc: "Ổ sinh nhật tặng kèm nến & dao đĩa", price: 200000 },
      { name: "Size 16cm", desc: "Trang trí đầy đặn phô mai & trứng muối", price: 245000 },
      { name: "Size 18cm", desc: "Ổ tiệc gia đình béo thơm", price: 280000 },
      { name: "Size 20cm", desc: "Ổ lớn tiệc sinh nhật & văn phòng", price: 330000 },
    ],
  },
  {
    category: "03 · Bánh Sinh Nhật Gato Flan",
    note: "Cốt Choco / Matcha mềm ẩm · Flan caramel béo mịn",
    image: "assets/cakes/bday_gato_flan.webp",
    items: [
      { name: "Size 14cm", desc: "Best Seller · Kèm trái cây & phụ kiện tiệc", price: 180000 },
      { name: "Size 16cm", desc: "Chọn cốt Choco hoặc Matcha", price: 220000 },
      { name: "Size 18cm", desc: "Ổ tiệc sinh nhật sang trọng", price: 280000 },
      { name: "Size 20cm", desc: "Ổ đại tiệc thơm mịn mát lạnh", price: 375000 },
    ],
  },
  {
    category: "04 · Bánh Su Kem Sinh Nhật",
    note: "Set hộp hoặc tháp su kem decor theo concept sinh nhật",
    image: "assets/cakes/bday_su_kem.webp",
    items: [
      { name: "Su Kem Decor Mẫu Cơ Bản", desc: "Vẽ mặt cười cute, chữ chúc mừng", price: 10000, unit: "/ bánh" },
      { name: "Su Kem Decor Kem Tươi", desc: "Kèm kẹo cốm, nón sinh nhật xinh xắn", price: 11000, unit: "/ bánh" },
      { name: "Su Kem Trái Cây & Oreo", desc: "Dâu tây, nho xanh, cam hoặc Oreo", price: 12000, unit: "/ bánh" },
      { name: "Su Kem Full Topping Cao Cấp", desc: "Trái cây tươi, chà bông & decor theo yêu cầu", price: 13000, unit: "/ bánh" },
    ],
  },
];

// ---------- Trang Đặt Bánh (Shop — Đầy đủ phân loại chọn size & thêm vào giỏ) ----------
window.PRODUCTS = [
  {
    id: "gato-choco-small",
    type: "gatoflan",
    tag: "Bánh Ngày",
    name: "Gato Flan Choco Nhỏ",
    desc: "Cốt sô-cô-la mềm ẩm, flan caramel béo mịn",
    image: "assets/cakes/oval_choco_small.webp",
    options: [
      { label: "1 Cái Nhỏ", price: 30000 },
      { label: "Ổ Lớn Tròn Trụ", price: 160000 }
    ]
  },
  {
    id: "gato-matcha-small",
    type: "gatoflan",
    tag: "Bánh Ngày",
    name: "Gato Flan Matcha Nhỏ",
    desc: "Hương trà xanh Nhật thanh dịu kết hợp flan tươi",
    image: "assets/cakes/oval_matcha_small.webp",
    options: [
      { label: "1 Cái Nhỏ", price: 30000 },
      { label: "Ổ Lớn Tròn Trụ", price: 180000 }
    ]
  },
  {
    id: "panna-le",
    type: "pannacotta",
    tag: "Mát Lạnh",
    name: "Panna Cotta Sốt Tươi",
    desc: "Chanh dây, dâu tây, việt quất thanh mát",
    image: "assets/cakes/studio_panna_cotta.webp",
    options: [
      { label: "Hũ 50ml", price: 8000 },
      { label: "Hũ 120ml", price: 12000 }
    ]
  },
  {
    id: "panna-combo-6",
    type: "pannacotta",
    tag: "Combo 6",
    name: "Combo 6 Hũ Panna Cotta",
    desc: "Mix 3 vị sốt trái cây tươi tự nấu",
    image: "assets/cakes/panna_passion.webp",
    options: [
      { label: "6 Hũ 50ml", price: 45000 },
      { label: "6 Hũ 120ml", price: 65000 }
    ]
  },
  {
    id: "panna-combo-10",
    type: "pannacotta",
    tag: "Combo 10",
    name: "Combo 10 Hũ Panna Cotta",
    desc: "Gói tiết kiệm cho tiệc trà & gia đình",
    image: "assets/cakes/panna_berry.webp",
    options: [
      { label: "10 Hũ 50ml", price: 75000 },
      { label: "10 Hũ 120ml", price: 115000 }
    ]
  },
  {
    id: "panna-combo-20",
    type: "pannacotta",
    tag: "Combo 20",
    name: "Combo 20 Hũ Panna Cotta",
    desc: "Ưu đãi lớn cho tiệc sinh nhật & văn phòng",
    image: "assets/cakes/panna_blue.webp",
    options: [
      { label: "20 Hũ 50ml", price: 155000 },
      { label: "20 Hũ 120ml", price: 235000 }
    ]
  },
  {
    id: "sukem-6",
    type: "sukem",
    tag: "Su Kem",
    name: "Su Kem Hộp 6 Bánh",
    desc: "Vỏ mềm thơm bơ, nhân kem vani béo mịn",
    image: "assets/cakes/sukem_box_6.webp",
    options: [
      { label: "Hộp 6 Bánh", price: 35000 }
    ]
  },
  {
    id: "sukem-9",
    type: "sukem",
    tag: "Su Kem",
    name: "Su Kem Hộp 9 Bánh",
    desc: "Hộp kraft thắt nơ xanh pastel làm quà xinh",
    image: "assets/cakes/sukem_box_9.webp",
    options: [
      { label: "Hộp 9 Bánh", price: 50000 }
    ]
  },
  {
    id: "sukem-12",
    type: "sukem",
    tag: "Best Seller",
    name: "Su Kem Hộp 12 Bánh",
    desc: "12 bánh tròn vàng nướng mới mỗi ngày",
    image: "assets/cakes/sukem_box_12.webp",
    options: [
      { label: "Hộp 12 Bánh", price: 65000 }
    ]
  },
  {
    id: "bltm-bowl",
    type: "bltm",
    tag: "Bông Lan",
    name: "Bông Lan Trứng Muối",
    desc: "Full chà bông, sốt dầu trứng & phô mai viên",
    image: "assets/cakes/bltm_750.webp",
    options: [
      { label: "Tô 750ml", price: 45000 },
      { label: "Tô 1000ml", price: 70000 }
    ]
  },
  {
    id: "bday-kem-sua",
    type: "birthday",
    tag: "Đặt Trước",
    name: "Bánh Kem Sữa Sinh Nhật",
    desc: "Kem sữa tươi ít ngọt · Tặng kèm nến & dao đĩa",
    image: "assets/cakes/bday_kem_sua.webp",
    options: [
      { label: "12cm", price: 180000 },
      { label: "14cm", price: 220000 },
      { label: "16cm", price: 280000 },
      { label: "18cm", price: 350000 },
      { label: "20cm", price: 400000 }
    ]
  },
  {
    id: "bday-bltm",
    type: "birthday",
    tag: "Đặt Trước",
    name: "Sinh Nhật Bông Lan Trứng Muối",
    desc: "Full chà bông, trứng muối & phô mai viên béo ngậy",
    image: "assets/cakes/bday_bltm.webp",
    options: [
      { label: "14cm", price: 200000 },
      { label: "16cm", price: 245000 },
      { label: "18cm", price: 280000 },
      { label: "20cm", price: 330000 }
    ]
  },
  {
    id: "bday-gato-flan",
    type: "birthday",
    tag: "Đặt Trước",
    name: "Sinh Nhật Gato Flan",
    desc: "Cốt Choco / Matcha · Flan caramel béo mịn",
    image: "assets/cakes/bday_gato_flan.webp",
    options: [
      { label: "14cm", price: 180000 },
      { label: "16cm", price: 220000 },
      { label: "18cm", price: 280000 },
      { label: "20cm", price: 375000 }
    ]
  },
  {
    id: "bday-su-kem",
    type: "birthday",
    tag: "Đặt Trước",
    name: "Bánh Su Kem Sinh Nhật",
    desc: "Set hộp / tháp su kem decor mặt cười & trái cây",
    image: "assets/cakes/bday_su_kem.webp",
    options: [
      { label: "Set 12 (10K)", price: 120000 },
      { label: "Set 16 (11K)", price: 176000 },
      { label: "Set 16 (12K)", price: 192000 },
      { label: "Set 16 (13K)", price: 208000 }
    ]
  }
];
