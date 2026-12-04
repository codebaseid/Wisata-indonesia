const PHOTO_URLS = {
  uluwatu: "https://images.unsplash.com/photo-1752153417364-2e41ffac2db3?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE0fHx8ZW58MHx8fHx8",
  cliffTemple: "https://images.unsplash.com/photo-1772796029861-9d9c17734929?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  ulunDanu: "https://images.unsplash.com/photo-1774960693655-33ca35130bbd?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  seaTemple: "https://images.unsplash.com/photo-1767935656873-5a52d0202cd3?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  sunsetTemple: "https://images.unsplash.com/photo-1766854276952-92d53949d10d?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  mountain: "https://plus.unsplash.com/premium_photo-1730035377575-67e5522b09c9?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  culture: "https://plus.unsplash.com/premium_photo-1677829177642-30def98b0963?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  coast: "https://plus.unsplash.com/premium_photo-1668883189152-d771c402c385?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxM2MyMDI3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
};

const destinations = [
  {
    name: "Pura Luhur Uluwatu", place: "Badung, Bali", region: "Bali", category: "Budaya & Warisan",
    image: PHOTO_URLS.uluwatu, position: "center 55%", time: "Apr – Okt",
    description: "Pura sakral di ujung tebing, berpadu dengan cakrawala Samudra Hindia.",
    story: "Berdiri anggun di atas tebing yang menghadap Samudra Hindia, Uluwatu menghadirkan perpaduan spiritualitas dan panorama laut yang tak terlupakan. Saat matahari turun, langit senja menjadi panggung bagi siluet pura dan pertunjukan Kecak.",
    attractions: ["Tebing Samudra Hindia", "Tari Kecak senja", "Panorama matahari terbenam"],
    tip: "Kenakan kain sarung di area pura, datang sebelum senja, dan jaga barang bawaan dari monyet."
  },
  {
    name: "Tanah Lot", place: "Tabanan, Bali", region: "Bali", category: "Pantai & Bahari",
    image: PHOTO_URLS.cliffTemple, position: "center 54%", time: "Apr – Okt",
    description: "Pura di atas karang yang tampak mengapung saat ombak pasang.",
    story: "Di pesisir barat Bali, Tanah Lot berdiri di atas formasi batu karang yang dipahat ombak. Saat air laut surut, jalur berbatu terbuka; ketika pasang, pura tampak terpisah dari daratan dan menjadi siluet ikonik.",
    attractions: ["Pura di atas karang", "Kolam air suci", "Langit jingga pesisir"],
    tip: "Cek waktu pasang-surut sebelum berkunjung dan nikmati matahari terbenam dari jalur tebing."
  },
  {
    name: "Pura Ulun Danu Bratan", place: "Bedugul, Bali", region: "Bali", category: "Budaya & Warisan",
    image: PHOTO_URLS.ulunDanu, position: "center 48%", time: "Apr – Okt",
    description: "Pura danau yang seolah mengapung di antara kabut dan pegunungan.",
    story: "Di tepi Danau Bratan yang sejuk, kompleks pura ini berpadu dengan air tenang dan latar pegunungan Bedugul. Kabut pagi yang tipis memberi suasana hening pada lanskap yang telah menjadi salah satu wajah Bali.",
    attractions: ["Pemandangan Danau Bratan", "Udara pegunungan", "Taman dan pura tepi air"],
    tip: "Datang pagi untuk suasana lebih tenang dan udara sejuk; bawa lapisan pakaian hangat."
  },
  {
    name: "Pura Batu Bolong", place: "Tabanan, Bali", region: "Bali", category: "Pantai & Bahari",
    image: PHOTO_URLS.seaTemple, position: "center 55%", time: "Mei – Sep",
    description: "Lengkung batu karang dan pura kecil yang menyambut debur laut.",
    story: "Sebuah lengkung alami pada batu karang menjadi bingkai khas Pura Batu Bolong. Terletak di pesisir yang dramatis, tempat ini memperlihatkan bagaimana lanskap laut dan ruang spiritual berpaut erat dalam kehidupan Bali.",
    attractions: ["Lengkung karang alami", "Pura di bibir pantai", "Ombak Samudra Hindia"],
    tip: "Pilih alas kaki yang nyaman untuk jalur berbatu dan patuhi batas aman di tepi tebing."
  },
  {
    name: "Senja di Uluwatu", place: "Pecatu, Bali", region: "Bali", category: "Pantai & Bahari",
    image: PHOTO_URLS.sunsetTemple, position: "center 50%", time: "Apr – Okt",
    description: "Siluet pura dan tebing menjadi bingkai senja di ujung selatan Bali.",
    story: "Ketika cahaya sore menghangat, tebing kapur Uluwatu dan garis laut membentuk panorama senja yang khas. Pemandangan ini menjadi pengingat sederhana tentang indahnya melambat dan menyaksikan hari berakhir.",
    attractions: ["Pemandangan senja", "Garis tebing pesisir", "Siluet pura"],
    tip: "Periksa jadwal pertunjukan dan datang lebih awal untuk mendapat tempat dengan pandangan leluasa."
  },
  {
    name: "Pegunungan Nusantara", place: "Bali & kepulauan Indonesia", region: "Kepulauan Indonesia", category: "Pegunungan & Alam",
    image: PHOTO_URLS.mountain, position: "center 55%", time: "Apr – Okt",
    description: "Lereng hijau dan punggung gunung mengajak menjelajah udara yang lebih sejuk.",
    story: "Dari dataran tinggi Bali hingga pegunungan di berbagai pulau, lanskap hijau Indonesia menghadirkan ruang untuk berjalan, mengamati alam, dan menikmati perubahan warna langit. Setiap jalur punya ritme dan cerita yang berbeda.",
    attractions: ["Lanskap perbukitan", "Udara sejuk", "Jalur jelajah alam"],
    tip: "Gunakan pemandu lokal untuk jalur yang belum dikenal dan cek cuaca sebelum memulai perjalanan."
  },
  {
    name: "Warisan Arsitektur Bali", place: "Bali", region: "Bali", category: "Budaya & Warisan",
    image: PHOTO_URLS.culture, position: "center 50%", time: "Sepanjang tahun",
    description: "Detail arsitektur dan suasana pura merekam tradisi yang terus hidup.",
    story: "Gerbang, ukiran batu, dan tata ruang pura memperlihatkan keterampilan serta nilai yang diwariskan lintas generasi. Mengunjungi situs budaya dengan penuh hormat membuka kesempatan untuk memahami hubungan masyarakat dengan alam dan keyakinannya.",
    attractions: ["Detail ukiran tradisional", "Arsitektur pura", "Ruang budaya yang hidup"],
    tip: "Pilih pakaian yang sopan, ikuti aturan setempat, dan tanyakan sebelum memotret kegiatan ibadah."
  },
  {
    name: "Pesisir Tropis Indonesia", place: "Kepulauan Indonesia", region: "Nusantara", category: "Pantai & Bahari",
    image: PHOTO_URLS.coast, position: "center 58%", time: "Apr – Okt",
    description: "Pantai berpasir, air jernih, dan garis pesisir tropis yang menenangkan.",
    story: "Ribuan pulau membentangkan pesisir dengan karakter berbeda: ada teluk yang tenang, pantai berpasir putih, hingga tepian berbatu yang terbuka ke laut lepas. Keindahan ini mengajak kita menikmati laut sekaligus merawatnya.",
    attractions: ["Pemandangan laut tropis", "Garis pantai beragam", "Suasana pulau"],
    tip: "Bawa kembali sampah, gunakan tabir surya ramah terumbu, dan hormati ruang hidup masyarakat pesisir."
  },
  {
    name: "Tebing Karang Selatan", place: "Pesisir selatan Bali", region: "Bali", category: "Pantai & Bahari",
    image: PHOTO_URLS.cliffTemple, position: "center 68%", time: "Apr – Okt",
    description: "Hamparan biru dan batu karang menghadirkan wajah pesisir yang megah.",
    story: "Pesisir selatan Bali terkenal dengan tebing kapur yang langsung bertemu Samudra Hindia. Dari atas, garis ombak dan batu karang menyusun panorama luas yang berubah mengikuti cahaya sepanjang hari.",
    attractions: ["Tebing kapur pesisir", "Ombak laut lepas", "Panorama dari atas bukit"],
    tip: "Tetap berada di jalur yang ditandai dan hindari berdiri terlalu dekat dengan bibir tebing."
  },
  {
    name: "Dataran Tinggi Berkabut", place: "Kepulauan Indonesia", region: "Nusantara", category: "Pegunungan & Alam",
    image: PHOTO_URLS.mountain, position: "center 38%", time: "Mei – Sep",
    description: "Kabut pagi, lembah hijau, dan bentang alam yang terasa begitu lapang.",
    story: "Dataran tinggi Indonesia menyimpan kebun, hutan, dan lembah yang diselimuti kabut pagi. Perjalanan perlahan di wilayah ini memberi kesempatan untuk berjumpa dengan lanskap sekaligus kehidupan masyarakat setempat.",
    attractions: ["Kabut pagi di lembah", "Pemandangan perbukitan", "Kehidupan desa pegunungan"],
    tip: "Siapkan jaket ringan dan dukung usaha lokal dengan menggunakan jasa pemandu dari sekitar."
  }
];

const galleryItems = [
  { title: "Pura Luhur Uluwatu", place: "Bali · Pesisir selatan", image: PHOTO_URLS.uluwatu, position: "center 55%" },
  { title: "Karang di tepi samudra", place: "Bali · Pesisir barat", image: PHOTO_URLS.cliffTemple, position: "center 55%" },
  { title: "Danau di bawah pegunungan", place: "Bedugul · Bali", image: PHOTO_URLS.ulunDanu, position: "center 48%" },
  { title: "Lanskap hijau Nusantara", place: "Pegunungan Indonesia", image: PHOTO_URLS.mountain, position: "center 56%" },
  { title: "Warisan arsitektur", place: "Bali · Budaya", image: PHOTO_URLS.culture, position: "center 50%" },
  { title: "Pesisir tropis", place: "Kepulauan Indonesia", image: PHOTO_URLS.coast, position: "center 58%" },
  { title: "Pura karang di laut", place: "Bali · Pesisir", image: PHOTO_URLS.seaTemple, position: "center 54%" },
  { title: "Senja di atas tebing", place: "Uluwatu · Bali", image: PHOTO_URLS.sunsetTemple, position: "center 50%" }
];

const fallbackSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"><defs><linearGradient id="s" x2="0" y2="1"><stop stop-color="#b9d1c7"/><stop offset="1" stop-color="#f0d8b8"/></linearGradient></defs><rect width="1200" height="800" fill="url(#s)"/><circle cx="920" cy="170" r="72" fill="#f3c58e" opacity=".85"/><path d="M0 500 260 290l190 160 210-240 250 260 150-135 140 130v335H0Z" fill="#668579"/><path d="M0 575q190-100 390 0t410 0 400 0v225H0Z" fill="#567f79"/><path d="M0 650q190-65 390 0t410 0 400 0v150H0Z" fill="#88aaa0"/><path d="M515 475h175v155H515zM495 474l108-128 108 128z" fill="#f2e7d2"/><path d="M566 510h73v120h-73zM590 545h26v40h-26z" fill="#b87951"/><path d="M500 640h205v17H500z" fill="#355747"/><text x="600" y="730" text-anchor="middle" fill="#fff" font-family="Georgia,serif" font-size="29" letter-spacing="8">PESONA NUSANTARA</text></svg>`;
const fallbackImage = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(fallbackSvg)}`;

function useImageFallback(image) {
  image.onerror = null;
  image.src = fallbackImage;
}

function createImage(source, alt, className, position) {
  const image = document.createElement("img");
  image.src = source;
  image.alt = alt;
  image.className = className || "";
  image.loading = "lazy";
  image.onerror = () => useImageFallback(image);
  if (position) image.style.objectPosition = position;
  return image;
}

const grid = document.querySelector("#destination-grid");
const emptyState = document.querySelector("#empty-state");
const resultCount = document.querySelector("#result-count");
const searchInput = document.querySelector("#site-search");
const filterButtons = [...document.querySelectorAll(".filter-chip")];
const modalBackdrop = document.querySelector("#modal-backdrop");
const modal = document.querySelector("#showcase-modal");
const modalContent = document.querySelector("#modal-content");
const modalClose = document.querySelector(".modal-close");
let activeFilter = "Semua";
let activeGalleryIndex = 0;
let lastFocusedElement = null;

window.useImageFallback = useImageFallback;

function renderDestinations() {
  const query = searchInput.value.trim().toLocaleLowerCase("id");
  const filtered = destinations.filter((item) => {
    const matchesCategory = activeFilter === "Semua" || item.category === activeFilter;
    const searchText = [item.name, item.place, item.region, item.category, item.description, item.story, ...item.attractions].join(" ").toLocaleLowerCase("id");
    return matchesCategory && (!query || searchText.includes(query));
  });

  grid.replaceChildren();
  filtered.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "destination-card";
    card.style.animationDelay = `${Math.min(index * 45, 270)}ms`;

    const imageWrap = document.createElement("div");
    imageWrap.className = "card-image-wrap";
    imageWrap.append(createImage(item.image, item.name, "card-image", item.position));
    const category = document.createElement("span");
    category.className = "card-category";
    category.textContent = item.category;
    imageWrap.append(category);

    const body = document.createElement("div");
    body.className = "card-body";
    const location = document.createElement("p");
    location.className = "card-location";
    location.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"></path><circle cx="12" cy="10" r="2.5"></circle></svg>';
    const locationText = document.createElement("span");
    locationText.textContent = item.place;
    location.append(locationText);
    const title = document.createElement("h3");
    title.className = "card-title";
    title.textContent = item.name;
    const description = document.createElement("p");
    description.className = "card-description";
    description.textContent = item.description;
    const footer = document.createElement("div");
    footer.className = "card-footer";
    const time = document.createElement("span");
    time.className = "best-time";
    time.innerHTML = `<strong>Waktu terbaik</strong> · ${item.time}`;
    const detail = document.createElement("button");
    detail.className = "card-detail";
    detail.type = "button";
    detail.textContent = "Lihat Detail ↗";
    detail.setAttribute("aria-label", `Lihat detail ${item.name}`);
    detail.addEventListener("click", () => openDetail(item, detail));
    footer.append(time, detail);
    body.append(location, title, description, footer);
    card.append(imageWrap, body);
    grid.append(card);
  });
  resultCount.textContent = `${filtered.length} destinasi`;
  emptyState.hidden = filtered.length !== 0;
  grid.hidden = filtered.length === 0;
}

function renderGallery() {
  const gallery = document.querySelector("#gallery-grid");
  galleryItems.slice(0, 5).forEach((item, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "gallery-item";
    button.setAttribute("aria-label", `Buka foto ${item.title}`);
    button.addEventListener("click", () => openGallery(index, button));
    button.append(createImage(item.image, item.title, "", item.position));
    const label = document.createElement("span");
    label.className = "gallery-label";
    label.textContent = item.title;
    const zoom = document.createElement("span");
    zoom.className = "gallery-zoom";
    zoom.setAttribute("aria-hidden", "true");
    zoom.textContent = "↗";
    button.append(label, zoom);
    gallery.append(button);
  });
}

function openModal(trigger) {
  lastFocusedElement = trigger || document.activeElement;
  modalBackdrop.hidden = false;
  document.body.classList.add("modal-open");
  modal.focus();
}

function closeModal() {
  modalBackdrop.hidden = true;
  document.body.classList.remove("modal-open");
  modalContent.replaceChildren();
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") lastFocusedElement.focus();
}

function openDetail(item, trigger) {
  modalContent.replaceChildren();
  const layout = document.createElement("div");
  layout.className = "detail-modal-layout";
  const image = createImage(item.image, item.name, "detail-modal-image", item.position);
  image.loading = "eager";
  const copy = document.createElement("div");
  copy.className = "detail-modal-copy";
  const eyebrow = document.createElement("p");
  eyebrow.className = "eyebrow";
  eyebrow.innerHTML = "<span></span> Cerita keindahan";
  const title = document.createElement("h2");
  title.id = "modal-title";
  title.textContent = item.name;
  const location = document.createElement("p");
  location.className = "detail-location";
  location.textContent = `${item.place} · ${item.category}`;
  const story = document.createElement("p");
  story.className = "detail-story";
  story.textContent = item.story;
  const attractionsTitle = document.createElement("h3");
  attractionsTitle.textContent = "Daya tarik utama";
  const attractions = document.createElement("ul");
  attractions.className = "attraction-list";
  item.attractions.forEach((attraction) => {
    const listItem = document.createElement("li");
    listItem.textContent = attraction;
    attractions.append(listItem);
  });
  const tipTitle = document.createElement("h3");
  tipTitle.textContent = `Waktu terbaik · ${item.time}`;
  const tip = document.createElement("p");
  tip.className = "visit-tip";
  tip.textContent = item.tip;
  copy.append(eyebrow, title, location, story, attractionsTitle, attractions, tipTitle, tip);
  layout.append(image, copy);
  modalContent.append(layout);
  openModal(trigger);
}

function renderGalleryModal() {
  const item = galleryItems[activeGalleryIndex];
  modalContent.replaceChildren();
  const layout = document.createElement("div");
  layout.className = "gallery-modal";
  const visual = document.createElement("div");
  visual.className = "gallery-modal-visual";
  const counter = document.createElement("span");
  counter.className = "gallery-counter";
  counter.textContent = `${String(activeGalleryIndex + 1).padStart(2, "0")} / ${String(galleryItems.length).padStart(2, "0")}`;
  const image = createImage(item.image, item.title, "", item.position);
  image.loading = "eager";
  const controls = document.createElement("div");
  controls.className = "gallery-controls";
  const previous = document.createElement("button");
  previous.type = "button";
  previous.setAttribute("aria-label", "Foto sebelumnya");
  previous.textContent = "←";
  previous.addEventListener("click", () => changeGallery(-1));
  const next = document.createElement("button");
  next.type = "button";
  next.setAttribute("aria-label", "Foto berikutnya");
  next.textContent = "→";
  next.addEventListener("click", () => changeGallery(1));
  controls.append(previous, next);
  visual.append(counter, image, controls);
  const copy = document.createElement("div");
  copy.className = "gallery-modal-copy";
  const eyebrow = document.createElement("p");
  eyebrow.className = "eyebrow";
  eyebrow.innerHTML = "<span></span> Galeri keindahan";
  const title = document.createElement("h2");
  title.id = "modal-title";
  title.textContent = item.title;
  const place = document.createElement("p");
  place.textContent = item.place;
  copy.append(eyebrow, title, place);
  layout.append(visual, copy);
  modalContent.append(layout);
}

function openGallery(index, trigger) {
  activeGalleryIndex = index;
  renderGalleryModal();
  openModal(trigger);
}

function changeGallery(direction) {
  activeGalleryIndex = (activeGalleryIndex + direction + galleryItems.length) % galleryItems.length;
  renderGalleryModal();
  modal.focus();
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((filter) => {
      const selected = filter === button;
      filter.classList.toggle("is-active", selected);
      filter.setAttribute("aria-pressed", String(selected));
    });
    renderDestinations();
  });
});

searchInput.addEventListener("input", renderDestinations);
document.querySelector("#header-search").addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector("#destinasi").scrollIntoView({ behavior: "smooth" });
});
document.querySelector("#reset-search").addEventListener("click", () => {
  searchInput.value = "";
  activeFilter = "Semua";
  filterButtons.forEach((button) => {
    const selected = button.dataset.filter === "Semua";
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  renderDestinations();
  searchInput.focus();
});
document.querySelectorAll("[data-open-gallery]").forEach((button) => {
  button.addEventListener("click", () => openGallery(0, button));
});
modalClose.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", (event) => {
  if (event.target === modalBackdrop) closeModal();
});
document.addEventListener("keydown", (event) => {
  if (modalBackdrop.hidden) {
    if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
      event.preventDefault();
      searchInput.focus();
    }
    return;
  }
  if (event.key === "Escape") closeModal();
  if (modalContent.querySelector(".gallery-modal")) {
    if (event.key === "ArrowRight") changeGallery(1);
    if (event.key === "ArrowLeft") changeGallery(-1);
  }
});

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Tutup navigasi" : "Buka navigasi");
  primaryNav.classList.toggle("is-open", isOpen);
});
primaryNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    primaryNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Buka navigasi");
  });
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
renderDestinations();
renderGallery();
