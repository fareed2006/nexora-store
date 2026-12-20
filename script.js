
"use strict";

// ======================================
// NEXORA - COMPLETE E-COMMERCE JAVASCRIPT
// ======================================


// 1. PRODUCT DATABASE
const products = [
    {
        id: 1,
        name: "Classic White Shirt",
        category: "Men",
        price: 899,
        oldPrice: 1299,
        rating: 4.8,
        badge: "BESTSELLER",
        image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=700&q=85",
        description: "A timeless white shirt with a comfortable fit. Perfect for casual and formal occasions."
    },
    {
        id: 2,
        name: "Essential Black Tee",
        category: "Men",
        price: 599,
        oldPrice: 799,
        rating: 4.6,
        badge: "POPULAR",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=85",
        description: "An everyday essential made for comfort, simplicity and effortless style."
    },
    {
        id: 3,
        name: "Urban Denim Jacket",
        category: "Men",
        price: 1799,
        oldPrice: 2299,
        rating: 4.7,
        badge: "NEW",
        image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=700&q=85",
        description: "A modern denim jacket that brings a relaxed look to your everyday wardrobe."
    },
    {
        id: 4,
        name: "Elegant Summer Dress",
        category: "Women",
        price: 1499,
        oldPrice: 1899,
        rating: 4.9,
        badge: "TRENDING",
        image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=700&q=85",
        description: "A beautiful summer dress designed with an elegant silhouette and comfortable feel."
    },
    {
        id: 5,
        name: "Minimal Beige Outfit",
        category: "Women",
        price: 1299,
        oldPrice: 1699,
        rating: 4.7,
        badge: "NEW",
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&q=85",
        description: "A minimal and versatile outfit for a clean, contemporary look."
    },
    {
        id: 6,
        name: "Classic Handbag",
        category: "Women",
        price: 1199,
        oldPrice: 1599,
        rating: 4.5,
        badge: "POPULAR",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=85",
        description: "A stylish everyday handbag with a versatile design."
    },
    {
        id: 7,
        name: "Street Style Sneakers",
        category: "Shoes",
        price: 1999,
        oldPrice: 2599,
        rating: 4.9,
        badge: "BESTSELLER",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=85",
        description: "Comfortable sneakers with a bold streetwear-inspired design."
    },
    {
        id: 8,
        name: "Everyday White Sneakers",
        category: "Shoes",
        price: 1699,
        oldPrice: 2199,
        rating: 4.6,
        badge: "NEW",
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=700&q=85",
        description: "Clean white sneakers designed to pair with almost any outfit."
    },
    {
        id: 9,
        name: "Premium Wrist Watch",
        category: "Accessories",
        price: 2499,
        oldPrice: 3199,
        rating: 4.8,
        badge: "PREMIUM",
        image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=700&q=85",
        description: "A sophisticated timepiece with a timeless design."
    },
    {
        id: 10,
        name: "Urban Sunglasses",
        category: "Accessories",
        price: 799,
        oldPrice: 1099,
        rating: 4.5,
        badge: "TRENDING",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=85",
        description: "Modern sunglasses that complete your everyday look."
    },
    {
        id: 11,
        name: "Leather Wallet",
        category: "Accessories",
        price: 699,
        oldPrice: 899,
        rating: 4.4,
        badge: "POPULAR",
        image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=700&q=85",
        description: "A compact wallet with a practical and elegant design."
    },
    {
        id: 12,
        name: "Premium Casual Shoes",
        category: "Shoes",
        price: 1899,
        oldPrice: 2399,
        rating: 4.7,
        badge: "LIMITED",
        image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=700&q=85",
        description: "Versatile casual shoes made for everyday movement and comfort."
    }
];


// 2. STATE AND STORAGE
function readStorage(key) {
    try {
        const data = JSON.parse(localStorage.getItem(key));
        return Array.isArray(data) ? data : [];
    } catch {
        return [];
    }
}

let cart = readStorage("nexora_cart");
let wishlist = readStorage("nexora_wishlist");

let currentCategory = "All";
let currentSearch = "";

const currency = amount =>
    "₹" + Number(amount).toLocaleString("en-IN");

function saveData() {
    localStorage.setItem("nexora_cart", JSON.stringify(cart));
    localStorage.setItem("nexora_wishlist", JSON.stringify(wishlist));
}


// 3. SELECT ELEMENTS
const productGrid = document.getElementById("productGrid");
const noResults = document.getElementById("noResults");

const cartDrawer = document.getElementById("cartDrawer");
const wishlistDrawer = document.getElementById("wishlistDrawer");
const overlay = document.getElementById("overlay");

const cartItems = document.getElementById("cartItems");
const cartEmpty = document.getElementById("cartEmpty");
const cartSummary = document.getElementById("cartSummary");

const quickViewModal = document.getElementById("quickViewModal");
const checkoutModal = document.getElementById("checkoutModal");


// 4. TOAST MESSAGE
let toastTimer;

function showToast(message) {
    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}


// 5. PRODUCT RENDERING
function renderProducts() {
    let filtered = products.filter(product => {
        const matchesCategory =
            currentCategory === "All" ||
            product.category === currentCategory;

        const searchText =
            `${product.name} ${product.category}`.toLowerCase();

        const matchesSearch =
            searchText.includes(currentSearch.toLowerCase());

        return matchesCategory && matchesSearch;
    });

    const sortType = document.getElementById("sortSelect").value;

    if (sortType === "low") {
        filtered.sort((a, b) => a.price - b.price);
    }

    if (sortType === "high") {
        filtered.sort((a, b) => b.price - a.price);
    }

    if (sortType === "rating") {
        filtered.sort((a, b) => b.rating - a.rating);
    }

    noResults.hidden = filtered.length !== 0;

    productGrid.innerHTML = filtered.map(product => {
        const isLiked = wishlist.includes(product.id);

        return `
            <article class="product-card">

                <div class="product-image">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        loading="lazy"
                    >

                    <span class="product-badge">
                        ${product.badge}
                    </span>

                    <button
                        class="wishlist-btn ${isLiked ? "active" : ""}"
                        data-action="wishlist"
                        data-id="${product.id}"
                        aria-label="Add ${product.name} to wishlist"
                    >
                        ${isLiked ? "♥" : "♡"}
                    </button>

                    <button
                        class="quick-btn"
                        data-action="quick"
                        data-id="${product.id}"
                    >
                        QUICK VIEW
                    </button>

                </div>

                <div class="product-info">

                    <p class="product-category">
                        ${product.category}
                    </p>

                    <h3 class="product-name">
                        ${product.name}
                    </h3>

                    <p class="product-rating">
                        ★★★★★ <span>(${product.rating})</span>
                    </p>

                    <p class="product-price">
                        ${currency(product.price)}
                        <span class="old-price">
                            ${currency(product.oldPrice)}
                        </span>
                    </p>

                    <button
                        class="add-btn"
                        data-action="add"
                        data-id="${product.id}"
                    >
                        ADD TO BAG +
                    </button>

                </div>

            </article>
        `;
    }).join("");
}


// 6. CATEGORY FILTERS
document.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", () => {

        document.querySelectorAll(".filter-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        currentCategory = button.dataset.category;

        renderProducts();
    });
});


// CATEGORY CARDS
document.querySelectorAll(".category-card").forEach(button => {
    button.addEventListener("click", () => {
        currentCategory = button.dataset.category;

        document.querySelectorAll(".filter-btn").forEach(btn => {
            btn.classList.toggle(
                "active",
                btn.dataset.category === currentCategory
            );
        });

        renderProducts();

        document.getElementById("shop").scrollIntoView({
            behavior: "smooth"
        });
    });
});


// 7. PRODUCT SORTING
document.getElementById("sortSelect").addEventListener("change", renderProducts);


// 8. PRODUCT SEARCH
const searchPanel = document.getElementById("searchPanel");
const searchInput = document.getElementById("searchInput");

document.getElementById("searchToggle").addEventListener("click", () => {
    searchPanel.classList.toggle("active");

    if (searchPanel.classList.contains("active")) {
        searchInput.focus();
    }
});

document.getElementById("closeSearch").addEventListener("click", () => {
    searchPanel.classList.remove("active");
});

searchInput.addEventListener("input", event => {
    currentSearch = event.target.value;
    renderProducts();

    document.getElementById("shop").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});


// 9. ADD TO CART
function addToCart(id) {
    const product = products.find(item => item.id === id);

    if (!product) return;

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id,
            quantity: 1
        });
    }

    saveData();
    renderCart();
    showToast(product.name + " added to your bag!");
}


// 10. CHANGE CART QUANTITY
function changeQuantity(id, amount) {
    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);
    }

    saveData();
    renderCart();
}


// 11. REMOVE FROM CART
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);

    saveData();
    renderCart();

    showToast("Product removed from bag.");
}


// 12. CART TOTALS
function getCartTotals() {
    let subtotal = 0;

    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);

        if (product) {
            subtotal += product.price * item.quantity;
        }
    });

    const delivery =
        subtotal === 0 || subtotal >= 1999 ? 0 : 99;

    return {
        subtotal,
        delivery,
        total: subtotal + delivery
    };
}


// 13. RENDER CART
function renderCart() {
    const totalQuantity = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    document.getElementById("cartCount").textContent = totalQuantity;
    document.getElementById("drawerCount").textContent =
        `(${totalQuantity})`;

    const totals = getCartTotals();

    document.getElementById("cartSubtotal").textContent =
        currency(totals.subtotal);

    document.getElementById("cartDelivery").textContent =
        totals.delivery === 0 ? "FREE" : currency(totals.delivery);

    document.getElementById("cartTotal").textContent =
        currency(totals.total);

    document.getElementById("checkoutTotal").textContent =
        currency(totals.total);

    cartEmpty.hidden = cart.length !== 0;
    cartSummary.hidden = cart.length === 0;

    cartItems.innerHTML = cart.map(item => {
        const product = products.find(p => p.id === item.id);

        if (!product) return "";

        return `
            <div class="cart-item">

                <img src="${product.image}" alt="${product.name}">

                <div>
                    <h4>${product.name}</h4>
                    <p>${currency(product.price)}</p>

                    <div class="quantity-control">

                        <button
                            data-action="decrease"
                            data-id="${item.id}"
                        >−</button>

                        <span>${item.quantity}</span>

                        <button
                            data-action="increase"
                            data-id="${item.id}"
                        >+</button>

                    </div>
                </div>

                <button
                    class="remove-btn"
                    data-action="remove"
                    data-id="${item.id}"
                >
                    REMOVE
                </button>

            </div>
        `;
    }).join("");
}


// 14. WISHLIST
function toggleWishlist(id) {
    if (wishlist.includes(id)) {
        wishlist = wishlist.filter(item => item !== id);
        showToast("Removed from wishlist.");
    } else {
        wishlist.push(id);
        showToast("Added to wishlist!");
    }

    saveData();
    renderProducts();
    renderWishlist();
}

function renderWishlist() {
    document.getElementById("wishlistCount").textContent =
        wishlist.length;

    const container = document.getElementById("wishlistItems");

    if (wishlist.length === 0) {
        container.innerHTML = `
            <div class="cart-empty">
                <div>♡</div>
                <h3>No favourites yet</h3>
                <p>Save products you love here.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = wishlist.map(id => {
        const product = products.find(p => p.id === id);

        if (!product) return "";

        return `
            <div class="wishlist-item">
                <img src="${product.image}" alt="${product.name}">

                <div>
                    <h4>${product.name}</h4>
                    <p>${currency(product.price)}</p>

                    <button
                        data-action="wishlist-add"
                        data-id="${product.id}"
                    >
                        ADD TO BAG
                    </button>
                </div>

                <button
                    data-action="wishlist-remove"
                    data-id="${product.id}"
                >
                    ✕
                </button>
            </div>
        `;
    }).join("");
}


// 15. QUICK VIEW
function openQuickView(id) {
    const product = products.find(p => p.id === id);

    if (!product) return;

    document.getElementById("quickViewContent").innerHTML = `
        <div class="quick-view-content">

            <img src="${product.image}" alt="${product.name}">

            <div>
                <p class="eyebrow">${product.category}</p>

                <h2>${product.name}</h2>

                <p class="product-rating">
                    ★★★★★ (${product.rating})
                </p>

                <div class="product-price">
                    ${currency(product.price)}
                    <span class="old-price">
                        ${currency(product.oldPrice)}
                    </span>
                </div>

                <p>${product.description}</p>

                <button
                    class="add-btn"
                    data-action="add"
                    data-id="${product.id}"
                >
                    ADD TO BAG +
                </button>
            </div>

        </div>
    `;

    openModal("quickViewModal");
}


// 16. OPEN AND CLOSE DRAWERS
function syncOverlay() {
    const anyDrawerOpen =
        cartDrawer.classList.contains("active") ||
        wishlistDrawer.classList.contains("active");

    const anyModalOpen =
        document.querySelector(".modal.active") !== null;

    overlay.classList.toggle("active", anyDrawerOpen);
    document.body.classList.toggle(
        "no-scroll",
        anyDrawerOpen || anyModalOpen
    );
}

function openDrawer(drawer) {
    cartDrawer.classList.remove("active");
    wishlistDrawer.classList.remove("active");

    drawer.classList.add("active");

    overlay.classList.add("active");
    document.body.classList.add("no-scroll");
}

function closeDrawers() {
    cartDrawer.classList.remove("active");
    wishlistDrawer.classList.remove("active");

    syncOverlay();
}

document.getElementById("cartTrigger").addEventListener("click", () => {
    openDrawer(cartDrawer);
});

document.getElementById("wishlistHeader").addEventListener("click", () => {
    renderWishlist();
    openDrawer(wishlistDrawer);
});

document.getElementById("closeCart").addEventListener("click", closeDrawers);
document.getElementById("closeWishlist").addEventListener("click", closeDrawers);
document.getElementById("continueShopping").addEventListener("click", closeDrawers);

overlay.addEventListener("click", closeDrawers);


// 17. MODALS
function openModal(id) {
    const modal = document.getElementById(id);

    if (!modal) return;

    closeDrawers();

    modal.classList.add("active");
    document.body.classList.add("no-scroll");
}

function closeModal(id) {
    const modal = document.getElementById(id);

    if (modal) {
        modal.classList.remove("active");
    }

    syncOverlay();
}

document.querySelectorAll("[data-close]").forEach(button => {
    button.addEventListener("click", () => {
        closeModal(button.dataset.close);
    });
});

document.querySelectorAll(".modal").forEach(modal => {
    modal.addEventListener("click", event => {
        if (event.target === modal) {
            closeModal(modal.id);
        }
    });
});


// 18. CHECKOUT
document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (cart.length === 0) {
        showToast("Your shopping bag is empty.");
        return;
    }

    document.getElementById("checkoutTotal").textContent =
        currency(getCartTotals().total);

    closeDrawers();
    openModal("checkoutModal");
});

document.getElementById("checkoutForm").addEventListener("submit", event => {
    event.preventDefault();

    if (cart.length === 0) {
        showToast("Your bag is empty.");
        closeModal("checkoutModal");
        return;
    }

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const email = document.getElementById("customerEmail").value.trim();
    const address = document.getElementById("customerAddress").value.trim();

    if (!name || !phone || !email || !address) {
        showToast("Please complete all details.");
        return;
    }

    const totals = getCartTotals();

    const orderId = "NXR" + Date.now().toString().slice(-7);

    const order = {
        orderId,
        customer: {
            name,
            phone,
            email,
            address
        },
        items: cart.map(item => {
            const product = products.find(p => p.id === item.id);

            return {
                name: product.name,
                price: product.price,
                quantity: item.quantity
            };
        }),
        total: totals.total,
        date: new Date().toISOString(),
        status: "Demo order"
    };

    // Demo order only: save order locally in this browser.
    const previousOrders = readStorage("nexora_orders");
    previousOrders.push(order);

    localStorage.setItem(
        "nexora_orders",
        JSON.stringify(previousOrders)
    );

    alert(
        `Thank you, ${name}!\n\n` +
        `Your demo order has been created.\n` +
        `Order ID: ${orderId}\n` +
        `Total: ${currency(totals.total)}\n\n` +
        `This is a demonstration only. No payment was collected.`
    );

    cart = [];
    saveData();

    renderCart();
    closeModal("checkoutModal");

    event.target.reset();

    showToast("Demo order completed successfully!");
});


// 19. NEWSLETTER DEMO
document.getElementById("newsletterForm").addEventListener("submit", event => {
    event.preventDefault();

    const email = document.getElementById("newsletterEmail").value.trim();

    if (!email) return;

    document.getElementById("newsletterMessage").textContent =
        "Thank you! Your demo subscription is recorded.";

    event.target.reset();
});


// 20. MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
    nav.classList.toggle("active");

    menuToggle.textContent =
        nav.classList.contains("active") ? "✕" : "☰";
});

nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});


// 21. EVENT DELEGATION
document.addEventListener("click", event => {
    const button = event.target.closest("[data-action]");

    if (!button) return;

    const action = button.dataset.action;
    const id = Number(button.dataset.id);

    if (action === "add") {
        addToCart(id);
    }

    if (action === "wishlist") {
        toggleWishlist(id);
    }

    if (action === "quick") {
        openQuickView(id);
    }

    if (action === "increase") {
        changeQuantity(id, 1);
    }

    if (action === "decrease") {
        changeQuantity(id, -1);
    }

    if (action === "remove") {
        removeFromCart(id);
    }

    if (action === "wishlist-add") {
        addToCart(id);
    }

    if (action === "wishlist-remove") {
        toggleWishlist(id);
    }
});


// 22. KEYBOARD ESCAPE
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeDrawers();

        document.querySelectorAll(".modal.active").forEach(modal => {
            closeModal(modal.id);
        });

        searchPanel.classList.remove("active");
    }
});


// 23. HEADER SCROLL EFFECT
window.addEventListener("scroll", () => {
    document.getElementById("header").classList.toggle(
        "scrolled",
        window.scrollY > 30
    );
});


// 24. INITIALIZE WEBSITE
renderProducts();
renderCart();
renderWishlist();

console.log("NEXORA E-Commerce Website Loaded Successfully!");
