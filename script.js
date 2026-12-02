const USD_TO_UZS = 12800;
const CATALOG_VERSION = "v2-apple-images";

const STORAGE_KEYS = {
    catalogVersion: "marketnova_catalog_version",
    users: "marketnova_users",
    session: "marketnova_session",
    products: "marketnova_products",
    orders: "marketnova_orders",
    cart: "marketnova_cart",
    wishlist: "marketnova_wishlist",
    chats: "marketnova_chats",
    promos: "marketnova_promos",
    currency: "marketnova_currency"
};

const APPLE_WEB_IMAGES = {
    iphone: "https://commons.wikimedia.org/wiki/Special:FilePath/IPhone%2016%20Pro%20series.jpg",
    macbook: "https://commons.wikimedia.org/wiki/Special:FilePath/Apple%20Macbook%20Pro%20(Unsplash).jpg",
    airpods: "https://commons.wikimedia.org/wiki/Special:FilePath/Apple%20airpods%20pro.jpg",
    watch: "https://commons.wikimedia.org/wiki/Special:FilePath/Apple%20Watch%20user%20(Unsplash).jpg",
    jacket: "https://commons.wikimedia.org/wiki/Special:FilePath/Bomber_jacket.jpg",
    vacuum: "https://commons.wikimedia.org/wiki/Special:FilePath/Cordless_vacuum_cleaner.jpg"
};

function escapeHTML(str) {
    return String(str ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function makeFallbackImage(title, accent = "#9a78ff") {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450">
        <defs>
            <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#1b1c2a"/>
                <stop offset="100%" stop-color="#0d0e16"/>
            </linearGradient>
        </defs>
        <rect width="600" height="450" rx="24" fill="url(#g)"/>
        <circle cx="300" cy="185" r="64" fill="${accent}" fill-opacity="0.2" stroke="${accent}" stroke-width="3"/>
        <text x="300" y="196" text-anchor="middle" fill="#ffffff" font-family="Arial,sans-serif" font-size="36" font-weight="700">${escapeHTML((title || "M")[0].toUpperCase())}</text>
        <text x="300" y="295" text-anchor="middle" fill="#f7f8fc" font-family="Arial,sans-serif" font-size="24" font-weight="700">${escapeHTML(title || "Mahsulot")}</text>
        <text x="300" y="330" text-anchor="middle" fill="#9ba2af" font-family="Arial,sans-serif" font-size="14">MarketNova</text>
    </svg>`;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

const IMAGE_FALLBACK = makeFallbackImage("MarketNova");

function safeImageSource(src, title = "Mahsulot") {
    const value = String(src || "").trim();
    if (!value) return makeFallbackImage(title);
    if (value.startsWith("data:image/")) return value;
    try {
        const parsed = new URL(value, window.location.href);
        if (parsed.protocol === "https:" || parsed.protocol === "http:" || parsed.protocol === "file:") {
            return parsed.href;
        }
    } catch (_) {}
    return makeFallbackImage(title);
}

const demoUsers = [
    { id: "seller-1", role: "seller", name: "Jamshid Karimov", storeName: "Apple Zone", storeDescription: "Original Apple va zamonaviy texnika do'koni.", phone: "+998901112233", email: "seller@marketnova.uz", password: "seller123" },
    { id: "seller-2", role: "seller", name: "Dilnoza Saidova", storeName: "Tech House", storeDescription: "Gadjetlar va aksessuarlar do'koni.", phone: "+998933332211", email: "tech@marketnova.uz", password: "seller123" },
    { id: "customer-1", role: "customer", name: "Aziz Azizov", phone: "+998909998877", email: "mijoz@marketnova.uz", password: "mijoz123" },
    { id: "admin-1", role: "admin", name: "Super-Admin", phone: "", email: "admin", password: "admin123" }
];

const demoProducts = [
    {
        id: "demo-1",
        name: "iPhone 16 Pro",
        category: "Smartfonlar",
        price: 13000000,
        oldPrice: 14500000,
        stock: 8,
        rating: 4.9,
        storeName: "Apple Zone",
        sellerId: "seller-1",
        description: "A18 Pro chipli, 48 MP kamera tizimli va titan korpusli original smartfon.",
        image: APPLE_WEB_IMAGES.iphone
    },
    {
        id: "demo-2",
        name: "MacBook Air M3",
        category: "Noutbuklar",
        price: 14500000,
        oldPrice: 16000000,
        stock: 5,
        rating: 4.8,
        storeName: "Apple Zone",
        sellerId: "seller-1",
        description: "Yengil, ingichka va kuchli M3 protsessorli noutbuk. Ish va o'qish uchun ideal.",
        image: APPLE_WEB_IMAGES.macbook
    },
    {
        id: "demo-3",
        name: "AirPods Pro 2",
        category: "Aksessuarlar",
        price: 3000000,
        oldPrice: 3400000,
        stock: 15,
        rating: 4.7,
        storeName: "Tech House",
        sellerId: "seller-2",
        description: "H2 chipli faol shovqinni bostirish (ANC) va MagSafe quvvatlash qutisiga ega quloqchin.",
        image: APPLE_WEB_IMAGES.airpods
    },
    {
        id: "demo-4",
        name: "Smart Watch S10",
        category: "Gadjetlar",
        price: 1950000,
        oldPrice: 2200000,
        stock: 6,
        rating: 4.6,
        storeName: "Tech House",
        sellerId: "seller-2",
        description: "Salomatlik ko'rsatkichlari, sport rejimlari va bildirishnomalar uchun aqlli soat.",
        image: APPLE_WEB_IMAGES.watch
    },
    {
        id: "demo-5",
        name: "Bomber kurtka",
        category: "Kiyim-kechak",
        price: 580000,
        oldPrice: 720000,
        stock: 12,
        rating: 4.5,
        storeName: "Apple Zone",
        sellerId: "seller-1",
        description: "Zamonaviy uslubdagi, qulay va kundalik kiyishga mos kurtka.",
        image: APPLE_WEB_IMAGES.jacket
    },
    {
        id: "demo-6",
        name: "Premium changyutgich",
        category: "Uy-ro'zg'or",
        price: 2400000,
        oldPrice: 2800000,
        stock: 7,
        rating: 4.8,
        storeName: "Tech House",
        sellerId: "seller-2",
        description: "Simsiz, kuchli va uy tozalashni tezlashtiruvchi zamonaviy changyutgich.",
        image: APPLE_WEB_IMAGES.vacuum
    }
];

const demoPromos = [
    { code: "YANGI2026", type: "percent", value: 10, active: true }
];

let users = [];
let products = [];
let orders = [];
let chats = [];
let promos = [];
let currentUser = null;
let cart = {};
let wishlist = [];
let selectedCategory = "Barchasi";
let selectedStore = "Barchasi";
let sortMode = "default";
let searchQuery = "";
let appliedPromo = null;
let currentCurrency = "UZS";
let quickBuyProductId = null;
let activeChatTarget = null;

function el(id) {
    return document.getElementById(id);
}

function loadJSON(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
        return fallback;
    }
}

function saveJSON(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {}
}

function showToast(message) {
    const toast = el("toast");
    const text = el("toastText");
    if (!toast || !text) return;
    text.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function formatPrice(amountUZS) {
    const value = Number(amountUZS || 0);
    if (currentCurrency === "USD") {
        const usd = (value / USD_TO_UZS).toFixed(2);
        return "$" + usd;
    }
    return value.toLocaleString("uz-UZ").replace(/,/g, " ") + " so'm";
}

function initStorage() {
    const savedVersion = localStorage.getItem(STORAGE_KEYS.catalogVersion);
    if (savedVersion !== CATALOG_VERSION) {
        localStorage.setItem(STORAGE_KEYS.catalogVersion, CATALOG_VERSION);
        saveJSON(STORAGE_KEYS.products, demoProducts);
    }

    users = loadJSON(STORAGE_KEYS.users, demoUsers);
    products = loadJSON(STORAGE_KEYS.products, demoProducts);
    orders = loadJSON(STORAGE_KEYS.orders, []);
    chats = loadJSON(STORAGE_KEYS.chats, []);
    promos = loadJSON(STORAGE_KEYS.promos, demoPromos);
    currentUser = loadJSON(STORAGE_KEYS.session, null);
    cart = loadJSON(STORAGE_KEYS.cart, {});
    wishlist = loadJSON(STORAGE_KEYS.wishlist, []);
    currentCurrency = loadJSON(STORAGE_KEYS.currency, "UZS");

    if (!Array.isArray(products) || !products.length) {
        products = demoProducts.slice();
        saveJSON(STORAGE_KEYS.products, products);
    }
}

function populateStoreFilter() {
    const select = el("storeFilter");
    if (!select) return;
    const stores = [...new Set(products.map(p => p.storeName).filter(Boolean))];
    select.innerHTML = `<option value="Barchasi">Barcha do'konlar</option>` +
        stores.map(store => `<option value="${escapeHTML(store)}">${escapeHTML(store)}</option>`).join("");
    select.value = stores.includes(selectedStore) ? selectedStore : "Barchasi";
    selectedStore = select.value;
}

function updateStorefrontBanner() {
    const banner = el("storefrontBanner");
    if (!banner) return;
    if (selectedStore === "Barchasi") {
        banner.hidden = true;
        return;
    }
    const storeProducts = products.filter(p => p.storeName === selectedStore);
    const seller = users.find(u => u.storeName === selectedStore);
    const avgRating = storeProducts.length
        ? (storeProducts.reduce((sum, p) => sum + Number(p.rating || 4.8), 0) / storeProducts.length).toFixed(1)
        : "4.8";

    el("storefrontName").textContent = selectedStore;
    el("storefrontDescription").textContent = seller?.storeDescription || "Ishonchli sotuvchi do'koni.";
    el("storefrontProductCount").textContent = `${storeProducts.length} ta mahsulot`;
    el("storefrontRating").textContent = `O'rtacha reyting: ★ ${avgRating}`;
    banner.hidden = false;
}

function getFilteredProducts() {
    let list = products.slice();

    if (selectedCategory !== "Barchasi") {
        list = list.filter(p => p.category === selectedCategory);
    }
    if (selectedStore !== "Barchasi") {
        list = list.filter(p => p.storeName === selectedStore);
    }
    if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        list = list.filter(p =>
            String(p.name || "").toLowerCase().includes(q) ||
            String(p.storeName || "").toLowerCase().includes(q) ||
            String(p.category || "").toLowerCase().includes(q)
        );
    }

    if (sortMode === "low") {
        list.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortMode === "high") {
        list.sort((a, b) => Number(b.price) - Number(a.price));
    }

    return list;
}

function renderProducts() {
    const grid = el("productGrid");
    const empty = el("emptyMessage");
    if (!grid) return;

    const list = getFilteredProducts();
    updateStorefrontBanner();

    if (!list.length) {
        grid.innerHTML = "";
        if (empty) empty.style.display = "block";
        return;
    }
    if (empty) empty.style.display = "none";

    grid.innerHTML = list.map(product => {
        const imgSrc = safeImageSource(product.image, product.name);
        const fallbackSrc = makeFallbackImage(product.name);
        const hasDiscount = Number(product.oldPrice) > Number(product.price);
        const discountPct = hasDiscount
            ? "-" + Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) + "%"
            : "";
        const isWished = wishlist.includes(product.id);
        const outOfStock = Number(product.stock ?? 1) <= 0;

        return `
            <article class="product-card" data-id="${escapeHTML(product.id)}">
                <div class="product-image">
                    ${discountPct ? `<span class="discount-badge">${escapeHTML(discountPct)}</span>` : ""}
                    <button class="wishlist-heart ${isWished ? "active" : ""}" type="button" data-wish="${escapeHTML(product.id)}" aria-label="Sevimli">
                        ${isWished ? "♥" : "♡"}
                    </button>
                    <img
                        src="${escapeHTML(imgSrc)}"
                        alt="${escapeHTML(product.name)}"
                        loading="lazy"
                        data-zoom-src="${escapeHTML(imgSrc)}"
                        onerror="this.onerror=null;this.src='${escapeHTML(fallbackSrc)}';"
                    >
                </div>
                <div class="product-info">
                    <span class="product-category">${escapeHTML(product.category)}</span>
                    <h3 data-detail="${escapeHTML(product.id)}">${escapeHTML(product.name)}</h3>
                    <button class="store-link store-name" type="button" data-store="${escapeHTML(product.storeName)}">
                        Do'kon: <strong>${escapeHTML(product.storeName)}</strong>
                    </button>
                    <div class="rating-row">★ ${escapeHTML(product.rating || "4.8")} · Omborda: ${escapeHTML(product.stock ?? 5)}</div>
                    ${outOfStock ? `<span class="sold-out">Sotuvda yo'q</span>` : ""}
                    <div class="price-row">
                        <div>
                            <span class="product-price">${escapeHTML(formatPrice(product.price))}</span>
                            ${hasDiscount ? `<span class="old-price">${escapeHTML(formatPrice(product.oldPrice))}</span>` : ""}
                        </div>
                        <button class="add-cart" type="button" data-add="${escapeHTML(product.id)}" ${outOfStock ? "disabled" : ""}>
                            Savatchaga
                        </button>
                    </div>
                    <div class="quick-actions">
                        <button type="button" data-quick="${escapeHTML(product.id)}" ${outOfStock ? "disabled" : ""}>
                            1 klikda xarid
                        </button>
                    </div>
                </div>
            </article>
        `;
    }).join("");
}

function updateBadges() {
    const totalCartItems = Object.values(cart).reduce((sum, qty) => sum + Number(qty || 0), 0);
    if (el("cartCount")) el("cartCount").textContent = totalCartItems;
    if (el("wishlistCount")) el("wishlistCount").textContent = wishlist.length;
}

function getCartSubtotal() {
    return Object.entries(cart).reduce((sum, [id, qty]) => {
        const prod = products.find(p => p.id === id);
        if (!prod) return sum;
        return sum + Number(prod.price) * Number(qty);
    }, 0);
}

function getCartDiscount(subtotal) {
    if (!appliedPromo || subtotal <= 0) return 0;
    if (appliedPromo.type === "percent") {
        return Math.round(subtotal * (Number(appliedPromo.value) / 100));
    }
    return Math.min(subtotal, Number(appliedPromo.value || 0));
}

function renderCart() {
    const container = el("cartItems");
    if (!container) return;

    const entries = Object.entries(cart).filter(([id, qty]) => qty > 0 && products.some(p => p.id === id));
    if (!entries.length) {
        container.innerHTML = `<div class="cart-empty">Savatcha hozircha bo'sh</div>`;
        if (el("cartTotal")) el("cartTotal").textContent = formatPrice(0);
        updateBadges();
        return;
    }

    container.innerHTML = entries.map(([id, qty]) => {
        const prod = products.find(p => p.id === id);
        const imgSrc = safeImageSource(prod.image, prod.name);
        return `
            <div class="cart-item">
                <img src="${escapeHTML(imgSrc)}" alt="${escapeHTML(prod.name)}">
                <div>
                    <h4>${escapeHTML(prod.name)}</h4>
                    <p>${escapeHTML(formatPrice(prod.price))}</p>
                    <button class="remove-item" type="button" data-cart-remove="${escapeHTML(id)}">O'chirish</button>
                </div>
                <div class="cart-quantity">
                    <button type="button" data-cart-dec="${escapeHTML(id)}">−</button>
                    <span>${qty}</span>
                    <button type="button" data-cart-inc="${escapeHTML(id)}">+</button>
                </div>
            </div>
        `;
    }).join("");

    const subtotal = getCartSubtotal();
    const discount = getCartDiscount(subtotal);
    const total = Math.max(0, subtotal - discount);
    if (el("cartTotal")) el("cartTotal").textContent = formatPrice(total);
    updateBadges();
}

function renderWishlist() {
    const container = el("wishlistItems");
    if (!container) return;

    const items = wishlist.map(id => products.find(p => p.id === id)).filter(Boolean);
    if (!items.length) {
        container.innerHTML = `<div class="cart-empty">Sevimlilar ro'yxati bo'sh</div>`;
        updateBadges();
        return;
    }

    container.innerHTML = items.map(prod => {
        const imgSrc = safeImageSource(prod.image, prod.name);
        return `
            <div class="cart-item">
                <img src="${escapeHTML(imgSrc)}" alt="${escapeHTML(prod.name)}">
                <div>
                    <h4>${escapeHTML(prod.name)}</h4>
                    <p>${escapeHTML(formatPrice(prod.price))}</p>
                    <button class="remove-item" type="button" data-wish="${escapeHTML(prod.id)}">O'chirish</button>
                </div>
                <button class="add-cart" type="button" data-add="${escapeHTML(prod.id)}">Savatchaga</button>
            </div>
        `;
    }).join("");

    updateBadges();
}

function addToCart(productId) {
    const prod = products.find(p => p.id === productId);
    if (!prod || Number(prod.stock ?? 1) <= 0) {
        showToast("Bu mahsulot sotuvda yo'q.");
        return;
    }
    cart[productId] = (cart[productId] || 0) + 1;
    saveJSON(STORAGE_KEYS.cart, cart);
    renderCart();
    showToast(`${prod.name} savatchaga qo'shildi.`);
}

function toggleWishlist(productId) {
    const idx = wishlist.indexOf(productId);
    if (idx >= 0) {
        wishlist.splice(idx, 1);
        showToast("Sevimlilardan olib tashlandi.");
    } else {
        wishlist.push(productId);
        showToast("Sevimlilarga qo'shildi.");
    }
    saveJSON(STORAGE_KEYS.wishlist, wishlist);
    renderWishlist();
    renderProducts();
}

function openOverlay() {
    el("overlay")?.classList.add("open");
}

function closeAllPanelsAndModals() {
    document.querySelectorAll(".slide-panel.open, .modal.open").forEach(node => {
        node.classList.remove("open");
        node.setAttribute("aria-hidden", "true");
    });
    el("overlay")?.classList.remove("open");
    document.body.classList.remove("modal-open");
}

function openPanel(panelId) {
    closeAllPanelsAndModals();
    const panel = el(panelId);
    if (!panel) return;
    panel.classList.add("open");
    panel.setAttribute("aria-hidden", "false");
    openOverlay();
}

function openModal(modalId) {
    closeAllPanelsAndModals();
    const modal = el(modalId);
    if (!modal) return;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
}

function openProductDetail(productId) {
    const prod = products.find(p => p.id === productId);
    if (!prod) return;
    const imgSrc = safeImageSource(prod.image, prod.name);

    el("productModalContent").innerHTML = `
        <button class="close-button modal-close" type="button" data-close="product" aria-label="Yopish">×</button>
        <div class="product-detail">
            <div class="detail-gallery">
                <div class="detail-image">
                    <img src="${escapeHTML(imgSrc)}" alt="${escapeHTML(prod.name)}" data-zoom-src="${escapeHTML(imgSrc)}">
                </div>
            </div>
            <div class="detail-info">
                <span class="section-kicker">${escapeHTML(prod.category)}</span>
                <h2>${escapeHTML(prod.name)}</h2>
                <p class="store-name">Do'kon: <strong>${escapeHTML(prod.storeName)}</strong> · ★ ${escapeHTML(prod.rating || "4.8")}</p>
                <div class="detail-price">${escapeHTML(formatPrice(prod.price))}</div>
                <p class="detail-description">${escapeHTML(prod.description || "")}</p>
                <div class="detail-actions">
                    <button class="primary-button" type="button" data-add="${escapeHTML(prod.id)}">Savatchaga</button>
                    <button type="button" data-quick="${escapeHTML(prod.id)}">1 klikda xarid</button>
                </div>
                <div class="detail-actions">
                    <button type="button" data-chat-seller="${escapeHTML(prod.storeName)}">Sotuvchiga yozish</button>
                    <button type="button" data-wish="${escapeHTML(prod.id)}">Sevimlilar</button>
                </div>
            </div>
        </div>
    `;
    openModal("productModal");
}

function openImageZoom(src, alt = "") {
    const view = el("imageZoomView");
    if (!view) return;
    view.src = safeImageSource(src, alt);
    view.alt = alt;
    openModal("imageZoomModal");
}

function updateAuthUI() {
    const guest = el("guestActions");
    const userBox = el("userActions");
    if (!currentUser) {
        if (guest) guest.hidden = false;
        if (userBox) userBox.hidden = true;
        return;
    }

    if (guest) guest.hidden = true;
    if (userBox) userBox.hidden = false;

    el("userName").textContent = currentUser.name || "Foydalanuvchi";
    el("userAvatar").textContent = (currentUser.name || "U")[0].toUpperCase();
    el("roleName").textContent =
        currentUser.role === "admin" ? "Super-Admin" :
        currentUser.role === "seller" ? "Sotuvchi" : "Mijoz";

    el("sellerCabinetButton").hidden = currentUser.role !== "seller";
    el("customerCabinetButton").hidden = currentUser.role !== "customer";
    el("adminCabinetButton").hidden = currentUser.role !== "admin";
}

function openDashboard(tab = "orders") {
    if (!currentUser) {
        openModal("authModal");
        return;
    }
    el("dashboardTitle").textContent = currentUser.name || "Shaxsiy kabinet";
    el("dashboardKicker").textContent =
        currentUser.role === "admin" ? "Super-Admin panel" :
        currentUser.role === "seller" ? (currentUser.storeName || "Sotuvchi kabineti") : "Mijoz kabineti";

    const tabs = currentUser.role === "seller"
        ? [
            { id: "orders", label: "Buyurtmalar" },
            { id: "products", label: "Mening tovarlarim" },
            { id: "add", label: "Yangi tovar" }
        ]
        : [{ id: "orders", label: "Buyurtmalarim" }];

    el("dashboardTabs").innerHTML = tabs.map((tItem, idx) =>
        `<button class="dashboard-tab ${tItem.id === tab || (!tabs.some(x => x.id === tab) && idx === 0) ? "active" : ""}" type="button" data-dash-tab="${tItem.id}">${tItem.label}</button>`
    ).join("");

    renderDashboardTab(tabs.some(x => x.id === tab) ? tab : tabs[0].id);
    openModal("dashboardModal");
}

function renderDashboardTab(tab) {
    const content = el("dashboardContent");
    if (!content) return;

    if (tab === "add" && currentUser?.role === "seller") {
        content.innerHTML = `
            <form class="checkout-form" id="newProductForm">
                <label>Tovar nomi<input name="name" type="text" required placeholder="iPhone 16 Pro Max"></label>
                <label>Kategoriya
                    <select name="category">
                        <option value="Smartfonlar">Smartfonlar</option>
                        <option value="Noutbuklar">Noutbuklar</option>
                        <option value="Aksessuarlar">Aksessuarlar</option>
                        <option value="Gadjetlar">Gadjetlar</option>
                        <option value="Kiyim-kechak">Kiyim-kechak</option>
                        <option value="Uy-ro'zg'or">Uy-ro'zg'or</option>
                    </select>
                </label>
                <label>Narxi (so'm)<input name="price" type="number" min="1000" required placeholder="15000000"></label>
                <label>Eski narxi (so'm, ixtiyoriy)<input name="oldPrice" type="number" min="0" placeholder="16500000"></label>
                <label>Rasm havolasi (URL)<input name="image" type="url" placeholder="https://..."></label>
                <label>Tavsif<textarea name="description" placeholder="Mahsulot haqida qisqacha ma'lumot"></textarea></label>
                <button class="primary-button full-button" type="submit">Tovarni qo'shish</button>
            </form>
        `;
        el("newProductForm").addEventListener("submit", e => {
            e.preventDefault();
            const fd = new FormData(e.target);
            const name = String(fd.get("name") || "").trim();
            const newProd = {
                id: "prod-" + Date.now(),
                name,
                category: String(fd.get("category") || "Smartfonlar"),
                price: Number(fd.get("price") || 0),
                oldPrice: Number(fd.get("oldPrice") || 0) || null,
                stock: 10,
                rating: 4.9,
                storeName: currentUser.storeName || "MarketNova Store",
                sellerId: currentUser.id,
                description: String(fd.get("description") || ""),
                image: safeImageSource(fd.get("image"), name)
            };
            products.unshift(newProd);
            saveJSON(STORAGE_KEYS.products, products);
            populateStoreFilter();
            renderProducts();
            showToast("Yangi tovar qo'shildi.");
            renderDashboardTab("products");
        });
        return;
    }

    if (tab === "products" && currentUser?.role === "seller") {
        const myProds = products.filter(p => p.sellerId === currentUser.id || p.storeName === currentUser.storeName);
        content.innerHTML = `<div class="dashboard-pane">${
            myProds.length ? myProds.map(p => `
                <div class="order-row">
                    <div>
                        <h4>${escapeHTML(p.name)}</h4>
                        <p>${escapeHTML(p.category)} · ${escapeHTML(formatPrice(p.price))}</p>
                    </div>
                    <button class="order-status" type="button" data-del-prod="${escapeHTML(p.id)}">O'chirish</button>
                </div>
            `).join("") : "<p>Hozircha tovarlar yo'q.</p>"
        }</div>`;
        return;
    }

    const visibleOrders = currentUser?.role === "admin"
        ? orders
        : currentUser?.role === "seller"
            ? orders.filter(o => o.storeName === currentUser.storeName)
            : orders.filter(o => o.userId === currentUser?.id);

    content.innerHTML = `<div class="dashboard-pane">${
        visibleOrders.length ? visibleOrders.map(o => `
            <div class="order-row">
                <div>
                    <h4>Buyurtma #${escapeHTML(String(o.id).slice(-6))}</h4>
                    <p>${escapeHTML(o.customerName || "Mijoz")} · ${escapeHTML(o.payment || "Naqd")} · ${escapeHTML(formatPrice(o.total))}</p>
                    <p>Manzil: ${escapeHTML(o.address || "")}</p>
                </div>
                <span class="order-status">${escapeHTML(o.status || "Yangi")}</span>
            </div>
        `).join("") : "<p>Buyurtmalar hali mavjud emas.</p>"
    }</div>`;
}

function openChat(storeName) {
    activeChatTarget = storeName || "Sotuvchi";
    el("chatTitle").textContent = `${activeChatTarget} bilan chat`;
    renderChatMessages();
    openModal("chatModal");
}

function renderChatMessages() {
    const box = el("chatMessages");
    if (!box) return;
    const thread = chats.filter(c => c.storeName === activeChatTarget);
    if (!thread.length) {
        box.innerHTML = `<p style="color:#9ba2af;font-size:12px;">Xabarlar hali yo'q. Savolingizni yozing.</p>`;
        return;
    }
    box.innerHTML = thread.map(msg => `
        <div class="chat-message ${msg.fromMe ? "me" : ""}">
            <small>${escapeHTML(msg.sender || "Siz")} · ${escapeHTML(msg.time || "")}</small>
            <p>${escapeHTML(msg.text)}</p>
        </div>
    `).join("");
    box.scrollTop = box.scrollHeight;
}

function bindEvents() {
    el("categoryNav")?.addEventListener("click", e => {
        const btn = e.target.closest(".category-button");
        if (!btn) return;
        document.querySelectorAll(".category-button").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        selectedCategory = btn.dataset.category || "Barchasi";
        renderProducts();
    });

    el("storeFilter")?.addEventListener("change", e => {
        selectedStore = e.target.value;
        renderProducts();
    });

    el("sortSelect")?.addEventListener("change", e => {
        sortMode = e.target.value;
        renderProducts();
    });

    el("allStoresButton")?.addEventListener("click", () => {
        selectedStore = "Barchasi";
        if (el("storeFilter")) el("storeFilter").value = "Barchasi";
        renderProducts();
    });

    el("searchInput")?.addEventListener("input", e => {
        searchQuery = e.target.value;
        renderProducts();
    });

    el("searchButton")?.addEventListener("click", () => {
        searchQuery = el("searchInput")?.value || "";
        renderProducts();
        el("catalog")?.scrollIntoView({ behavior: "smooth" });
    });

    el("exploreButton")?.addEventListener("click", () => {
        el("catalog")?.scrollIntoView({ behavior: "smooth" });
    });

    el("homeLink")?.addEventListener("click", () => {
        selectedCategory = "Barchasi";
        selectedStore = "Barchasi";
        searchQuery = "";
        if (el("searchInput")) el("searchInput").value = "";
        if (el("storeFilter")) el("storeFilter").value = "Barchasi";
        document.querySelectorAll(".category-button").forEach((b, i) => b.classList.toggle("active", i === 0));
        renderProducts();
    });

    el("currencySelector")?.addEventListener("change", e => {
        currentCurrency = e.target.value;
        saveJSON(STORAGE_KEYS.currency, currentCurrency);
        renderProducts();
        renderCart();
        renderWishlist();
    });

    el("cartButton")?.addEventListener("click", () => {
        renderCart();
        openPanel("cartPanel");
    });

    el("wishlistButton")?.addEventListener("click", () => {
        renderWishlist();
        openPanel("wishlistPanel");
    });

    el("authButton")?.addEventListener("click", () => openModal("authModal"));
    el("customerCabinetButton")?.addEventListener("click", () => openDashboard("orders"));
    el("sellerCabinetButton")?.addEventListener("click", () => openDashboard("orders"));
    el("adminCabinetButton")?.addEventListener("click", () => openDashboard("orders"));

    el("profileButton")?.addEventListener("click", () => {
        currentUser = null;
        localStorage.removeItem(STORAGE_KEYS.session);
        updateAuthUI();
        showToast("Tizimdan chiqdingiz.");
    });

    document.addEventListener("click", e => {
        const closeBtn = e.target.closest("[data-close]");
        if (closeBtn) {
            closeAllPanelsAndModals();
            return;
        }
        if (e.target === el("overlay") || e.target.classList.contains("modal")) {
            closeAllPanelsAndModals();
            return;
        }

        const addBtn = e.target.closest("[data-add]");
        if (addBtn) {
            addToCart(addBtn.dataset.add);
            return;
        }

        const wishBtn = e.target.closest("[data-wish]");
        if (wishBtn) {
            toggleWishlist(wishBtn.dataset.wish);
            return;
        }

        const quickBtn = e.target.closest("[data-quick]");
        if (quickBtn) {
            quickBuyProductId = quickBtn.dataset.quick;
            openModal("quickBuyModal");
            return;
        }

        const detailBtn = e.target.closest("[data-detail]");
        if (detailBtn) {
            openProductDetail(detailBtn.dataset.detail);
            return;
        }

        const storeBtn = e.target.closest("[data-store]");
        if (storeBtn) {
            selectedStore = storeBtn.dataset.store;
            if (el("storeFilter")) el("storeFilter").value = selectedStore;
            renderProducts();
            el("catalog")?.scrollIntoView({ behavior: "smooth" });
            return;
        }

        const zoomImg = e.target.closest("[data-zoom-src]");
        if (zoomImg) {
            openImageZoom(zoomImg.dataset.zoomSrc, zoomImg.alt || "");
            return;
        }

        const chatBtn = e.target.closest("[data-chat-seller]");
        if (chatBtn) {
            openChat(chatBtn.dataset.chatSeller);
            return;
        }

        const incBtn = e.target.closest("[data-cart-inc]");
        if (incBtn) {
            const id = incBtn.dataset.cartInc;
            cart[id] = (cart[id] || 0) + 1;
            saveJSON(STORAGE_KEYS.cart, cart);
            renderCart();
            return;
        }

        const decBtn = e.target.closest("[data-cart-dec]");
        if (decBtn) {
            const id = decBtn.dataset.cartDec;
            cart[id] = Math.max(0, (cart[id] || 1) - 1);
            if (!cart[id]) delete cart[id];
            saveJSON(STORAGE_KEYS.cart, cart);
            renderCart();
            return;
        }

        const remBtn = e.target.closest("[data-cart-remove]");
        if (remBtn) {
            delete cart[remBtn.dataset.cartRemove];
            saveJSON(STORAGE_KEYS.cart, cart);
            renderCart();
            return;
        }

        const dashTab = e.target.closest("[data-dash-tab]");
        if (dashTab) {
            document.querySelectorAll(".dashboard-tab").forEach(b => b.classList.remove("active"));
            dashTab.classList.add("active");
            renderDashboardTab(dashTab.dataset.dashTab);
            return;
        }

        const delProd = e.target.closest("[data-del-prod]");
        if (delProd) {
            products = products.filter(p => p.id !== delProd.dataset.delProd);
            saveJSON(STORAGE_KEYS.products, products);
            populateStoreFilter();
            renderProducts();
            renderDashboardTab("products");
            showToast("Tovar o'chirildi.");
        }
    });

    document.querySelectorAll(".auth-tab").forEach(tabBtn => {
        tabBtn.addEventListener("click", () => {
            document.querySelectorAll(".auth-tab").forEach(b => b.classList.remove("active"));
            tabBtn.classList.add("active");
            const target = tabBtn.dataset.authTab;
            el("loginForm").hidden = target !== "login";
            el("customerRegisterForm").hidden = target !== "customerRegister";
            el("sellerRegisterForm").hidden = target !== "sellerRegister";
            el("adminLoginForm").hidden = target !== "adminLogin";
        });
    });

    el("loginForm")?.addEventListener("submit", e => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const email = String(fd.get("email") || "").trim().toLowerCase();
        const password = String(fd.get("password") || "");
        const found = users.find(u => u.email.toLowerCase() === email && u.password === password);
        if (!found) {
            showToast("Email yoki parol noto'g'ri.");
            return;
        }
        currentUser = found;
        saveJSON(STORAGE_KEYS.session, currentUser);
        updateAuthUI();
        closeAllPanelsAndModals();
        showToast(`Xush kelibsiz, ${found.name}!`);
    });

    el("customerRegisterForm")?.addEventListener("submit", e => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const newUser = {
            id: "user-" + Date.now(),
            role: "customer",
            name: String(fd.get("name") || "").trim(),
            phone: String(fd.get("phone") || "").trim(),
            email: String(fd.get("email") || "").trim(),
            password: String(fd.get("password") || "")
        };
        users.push(newUser);
        saveJSON(STORAGE_KEYS.users, users);
        currentUser = newUser;
        saveJSON(STORAGE_KEYS.session, currentUser);
        updateAuthUI();
        closeAllPanelsAndModals();
        showToast("Mijoz sifatida ro'yxatdan o'tdingiz!");
    });

    el("sellerRegisterForm")?.addEventListener("submit", e => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const newSeller = {
            id: "seller-" + Date.now(),
            role: "seller",
            name: String(fd.get("name") || "").trim(),
            storeName: String(fd.get("storeName") || "Yangi Do'kon").trim(),
            phone: String(fd.get("phone") || "").trim(),
            email: String(fd.get("email") || "").trim(),
            password: String(fd.get("password") || ""),
            storeDescription: String(fd.get("storeDescription") || "").trim()
        };
        users.push(newSeller);
        saveJSON(STORAGE_KEYS.users, users);
        currentUser = newSeller;
        saveJSON(STORAGE_KEYS.session, currentUser);
        updateAuthUI();
        closeAllPanelsAndModals();
        showToast("Sotuvchi kabineti ochildi!");
    });

    el("adminLoginForm")?.addEventListener("submit", e => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const login = String(fd.get("email") || "").trim();
        const pass = String(fd.get("password") || "");
        if (login === "admin" && pass === "admin123") {
            currentUser = users.find(u => u.role === "admin") || { id: "admin-1", role: "admin", name: "Super-Admin" };
            saveJSON(STORAGE_KEYS.session, currentUser);
            updateAuthUI();
            closeAllPanelsAndModals();
            showToast("Super-Admin tizimga kirdi.");
        } else {
            showToast("Admin login yoki parol noto'g'ri.");
        }
    });

    el("applyPromoButton")?.addEventListener("click", () => {
        const code = String(el("promoInput")?.value || "").trim().toUpperCase();
        const msg = el("promoMessage");
        const promo = promos.find(p => p.active && p.code.toUpperCase() === code);
        if (promo) {
            appliedPromo = promo;
            if (msg) {
                msg.textContent = `Promokod qo'llandi: ${promo.code} (-${promo.value}%)`;
                msg.className = "promo-message success";
            }
            renderCart();
        } else {
            appliedPromo = null;
            if (msg) {
                msg.textContent = "Promokod topilmadi.";
                msg.className = "promo-message error";
            }
            renderCart();
        }
    });

    el("checkoutButton")?.addEventListener("click", () => {
        if (!getCartSubtotal()) {
            showToast("Savatcha bo'sh.");
            return;
        }
        openModal("checkoutModal");
    });

    el("checkoutForm")?.addEventListener("submit", e => {
        e.preventDefault();
        const subtotal = getCartSubtotal();
        if (!subtotal) return;
        const fd = new FormData(e.target);
        const order = {
            id: "ord-" + Date.now(),
            userId: currentUser?.id || "guest",
            customerName: currentUser?.name || "Mijoz",
            address: String(fd.get("address") || "").trim(),
            payment: String(fd.get("payment") || "Naqd"),
            total: Math.max(0, subtotal - getCartDiscount(subtotal)),
            status: "Yangi"
        };
        orders.unshift(order);
        saveJSON(STORAGE_KEYS.orders, orders);
        cart = {};
        appliedPromo = null;
        saveJSON(STORAGE_KEYS.cart, cart);
        renderCart();
        e.target.reset();
        closeAllPanelsAndModals();
        showToast("Buyurtma tasdiqlandi!");
    });

    el("quickBuyForm")?.addEventListener("submit", e => {
        e.preventDefault();
        const prod = products.find(p => p.id === quickBuyProductId);
        if (!prod) return;
        const fd = new FormData(e.target);
        orders.unshift({
            id: "qb-" + Date.now(),
            userId: currentUser?.id || "guest",
            customerName: String(fd.get("name") || "Mijoz").trim(),
            address: "1 klikda xarid · Tel: " + String(fd.get("phone") || "").trim(),
            payment: "Naqd",
            total: Number(prod.price || 0),
            status: "Yangi"
        });
        saveJSON(STORAGE_KEYS.orders, orders);
        e.target.reset();
        closeAllPanelsAndModals();
        showToast("Buyurtma qabul qilindi!");
    });

    el("chatForm")?.addEventListener("submit", e => {
        e.preventDefault();
        if (!activeChatTarget) return;
        const fd = new FormData(e.target);
        const text = String(fd.get("message") || "").trim();
        if (!text) return;
        const now = new Date().toLocaleTimeString("uz-UZ", { hour: "2-digit", minute: "2-digit" });
        chats.push({
            storeName: activeChatTarget,
            sender: currentUser?.name || "Mijoz",
            text,
            time: now,
            fromMe: true
        });
        saveJSON(STORAGE_KEYS.chats, chats);
        e.target.reset();
        renderChatMessages();
    });
}

document.addEventListener("DOMContentLoaded", () => {
    initStorage();
    if (el("currencySelector")) el("currencySelector").value = currentCurrency;
    populateStoreFilter();
    updateAuthUI();
    renderProducts();
    renderCart();
    renderWishlist();
    bindEvents();
});