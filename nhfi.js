/* =========================
   NEXUS: АВТОРИЗАЦИЯ
========================= */

let accounts = [];
let currentUser = null;

function showAuth(mode) {
    document.getElementById("loginForm").classList.toggle(
        "hidden", mode !== "login"
    );

    document.getElementById("registerForm").classList.toggle(
        "hidden", mode !== "register"
    );

    document.getElementById("loginTab").classList.toggle(
        "active", mode === "login"
    );

    document.getElementById("registerTab").classList.toggle(
        "active", mode === "register"
    );

    document.getElementById("authTitle").innerText =
        mode === "login" ? "Добро пожаловать!" : "Создать аккаунт";

    document.getElementById("authSubtitle").innerText =
        mode === "login"
        ? "Войди в свой аккаунт"
        : "Заполни данные для регистрации";

    document.getElementById("loginMessage").innerText = "";
    document.getElementById("registerMessage").innerText = "";
}

// Сообщения
function setMessage(id, text, color) {
    const element = document.getElementById(id);
    element.innerText = text;
    element.style.color = color;
}

// Регистрация
document.getElementById("registerForm").addEventListener(
    "submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("regName").value.trim();
        const email = document.getElementById("regEmail").value.trim().toLowerCase();
        const password = document.getElementById("regPassword").value;
        const confirm = document.getElementById("confirmPassword").value;

        if (password.length < 6) {
            setMessage("registerMessage",
                "Пароль должен содержать минимум 6 символов!", "#ff7777");
            return;
        }

        if (password !== confirm) {
            setMessage("registerMessage",
                "Пароли не совпадают!", "#ff7777");
            return;
        }

        if (accounts.some(user => user.email === email)) {
            setMessage("registerMessage",
                "Этот аккаунт уже зарегистрирован!", "#ff7777");
            return;
        }

        accounts.push({
            name: name,
            email: email,
            password: password
        });

        currentUser = accounts[accounts.length - 1];

        setMessage("registerMessage",
            "Регистрация успешна! Открываем магазин...", "#5de2a0");

        setTimeout(() => {
            enterShop();
            this.reset();
        }, 800);
    }
);

// Авторизация
document.getElementById("loginForm").addEventListener(
    "submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const password = document.getElementById("loginPassword").value;

        const user = accounts.find(account =>
            account.email === email &&
            account.password === password
        );

        if (!user) {
            setMessage("loginMessage",
                "Неверная почта или пароль!", "#ff7777");
            return;
        }

        currentUser = user;
        enterShop();
        this.reset();
    }
);

// Переход в магазин
function enterShop() {
    document.getElementById("authPage").classList.add("hidden");
    document.getElementById("shopPage").classList.remove("hidden");

    document.getElementById("userGreeting").innerText =
        "Привет, " + currentUser.name + "!";

    window.scrollTo(0, 0);

    renderProducts();
    updateCart();
}

// Выход
function logout() {
    currentUser = null;
    cart = [];

    closeCart();
    closeCheckout();

    document.getElementById("shopPage").classList.add("hidden");
    document.getElementById("authPage").classList.remove("hidden");

    showAuth("login");
    window.scrollTo(0, 0);
}


/* =========================
   FLOWER HOUSE: КАТАЛОГ
========================= */

const products = [
    {
        id: 1,
        name: "Красные розы",
        category: "roses",
        description: "25 красных роз",
        price: 18000,
        image: "https://images.unsplash.com/photo-1548094990-c16ca90f1f0d?w=600"
    },
    {
        id: 2,
        name: "Розовый букет",
        category: "roses",
        description: "Нежные розовые розы",
        price: 15000,
        image: "https://images.unsplash.com/photo-1520763185298-1b434c919102?w=600"
    },
    {
        id: 3,
        name: "Белые тюльпаны",
        category: "tulips",
        description: "15 белых тюльпанов",
        price: 12000,
        image: "https://images.unsplash.com/photo-1528913775512-624d24b27b96?w=600"
    },
    {
        id: 4,
        name: "Весенний микс",
        category: "tulips",
        description: "Яркие весенние цветы",
        price: 14000,
        image: "https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=600"
    },
    {
        id: 5,
        name: "Нежные пионы",
        category: "peonies",
        description: "Розовые пионы",
        price: 22000,
        image: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=600"
    },
    {
        id: 6,
        name: "Пионовая мечта",
        category: "peonies",
        description: "Авторская композиция",
        price: 25000,
        image: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=600"
    },
    {
        id: 7,
        name: "Букет нежности",
        category: "roses",
        description: "Розы в красивой упаковке",
        price: 19500,
        image: "https://images.unsplash.com/photo-1562690868-60bbe7293e94?w=600"
    },
    {
        id: 8,
        name: "Цветочная радость",
        category: "tulips",
        description: "Яркий букет для подарка",
        price: 16500,
        image: "https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?w=600"
    }
];

let cart = [];

function formatPrice(price) {
    return price.toLocaleString("ru-RU") + " ₸";
}

// Отображение товаров
function renderProducts() {
    const container = document.getElementById("products");

    const search = document.getElementById("searchInput").value.toLowerCase();
    const category = document.getElementById("categoryFilter").value;
    const sort = document.getElementById("sortFilter").value;

    let filtered = products.filter(product =>
        product.name.toLowerCase().includes(search) &&
        (category === "all" || product.category === category)
    );

    if (sort === "cheap") {
        filtered.sort((a, b) => a.price - b.price);
    }

    if (sort === "expensive") {
        filtered.sort((a, b) => b.price - a.price);
    }

    container.innerHTML = "";

    if (filtered.length === 0) {
        container.innerHTML = '<p class="empty">Букеты не найдены 🌸</p>';
        return;
    }

    filtered.forEach(product => {
        container.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p>${product.description}</p>
                    <div class="product-price">${formatPrice(product.price)}</div>
                    <button class="add-button"
                        onclick="addToCart(${product.id})">
                        + В корзину
                    </button>
                </div>
            </div>
        `;
    });
}


/* =========================
   КОРЗИНА
========================= */

function addToCart(id) {
    const product = products.find(item => item.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
}

function updateCart() {
    const container = document.getElementById("cartItems");

    const count = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    document.getElementById("cartCount").innerText = count;
    document.getElementById("cartTotal").innerText = formatPrice(total);

    container.innerHTML = "";

    if (cart.length === 0) {
        container.innerHTML =
            '<p class="empty">Твоя корзина пока пуста 🌷</p>';
        return;
    }

    cart.forEach(item => {
        container.innerHTML += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">

                <div class="cart-item-info">
                    <strong>${item.name}</strong>
                    <p>${formatPrice(item.price)}</p>

                    <div class="quantity">
                        <button onclick="changeQuantity(${item.id}, -1)">−</button>
                        <span>${item.quantity}</span>
                        <button onclick="changeQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>

                <button class="remove-btn"
                    onclick="removeFromCart(${item.id})">✕</button>
            </div>
        `;
    });
}

function changeQuantity(id, amount) {
    const item = cart.find(product => product.id === id);
    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeFromCart(id);
    } else {
        updateCart();
    }
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

function openCart() {
    document.getElementById("cartPanel").classList.add("open");
    document.getElementById("overlay").classList.remove("hidden");
}

function closeCart() {
    document.getElementById("cartPanel").classList.remove("open");
    document.getElementById("overlay").classList.add("hidden");
}


/* =========================
   ОФОРМЛЕНИЕ ЗАКАЗА
========================= */

function openCheckout() {
    if (cart.length === 0) {
        alert("Сначала добавьте цветы в корзину!");
        return;
    }

    closeCart();
    document.getElementById("checkoutModal").classList.remove("hidden");
}

function closeCheckout() {
    document.getElementById("checkoutModal").classList.add("hidden");
}

document.getElementById("checkoutForm").addEventListener(
    "submit", function(event) {
        event.preventDefault();

        if (cart.length === 0) return;

        const name = document.getElementById("customerName").value;
        const phone = document.getElementById("customerPhone").value;
        const address = document.getElementById("customerAddress").value;
        const date = document.getElementById("deliveryDate").value;
        const total = cart.reduce(
            (sum, item) => sum + item.price * item.quantity, 0
        );

        alert(
            "Спасибо за заказ, " + name + "!\n\n" +
            "Телефон: " + phone + "\n" +
            "Адрес: " + address + "\n" +
            "Дата доставки: " + date + "\n" +
            "Сумма: " + formatPrice(total) + "\n\n" +
            "Ваш заказ оформлен в демонстрационном режиме!"
        );

        cart = [];
        updateCart();
        this.reset();
        closeCheckout();
    }
);