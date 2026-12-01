(() => {
  "use strict";

  const categories = [
    { id: "all", label: "Semua cerita", icon: "✳" },
    { id: "nature", label: "Alam & Gunung", icon: "⛰" },
    { id: "beach", label: "Pantai & Bahari", icon: "〰" },
    { id: "culture", label: "Budaya & Sejarah", icon: "⌂" },
    { id: "city", label: "Kuliner & Kota", icon: "✦" }
  ];
  const categoryNames = Object.fromEntries(categories.map((item) => [item.id, item.label]));
  const destinations = [
    { id: "raja-ampat", name: "Raja Ampat", location: "Papua Barat Daya", category: "beach", price: 2850000, duration: "4 hari 3 malam", highlight: "Snorkeling di surga bawah laut", rating: "4.9", image: "photo-1516690561799-46d8f74f9abf", keywords: "wayag piaynemo diving papua" },
    { id: "labuan-bajo", name: "Labuan Bajo", location: "Nusa Tenggara Timur", category: "beach", price: 1950000, duration: "3 hari 2 malam", highlight: "Berlayar, Komodo, dan pink beach", rating: "4.9", image: "photo-1530789253388-582c481c54b0", keywords: "komodo flores sailing pulau" },
    { id: "ubud", name: "Ubud & Kintamani", location: "Bali", category: "culture", price: 890000, duration: "2 hari 1 malam", highlight: "Sawah terasering & sunrise Batur", rating: "4.8", image: "photo-1518548419970-58e3b4079ab2", keywords: "bali pura budaya gunung" },
    { id: "bromo", name: "Gunung Bromo", location: "Jawa Timur", category: "nature", price: 675000, duration: "2 hari 1 malam", highlight: "Sunrise, lautan pasir, kawah", rating: "4.8", image: "photo-1519681393784-d120267933ba", keywords: "tengger malang gunung sunrise" },
    { id: "yogyakarta", name: "Yogyakarta", location: "DI Yogyakarta", category: "culture", price: 520000, duration: "2 hari 1 malam", highlight: "Candi, kampung seni, dan gudeg", rating: "4.7", image: "photo-1596402184320-417e7178b2cd", keywords: "jogja borobudur prambanan malioboro" },
    { id: "belitung", name: "Belitung", location: "Kepulauan Bangka Belitung", category: "beach", price: 1280000, duration: "3 hari 2 malam", highlight: "Island hopping & batu granit", rating: "4.8", image: "photo-1500375592092-40eb2168fd21", keywords: "tanjung tinggi pantai laut" },
    { id: "toraja", name: "Tana Toraja", location: "Sulawesi Selatan", category: "culture", price: 1420000, duration: "3 hari 2 malam", highlight: "Tongkonan & kisah leluhur", rating: "4.7", image: "photo-1516026672322-bc52d61a55d5", keywords: "makassar budaya rumah adat" },
    { id: "toba", name: "Danau Toba", location: "Sumatera Utara", category: "nature", price: 1150000, duration: "3 hari 2 malam", highlight: "Danau vulkanik & Pulau Samosir", rating: "4.8", image: "photo-1470770841072-f978cf4d019e", keywords: "medan samosir bukit holbung" },
    { id: "lombok", name: "Lombok & Gili", location: "Nusa Tenggara Barat", category: "beach", price: 1375000, duration: "3 hari 2 malam", highlight: "Pantai bening & pulau tanpa kendaraan", rating: "4.8", image: "photo-1500530855697-b586d89ba3ee", keywords: "senggigi mataram snorkeling" },
    { id: "karimunjawa", name: "Karimunjawa", location: "Jawa Tengah", category: "beach", price: 980000, duration: "3 hari 2 malam", highlight: "Snorkeling di taman laut tropis", rating: "4.7", image: "photo-1507525428034-b723cf961d3e", keywords: "jepara pulau laut snorkeling" },
    { id: "bandung", name: "Bandung", location: "Jawa Barat", category: "city", price: 465000, duration: "2 hari 1 malam", highlight: "Kopi, kuliner, dan udara sejuk", rating: "4.6", image: "photo-1517248135467-4c7edcad34c4", keywords: "lembang cafe kuliner kota" },
    { id: "malang", name: "Malang & Batu", location: "Jawa Timur", category: "city", price: 595000, duration: "2 hari 1 malam", highlight: "Jelajah kota, apel, dan air terjun", rating: "4.7", image: "photo-1470252649378-9c29740c9fa8", keywords: "batu jatim kuliner coban" }
  ];
  const pockets = [
    { id: "nature", name: "Alam & Gunung", icon: "⛰", limit: 3500000 },
    { id: "beach", name: "Pantai & Bahari", icon: "〰", limit: 4000000 },
    { id: "culture", name: "Budaya & Sejarah", icon: "⌂", limit: 2500000 },
    { id: "city", name: "Kuliner & Kota", icon: "✦", limit: 2000000 }
  ];
  const STORAGE = { cart: "ruangJelajah.cart.v1", history: "ruangJelajah.history.v1", budget: "ruangJelajah.budget.v1", user: "ruangJelajah.user.v1" };
  const initialBudget = { total: 12000000, balance: 8500000, spent: 0, pocketLimits: Object.fromEntries(pockets.map((pocket) => [pocket.id, pocket.limit])) };
  const state = {
    cart: readStorage(STORAGE.cart, []),
    history: readStorage(STORAGE.history, []),
    budget: { ...initialBudget, ...readStorage(STORAGE.budget, {}) },
    user: readStorage(STORAGE.user, null),
    category: "all",
    query: "",
    sortLowFirst: true,
    pocketEditing: null,
    commandItems: [],
    commandActive: 0,
    lenis: null
  };
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const id = (value) => document.getElementById(value);
  const formatMoney = (value) => `Rp ${Math.max(0, Number(value) || 0).toLocaleString("id-ID")}`;
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  const fallbackImage = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="900" height="560" viewBox="0 0 900 560"><rect width="900" height="560" fill="#d9e2d8"/><circle cx="680" cy="145" r="72" fill="#e9b46b"/><path d="M0 390 260 155l160 160 170-205 310 280v170H0z" fill="#819780"/><path d="M0 440h900v120H0z" fill="#91aaa0"/><text x="50%" y="92%" text-anchor="middle" fill="#2b1d14" font-family="sans-serif" font-size="24">Ruang Jelajah · Indonesia</text></svg>');

  function readStorage(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch (error) {
      console.warn(`Tidak dapat membaca penyimpanan lokal (${key}).`, error);
      return fallback;
    }
  }
  function save(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn(`Tidak dapat menyimpan data lokal (${key}).`, error);
      showToast("Penyimpanan perangkat penuh atau tidak tersedia.");
    }
  }
  function photoUrl(photo, width = 900) {
    return `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=${width}&q=80`;
  }
  function setupDate() {
    const now = new Date();
    const dateText = new Intl.DateTimeFormat("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(now);
    id("today-date").textContent = dateText.charAt(0).toUpperCase() + dateText.slice(1);
    id("year").textContent = now.getFullYear();
    id("booking-date").min = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    const dayOfYear = Math.floor((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(now.getFullYear(), 0, 0)) / 86400000);
    id("period-progress").textContent = `${now.toLocaleDateString("id-ID", { month: "long" })} · ${Math.round((dayOfYear / 365) * 100)}% periode`;
  }
  function renderBudget() {
    const remaining = Math.max(0, state.budget.total - state.budget.spent);
    const percent = state.budget.total ? Math.min(100, Math.round((state.budget.spent / state.budget.total) * 100)) : 0;
    id("budget-remaining").textContent = formatMoney(remaining);
    id("budget-total").textContent = formatMoney(state.budget.total);
    id("budget-percent").textContent = `${percent}%`;
    id("budget-progress").style.width = `${percent}%`;
    id("travel-balance").textContent = formatMoney(state.budget.balance);
  }
  function categorySpent(categoryId) {
    return state.history.reduce((sum, booking) => sum + booking.items.filter((item) => item.category === categoryId).reduce((itemSum, item) => itemSum + item.price * item.quantity, 0), 0);
  }
  function renderPockets() {
    id("pocket-grid").innerHTML = pockets.map((pocket) => {
      const limit = Number(state.budget.pocketLimits[pocket.id]) || 0;
      const spent = categorySpent(pocket.id);
      const percent = limit ? Math.min(100, Math.round((spent / limit) * 100)) : 0;
      return `<article class="pocket-card"><div class="pocket-top"><span class="pocket-icon">${pocket.icon}</span><span class="pocket-percent">${percent}%</span></div><h3>${pocket.name}</h3><div class="pocket-spent"><strong>${formatMoney(spent)}</strong> / ${formatMoney(limit)}</div><div class="pocket-track"><span style="width:${percent}%"></span></div><div class="pocket-footer"><span class="pocket-limit">Batas bujet</span><button type="button" class="pocket-edit" data-action="edit-pocket" data-pocket="${pocket.id}">Atur</button></div></article>`;
    }).join("");
  }
  function renderFilters() {
    id("category-filters").innerHTML = categories.map((category) => `<button type="button" class="filter-chip${state.category === category.id ? " active" : ""}" data-category="${category.id}">${category.icon} &nbsp;${category.label}</button>`).join("");
  }
  function filteredDestinations() {
    const query = state.query.trim().toLocaleLowerCase("id");
    const filtered = destinations.filter((destination) => {
      const categoryMatches = state.category === "all" || destination.category === state.category;
      const searchText = `${destination.name} ${destination.location} ${destination.highlight} ${destination.keywords} ${categoryNames[destination.category]}`.toLocaleLowerCase("id");
      return categoryMatches && (!query || searchText.includes(query));
    });
    return filtered.sort((a, b) => state.sortLowFirst ? a.price - b.price : b.price - a.price);
  }
  function renderDestinations(showSkeleton = false) {
    const grid = id("destination-grid");
    if (showSkeleton) {
      id("empty-state").classList.add("hidden");
      grid.innerHTML = Array.from({ length: 6 }, () => '<div class="skeleton-card"><div class="skeleton-block skeleton-image"></div><div class="skeleton-lines"><div class="skeleton-block skeleton-line medium"></div><div class="skeleton-block skeleton-line long"></div><div class="skeleton-block skeleton-line short"></div><div class="skeleton-block skeleton-line long"></div></div></div>').join("");
      window.setTimeout(() => renderDestinations(false), 240);
      return;
    }
    const items = filteredDestinations();
    id("results-label").textContent = `${items.length} ${items.length === 1 ? "cerita" : "cerita"} untuk dijelajahi`;
    if (!items.length) {
      grid.innerHTML = "";
      id("empty-state").classList.remove("hidden");
      return;
    }
    id("empty-state").classList.add("hidden");
    grid.innerHTML = items.map((destination, index) => {
      const selected = state.cart.some((item) => item.id === destination.id);
      return `<article class="destination-card" data-destination="${destination.id}"><div class="destination-image-wrap"><img class="destination-image" src="${photoUrl(destination.image, 780)}" alt="Pemandangan ${destination.name}" loading="lazy"><span class="image-tag">${categoryNames[destination.category]}</span><span class="image-number">RJ.0${index + 1}</span></div><div class="destination-info"><div class="destination-title-row"><div><h3>${destination.name}</h3><p class="destination-location">⌖ ${destination.location}</p></div><span class="destination-rating">✦ ${destination.rating}</span></div><p class="destination-highlight"><b>${destination.duration}</b> · ${destination.highlight}</p><div class="destination-price-row"><div class="destination-price"><small>Mulai dari / orang</small><strong>${formatMoney(destination.price)}</strong></div><button type="button" class="add-plan${selected ? " added" : ""}" data-action="add-plan" data-destination="${destination.id}">${selected ? "✓ Ditambahkan" : "+ Masuk rencana"}</button></div></div></article>`;
    }).join("");
    grid.querySelectorAll("img").forEach((image) => image.addEventListener("error", () => { image.src = fallbackImage; }, { once: true }));
    animateCards();
  }
  function renderCart() {
    state.cart = state.cart.filter((item) => destinations.some((destination) => destination.id === item.id) && item.quantity > 0);
    const count = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    ["plan-count", "plan-count-large", "mobile-cart-count"].forEach((key) => { id(key).textContent = count; });
    id("cart-summary-count").textContent = `${state.cart.length} item`;
    const empty = state.cart.length === 0;
    id("cart-empty").classList.toggle("hidden", !empty);
    id("cart-total").classList.toggle("hidden", empty);
    id("booking-form").classList.toggle("hidden", empty);
    if (empty) {
      id("cart-items").innerHTML = "";
      save(STORAGE.cart, state.cart);
      renderDestinations(false);
      return;
    }
    id("cart-items").innerHTML = state.cart.map((item) => {
      const destination = destinations.find((place) => place.id === item.id);
      return `<article class="cart-item"><img class="cart-thumb" src="${photoUrl(destination.image, 180)}" alt="" loading="lazy"><div><h4 class="cart-destination-name">${destination.name}</h4><p class="cart-item-location">${destination.location} · ${destination.duration}</p><div class="cart-item-price">${formatMoney(destination.price)} / orang</div></div><div><div class="quantity-control"><button type="button" data-action="quantity" data-id="${item.id}" data-change="-1" aria-label="Kurangi jumlah ${destination.name}">−</button><span>${item.quantity}</span><button type="button" data-action="quantity" data-id="${item.id}" data-change="1" aria-label="Tambah jumlah ${destination.name}">+</button></div><button type="button" class="remove-item" data-action="remove-item" data-id="${item.id}">Hapus</button></div></article>`;
    }).join("");
    id("cart-items").querySelectorAll("img").forEach((image) => image.addEventListener("error", () => { image.src = fallbackImage; }, { once: true }));
    const subtotal = cartSubtotal();
    const fee = subtotal === 0 || subtotal >= 3000000 ? 0 : 15000;
    id("cart-subtotal").textContent = formatMoney(subtotal);
    id("cart-fee").textContent = fee ? formatMoney(fee) : "Gratis";
    id("cart-grand-total").textContent = formatMoney(subtotal + fee);
    id("fee-note").textContent = fee ? "Biaya layanan Rp 15.000 · Gratis untuk subtotal di atas Rp 3.000.000" : "Biaya layanan gratis untuk subtotal di atas Rp 3.000.000.";
    save(STORAGE.cart, state.cart);
    renderDestinations(false);
  }
  function cartSubtotal() {
    return state.cart.reduce((sum, item) => {
      const destination = destinations.find((place) => place.id === item.id);
      return sum + (destination ? destination.price * item.quantity : 0);
    }, 0);
  }
  function renderHistory() {
    id("history-count").textContent = state.history.length;
    const empty = state.history.length === 0;
    id("history-empty").classList.toggle("hidden", !empty);
    id("history-list").classList.toggle("hidden", empty);
    id("history-list").innerHTML = state.history.slice(0, 6).map((booking) => {
      const names = booking.items.map((item) => `${item.name}${item.quantity > 1 ? ` ×${item.quantity}` : ""}`).join(", ");
      const date = booking.createdAt ? new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric" }).format(new Date(booking.createdAt)) : "";
      return `<article class="history-entry"><span class="history-icon">✈</span><div class="history-entry-copy"><b>${escapeHtml(names)}</b><small>${escapeHtml(booking.code)} · ${date} · ${escapeHtml(booking.payment)}</small></div><strong class="history-price">${formatMoney(booking.total)}</strong></article>`;
    }).join("");
  }
  function updateUser() {
    const name = state.user && state.user.name ? state.user.name : "Petualang";
    id("greeting-name").textContent = name.split(" ")[0];
    id("nav-user").textContent = state.user ? name.split(" ")[0] : "Akun demo";
    $(".avatar-mini").textContent = name.charAt(0).toUpperCase();
  }
  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    id("toast-region").append(toast);
    window.setTimeout(() => { toast.classList.add("fade"); window.setTimeout(() => toast.remove(), 300); }, 2600);
  }
  function openModal(name) {
    $$(".modal-backdrop .modal").forEach((modal) => modal.classList.add("hidden"));
    id(name).classList.remove("hidden");
    const backdrop = id("modal-backdrop");
    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (state.lenis) state.lenis.stop();
    if (window.Motion && typeof window.Motion.animate === "function") {
      window.Motion.animate(id(name), { opacity: [0, 1], transform: ["translateY(12px) scale(.98)", "translateY(0) scale(1)"] }, { duration: .22, easing: "ease-out" });
    }
  }
  function closeModal() {
    const backdrop = id("modal-backdrop");
    backdrop.classList.remove("open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (state.lenis) state.lenis.start();
  }
  function setCategory(category, scrollToResults = false) {
    if (!categories.some((item) => item.id === category)) return;
    state.category = category;
    renderFilters();
    const activeFilter = document.querySelector(`[data-category="${category}"]`);
    if (activeFilter && window.Motion && typeof window.Motion.animate === "function") {
      window.Motion.animate(activeFilter, { scale: [.94, 1] }, { duration: .22, easing: "ease-out" });
    }
    renderDestinations(true);
    if (scrollToResults) scrollToElement("explore");
  }
  function addToCart(destinationId) {
    const destination = destinations.find((item) => item.id === destinationId);
    if (!destination) return;
    const existing = state.cart.find((item) => item.id === destinationId);
    if (existing) existing.quantity = Math.min(20, existing.quantity + 1);
    else state.cart.push({ id: destinationId, quantity: 1 });
    renderCart();
    showToast(`${destination.name} masuk ke rencanamu.`);
  }
  function updateQuantity(destinationId, change) {
    const item = state.cart.find((entry) => entry.id === destinationId);
    if (!item) return;
    item.quantity = Math.max(0, Math.min(20, item.quantity + change));
    state.cart = state.cart.filter((entry) => entry.quantity > 0);
    renderCart();
  }
  function scrollToElement(elementId) {
    const target = id(elementId);
    if (!target) return;
    if (state.lenis) state.lenis.scrollTo(target, { offset: -82 });
    else target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function openAccount() {
    if (state.user) {
      const shouldLogout = window.confirm(`Keluar dari sesi demo, ${state.user.name.split(" ")[0]}?`);
      if (!shouldLogout) return;
      const chip = $(".account-chip");
      chip.classList.add("door-exit");
      window.setTimeout(() => {
        state.user = null;
        save(STORAGE.user, null);
        updateUser();
        chip.classList.remove("door-exit");
        showToast("Kamu sudah keluar. Sampai jumpa di perjalanan berikutnya!");
      }, 360);
      return;
    }
    id("login-form-view").classList.remove("hidden");
    id("login-success").classList.add("hidden");
    id("login-error").textContent = "";
    openModal("login-modal");
  }
  function completeLogin(name, email) {
    state.user = { name, email };
    save(STORAGE.user, state.user);
    updateUser();
    id("success-name").textContent = name.split(" ")[0];
    id("login-form-view").classList.add("hidden");
    id("login-success").classList.remove("hidden");
    const check = $(".success-check");
    check.textContent = "";
    window.setTimeout(() => {
      check.textContent = "✓";
      if (window.Motion && typeof window.Motion.animate === "function") window.Motion.animate(check, { scale: [.5, 1], rotate: [-25, 0] }, { duration: .36 });
    }, 300);
    window.setTimeout(() => { closeModal(); showToast(`Selamat datang, ${name.split(" ")[0]}!`); }, 1450);
  }
  function createBooking(event) {
    event.preventDefault();
    const form = id("booking-form");
    const name = id("booking-name").value.trim();
    const contact = id("booking-contact").value.trim();
    const dateValue = id("booking-date").value;
    const error = id("booking-error");
    error.textContent = "";
    if (!state.cart.length) { error.textContent = "Tambahkan setidaknya satu destinasi ke rencana."; return; }
    if (name.length < 2) { error.textContent = "Isi nama lengkapmu dulu, ya."; id("booking-name").focus(); return; }
    if (!contact || !(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) || /^[+\d][\d\s()-]{7,}$/.test(contact))) { error.textContent = "Masukkan email atau nomor HP yang valid."; id("booking-contact").focus(); return; }
    if (!dateValue || dateValue < id("booking-date").min) { error.textContent = "Pilih tanggal berangkat hari ini atau setelahnya."; id("booking-date").focus(); return; }
    const subtotal = cartSubtotal();
    const fee = subtotal >= 3000000 ? 0 : 15000;
    const items = state.cart.map((item) => {
      const destination = destinations.find((place) => place.id === item.id);
      return { id: item.id, name: destination.name, category: destination.category, price: destination.price, quantity: item.quantity };
    });
    const code = `RJ-${Date.now().toString().slice(-6)}`;
    const booking = { code, name, contact, date: dateValue, payment: id("payment-method").value, items, subtotal, fee, total: subtotal + fee, createdAt: new Date().toISOString() };
    state.history.unshift(booking);
    state.budget.spent += booking.total;
    state.budget.balance = Math.max(0, state.budget.balance - booking.total);
    state.cart = [];
    save(STORAGE.history, state.history);
    save(STORAGE.budget, state.budget);
    save(STORAGE.cart, state.cart);
    renderBudget();
    renderPockets();
    renderHistory();
    renderCart();
    showReceipt(booking);
    form.reset();
  }
  function showReceipt(booking) {
    id("receipt-code").textContent = booking.code;
    id("receipt-name").textContent = booking.name;
    id("receipt-date").textContent = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric" }).format(new Date(`${booking.date}T12:00:00`));
    id("receipt-payment").textContent = booking.payment;
    id("receipt-total").textContent = formatMoney(booking.total);
    id("receipt-destinations").innerHTML = booking.items.map((item) => `${escapeHtml(item.name)}<small>× ${item.quantity}</small>`).join("<br>");
    openModal("receipt-modal");
  }
  function startCommand() {
    id("command-input").value = "";
    renderCommandResults("");
    openModal("command-modal");
    window.setTimeout(() => id("command-input").focus(), 40);
  }
  function getCommandItems(query) {
    const q = query.trim().toLocaleLowerCase("id");
    const shortcuts = [
      { type: "section", label: "Jelajahi destinasi", target: "explore", icon: "⌕", keywords: "jelajah destinasi cari" },
      { type: "section", label: "Kantong bujet", target: "pockets", icon: "▤", keywords: "kantong bujet anggaran" },
      { type: "section", label: "Rencana perjalanan", target: "plan", icon: "▣", keywords: "keranjang rencana booking" },
      { type: "section", label: "Riwayat perjalanan", target: "history", icon: "↺", keywords: "riwayat history booking" },
      { type: "account", label: state.user ? "Akun & keluar" : "Masuk ke akun", target: "", icon: "☺", keywords: "akun masuk login keluar profil" },
      ...categories.filter((category) => category.id !== "all").map((category) => ({ type: "category", label: category.label, target: category.id, icon: category.icon, keywords: category.label }))
    ];
    const places = destinations.map((destination) => ({ type: "destination", label: destination.name, target: destination.id, icon: "⌖", keywords: `${destination.location} ${destination.keywords} ${categoryNames[destination.category]}` }));
    return [...shortcuts, ...places].filter((item) => !q || `${item.label} ${item.keywords}`.toLocaleLowerCase("id").includes(q));
  }
  function renderCommandResults(query) {
    state.commandItems = getCommandItems(query);
    state.commandActive = 0;
    const results = id("command-results");
    if (!state.commandItems.length) {
      results.innerHTML = '<div class="command-no-results">Tidak ada hasil. Coba kata kunci lain.</div>';
      return;
    }
    const sections = [
      { label: "Pindah ke", types: ["section", "account"] },
      { label: "Kategori", types: ["category"] },
      { label: "Destinasi", types: ["destination"] }
    ];
    results.innerHTML = sections.map((section) => {
      const items = state.commandItems.map((item, index) => ({ item, index })).filter(({ item }) => section.types.includes(item.type));
      if (!items.length) return "";
      return `<div class="command-group-label">${section.label}</div>${items.map(({ item, index }) => `<button type="button" class="command-result${index === 0 ? " active" : ""}" data-command-index="${index}"><span class="command-result-icon">${item.icon}</span><span><b>${escapeHtml(item.label)}</b><small>${item.type === "destination" ? escapeHtml(destinations.find((place) => place.id === item.target).location) : item.type === "category" ? "Filter destinasi berdasarkan kategori" : "Buka bagian ini"}</small></span><span>↵</span></button>`).join("")}`;
    }).join("");
  }
  function executeCommand(item) {
    closeModal();
    if (item.type === "section") scrollToElement(item.target);
    if (item.type === "account") openAccount();
    if (item.type === "category") { setCategory(item.target, true); }
    if (item.type === "destination") {
      state.category = "all";
      state.query = "";
      id("destination-search").value = "";
      renderFilters();
      renderDestinations(false);
      scrollToElement("explore");
      window.setTimeout(() => {
        const card = document.querySelector(`[data-destination="${item.target}"]`);
        if (card) { card.classList.add("command-focus"); card.scrollIntoView({ behavior: "smooth", block: "center" }); window.setTimeout(() => card.classList.remove("command-focus"), 1100); }
      }, 80);
    }
  }
  function animateCards() {
    const cards = $$(".destination-card");
    if (window.Motion && typeof window.Motion.animate === "function" && cards.length) {
      window.Motion.animate(cards, { opacity: [0, 1], transform: ["translateY(10px)", "translateY(0)"] }, { duration: .34, delay: window.Motion.stagger ? window.Motion.stagger(.045) : 0, easing: "ease-out" });
    }
  }
  function setupMotionInteractions() {
    if (!window.Motion || typeof window.Motion.animate !== "function") return;
    document.addEventListener("pointerover", (event) => {
      const filter = event.target.closest(".filter-chip");
      if (filter && !filter.contains(event.relatedTarget)) {
        window.Motion.animate(filter, { scale: [1, 1.045] }, { duration: .16, easing: "ease-out" });
      }
    });
    document.addEventListener("pointerout", (event) => {
      const filter = event.target.closest(".filter-chip");
      if (filter && !filter.contains(event.relatedTarget)) {
        window.Motion.animate(filter, { scale: 1 }, { duration: .16, easing: "ease-out" });
      }
    });
  }
  function setupAnimations() {
    if (window.gsap && window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
      const animateHeroTitle = () => {
        if (window.SplitText) {
          gsap.registerPlugin(SplitText);
          try {
            const split = new SplitText(".hero-title", { type: "words,lines", linesClass: "split-line" });
            gsap.from(split.words, { yPercent: 110, opacity: 0, duration: .8, stagger: .08, ease: "power3.out", delay: .08 });
            return;
          } catch (error) {
            console.warn("Animasi judul terpisah tidak tersedia; animasi lain tetap berjalan.", error);
          }
        }
        gsap.from(".hero-title", { y: 22, opacity: 0, duration: .7, ease: "power2.out" });
      };
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(animateHeroTitle);
      else animateHeroTitle();
      gsap.utils.toArray(".dashboard, .pockets-section, .explore-section, .planner-section, .history-section, .closing-banner").forEach((section) => {
        gsap.from(section, { y: 24, opacity: 0, duration: .6, ease: "power2.out", scrollTrigger: { trigger: section, start: "top 88%", once: true } });
      });
      if (window.Lenis) {
        state.lenis = new Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: .9 });
        state.lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add((time) => state.lenis.raf(time * 1000));
        gsap.ticker.lagSmoothing(0);
      }
    } else if (window.Lenis && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      state.lenis = new Lenis({ duration: 1.05, smoothWheel: true });
      state.lenis.on("scroll", () => {});
      const raf = (time) => { state.lenis.raf(time); window.requestAnimationFrame(raf); };
      window.requestAnimationFrame(raf);
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches && state.lenis) {
      state.lenis.destroy();
      state.lenis = null;
    }
  }
  function setupNavigation() {
    const topbar = $(".topbar");
    window.addEventListener("scroll", () => {
      topbar.classList.toggle("is-shrunk", window.scrollY > 50);
      const sections = ["home", "pockets", "explore", "history"];
      let active = "home";
      sections.forEach((sectionId) => {
        const section = id(sectionId);
        if (section && section.getBoundingClientRect().top < 170) active = sectionId;
      });
      $$(".nav-link").forEach((link) => link.classList.toggle("active", link.dataset.nav === active));
      $$(".mobile-tabs a").forEach((link) => link.classList.toggle("active", link.dataset.mobileNav === active || (active === "explore" && link.dataset.mobileNav === "explore")));
    }, { passive: true });
    $$(".desktop-nav a, .mobile-tabs a").forEach((link) => link.addEventListener("click", (event) => {
      event.preventDefault();
      const target = link.getAttribute("href").slice(1);
      scrollToElement(target);
    }));
  }
  function setupEvents() {
    document.addEventListener("click", (event) => {
      const categoryButton = event.target.closest("[data-category]");
      if (categoryButton) { setCategory(categoryButton.dataset.category); return; }
      const actionElement = event.target.closest("[data-action]");
      if (!actionElement) return;
      const { action } = actionElement.dataset;
      if (action === "command") startCommand();
      if (action === "cart") scrollToElement("plan");
      if (action === "history") scrollToElement("history");
      if (action === "account") openAccount();
      if (action === "topup") {
        openModal("topup-modal");
        window.setTimeout(() => id("topup-amount").focus(), 50);
      }
      if (action === "choose-topup") id("topup-amount").value = actionElement.dataset.amount;
      if (action === "save-topup") {
        const amount = Number(id("topup-amount").value);
        if (!Number.isFinite(amount) || amount < 10000) { showToast("Nominal top up minimal Rp 10.000."); return; }
        state.budget.balance += amount;
        state.budget.total += amount;
        save(STORAGE.budget, state.budget);
        renderBudget();
        closeModal();
        showToast(`${formatMoney(amount)} berhasil ditambahkan ke saldo simulasi.`);
      }
      if (action === "promo") openModal("promo-modal");
      if (action === "manage-pockets") { scrollToElement("pockets"); showToast("Pilih tombol Atur pada kantong yang ingin disesuaikan."); }
      if (action === "edit-pocket") {
        state.pocketEditing = actionElement.dataset.pocket;
        const pocket = pockets.find((item) => item.id === state.pocketEditing);
        id("pocket-modal-title").textContent = pocket.name;
        id("pocket-modal-description").textContent = `Atur batas bujet untuk kategori ${pocket.name}.`;
        id("pocket-amount").value = state.budget.pocketLimits[pocket.id] || 0;
        openModal("pocket-modal");
        window.setTimeout(() => id("pocket-amount").focus(), 50);
      }
      if (action === "save-pocket") {
        const amount = Number(id("pocket-amount").value);
        if (!Number.isFinite(amount) || amount < 0) { showToast("Masukkan batas bujet yang valid."); return; }
        state.budget.pocketLimits[state.pocketEditing] = amount;
        save(STORAGE.budget, state.budget);
        renderPockets();
        closeModal();
        showToast("Batas bujet kantong berhasil diperbarui.");
      }
      if (action === "add-plan") addToCart(actionElement.dataset.destination);
      if (action === "quantity") updateQuantity(actionElement.dataset.id, Number(actionElement.dataset.change));
      if (action === "remove-item") { state.cart = state.cart.filter((item) => item.id !== actionElement.dataset.id); renderCart(); showToast("Destinasi dihapus dari rencana."); }
      if (action === "close-modal") closeModal();
      if (action === "receipt-done") { closeModal(); scrollToElement("explore"); }
      if (action === "demo-login") completeLogin("Petualang Demo", "demo@ruangjelajah.local");
      if (action === "copy-promo") {
        const copied = id("promo-copied");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText("JALANIN").then(() => copied.classList.add("visible")).catch(() => showToast("Kode promo: JALANIN"));
        } else showToast("Kode promo: JALANIN");
        window.setTimeout(() => copied.classList.remove("visible"), 1800);
      }
      if (action === "clear-filters") {
        state.category = "all"; state.query = ""; id("destination-search").value = ""; renderFilters(); renderDestinations(true);
      }
    });
    id("destination-search").addEventListener("input", (event) => { state.query = event.target.value; renderDestinations(true); });
    id("sort-button").addEventListener("click", () => {
      state.sortLowFirst = !state.sortLowFirst;
      id("sort-button").innerHTML = `Harga: ${state.sortLowFirst ? "terendah" : "tertinggi"} <span>↕</span>`;
      renderDestinations(true);
    });
    id("booking-form").addEventListener("submit", createBooking);
    id("login-form").addEventListener("submit", (event) => {
      event.preventDefault();
      const emailInput = id("login-email");
      const passwordInput = id("login-password");
      const error = id("login-error");
      error.textContent = "";
      if (!emailInput.validity.valid || !emailInput.value.trim()) { error.textContent = "Masukkan alamat email yang valid dulu, ya."; emailInput.focus(); return; }
      if (passwordInput.value.length < 4) {
        error.textContent = "Kata sandi perlu minimal 4 karakter. Coba lagi, ya.";
        passwordInput.classList.remove("shake");
        void passwordInput.offsetWidth;
        passwordInput.classList.add("shake");
        passwordInput.focus();
        return;
      }
      const submit = id("login-submit");
      submit.classList.add("loading");
      submit.innerHTML = "Memeriksa...";
      window.setTimeout(() => {
        submit.classList.remove("loading");
        submit.innerHTML = "✓ Berhasil";
        const displayName = emailInput.value.split("@")[0].replace(/[._-]/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
        completeLogin(displayName || "Petualang", emailInput.value);
        window.setTimeout(() => { submit.innerHTML = 'Masuk <span>↗</span>'; }, 400);
      }, 650);
    });
    id("toggle-password").addEventListener("click", () => {
      const input = id("login-password");
      const visible = input.type === "password";
      input.type = visible ? "text" : "password";
      id("toggle-password").textContent = visible ? "Sembunyi" : "Lihat";
      id("toggle-password").setAttribute("aria-label", visible ? "Sembunyikan kata sandi" : "Tampilkan kata sandi");
    });
    id("command-input").addEventListener("input", (event) => renderCommandResults(event.target.value));
    id("command-input").addEventListener("keydown", (event) => {
      const buttons = $$(".command-result", id("command-results"));
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        state.commandActive = (state.commandActive + (event.key === "ArrowDown" ? 1 : -1) + state.commandItems.length) % state.commandItems.length;
        buttons.forEach((button) => button.classList.toggle("active", Number(button.dataset.commandIndex) === state.commandActive));
        buttons[state.commandActive]?.scrollIntoView({ block: "nearest" });
      }
      if (event.key === "Enter" && state.commandItems[state.commandActive]) executeCommand(state.commandItems[state.commandActive]);
      if (event.key === "Escape") closeModal();
    });
    id("command-results").addEventListener("click", (event) => {
      const button = event.target.closest("[data-command-index]");
      if (button) executeCommand(state.commandItems[Number(button.dataset.commandIndex)]);
    });
    document.addEventListener("keydown", (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") { event.preventDefault(); startCommand(); }
      if (event.key === "Escape" && id("modal-backdrop").classList.contains("open")) closeModal();
    });
    id("modal-backdrop").addEventListener("click", (event) => {
      if (event.target === id("modal-backdrop")) closeModal();
    });
  }
  function init() {
    setupDate();
    renderBudget();
    renderPockets();
    renderFilters();
    renderDestinations(false);
    renderHistory();
    renderCart();
    updateUser();
    setupEvents();
    setupNavigation();
    setupMotionInteractions();
    setupAnimations();
  }
  init();
})();
