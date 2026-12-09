// Product data: the catalogue is rendered from this JavaScript array.
const products = [
  { id: 1, name: "Cloud Notebook", price: 249, category: "Desk", icon: "📓", color: "#e8e6d8", tag: "BESTSELLER" },
  { id: 2, name: "Sunday Bottle", price: 399, category: "Lifestyle", icon: "🧴", color: "#dce9e8", tag: "EVERYDAY" },
  { id: 3, name: "Pebble Speaker", price: 899, category: "Tech", icon: "🔊", color: "#e8dcd5", tag: "NEW IN" },
  { id: 4, name: "Focus Desk Lamp", price: 749, category: "Desk", icon: "💡", color: "#eee6ca", tag: "DESIGN PICK" },
  { id: 5, name: "Soft Tote", price: 299, category: "Lifestyle", icon: "👜", color: "#e6e0ed", tag: "LIGHTWEIGHT" },
  { id: 6, name: "Studio Headphones", price: 1299, category: "Tech", icon: "🎧", color: "#dce3ed", tag: "FAN FAVOURITE" },
  { id: 7, name: "Daily Planner", price: 329, category: "Desk", icon: "🗓️", color: "#e9ddd5", tag: "GET ORGANISED" },
  { id: 8, name: "Calm Candle", price: 449, category: "Lifestyle", icon: "🕯️", color: "#e5e9d8", tag: "SLOW DOWN" }
];

const money = value => value.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
let cart = {};
try { cart = JSON.parse(localStorage.getItem("nova-cart") || "{}") || {}; } catch { cart = {}; }

const productGrid = document.getElementById("productGrid");
const cartItems = document.getElementById("cartItems");
const headerCount = document.getElementById("headerCount");
const cartCount = document.getElementById("cartCount");
const subtotalEl = document.getElementById("subtotal");
const deliveryEl = document.getElementById("delivery");
const totalEl = document.getElementById("total");
const checkoutBtn = document.getElementById("checkoutBtn");
const toast = document.getElementById("toast");
let activeCategory = "All";
let toastTimer;

function renderProducts() {
  const visible = activeCategory === "All" ? products : products.filter(p => p.category === activeCategory);
  productGrid.innerHTML = visible.map(p => `
    <article class="product-card">
      <div class="product-art" style="background:${p.color}">
        <span class="product-tag">${p.tag}</span><span class="product-symbol" aria-hidden="true">${p.icon}</span>
      </div>
      <div class="product-info">
        <span class="product-category">${p.category}</span>
        <h3>${p.name}</h3>
        <div class="product-bottom"><span class="price">${money(p.price)}</span>
          <button class="add-btn" data-add="${p.id}">＋ Add to cart</button>
        </div>
      </div>
    </article>`).join("");
}

function getCartProducts() {
  return Object.entries(cart).map(([id, qty]) => {
    const product = products.find(p => p.id === Number(id));
    return product && qty > 0 ? { ...product, qty } : null;
  }).filter(Boolean);
}

function calculateTotals() {
  const subtotal = getCartProducts().reduce((sum, item) => sum + item.price * item.qty, 0);
  const delivery = subtotal > 0 && subtotal < 500 ? 40 : 0;
  return { subtotal, delivery, total: subtotal + delivery };
}

function saveCart() {
  localStorage.setItem("nova-cart", JSON.stringify(cart));
  renderCart();
}

function renderCart() {
  const items = getCartProducts();
  const count = items.reduce((sum, item) => sum + item.qty, 0);
  const totals = calculateTotals();
  headerCount.textContent = count;
  cartCount.textContent = `(${count})`;
  checkoutBtn.disabled = count === 0;

  if (!items.length) {
    cartItems.innerHTML = `<div class="empty-cart"><span>✳</span><strong>Your cart is taking a break.</strong><p>Add something lovely to get started.</p></div>`;
  } else {
    cartItems.innerHTML = items.map(item => `
      <div class="cart-row">
        <div class="cart-thumb" style="background:${item.color}">${item.icon}</div>
        <div class="cart-product"><strong>${item.name}</strong><small>${money(item.price)} each</small>
          <div class="qty-controls">
            <button data-qty="${item.id}" data-delta="-1" aria-label="Decrease ${item.name} quantity">−</button>
            <span>${item.qty}</span>
            <button data-qty="${item.id}" data-delta="1" aria-label="Increase ${item.name} quantity">+</button>
          </div>
        </div>
        <div><strong style="font-size:11px">${money(item.price * item.qty)}</strong><br><button class="remove-btn" data-remove="${item.id}">Remove</button></div>
      </div>`).join("");
  }
  subtotalEl.textContent = money(totals.subtotal);
  deliveryEl.textContent = totals.delivery ? money(totals.delivery) : (totals.subtotal ? "FREE" : money(0));
  totalEl.textContent = money(totals.total);
  document.getElementById("deliveryNote").textContent = totals.subtotal === 0
    ? "Free delivery on orders of ₹500 or more."
    : totals.delivery ? "Add ₹" + (500 - totals.subtotal) + " more for free delivery." : "You unlocked free delivery!";
}

function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  saveCart();
  const item = products.find(p => p.id === id);
  showToast(`${item.name} added to your bag`);
}
function changeQuantity(id, delta) {
  cart[id] = (cart[id] || 0) + delta;
  if (cart[id] <= 0) delete cart[id];
  saveCart();
}
function removeItem(id) {
  delete cart[id];
  saveCart();
  showToast("Item removed from your bag");
}
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2100);
}

document.getElementById("filters").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  document.querySelectorAll(".filter").forEach(el => el.classList.toggle("active", el === button));
  renderProducts();
});
productGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if (button) addToCart(Number(button.dataset.add));
});
cartItems.addEventListener("click", event => {
  const qtyButton = event.target.closest("[data-qty]");
  const removeButton = event.target.closest("[data-remove]");
  if (qtyButton) changeQuantity(Number(qtyButton.dataset.qty), Number(qtyButton.dataset.delta));
  if (removeButton) removeItem(Number(removeButton.dataset.remove));
});

function openCheckoutPreview() {
  const items = getCartProducts();
  if (!items.length) return;
  const totals = calculateTotals();
  document.getElementById("checkoutLines").innerHTML = items.map(item =>
    `<div class="checkout-line"><span>${item.name} × ${item.qty}</span><strong>${money(item.price * item.qty)}</strong></div>`
  ).join("") + `<div class="checkout-line"><span>Delivery</span><strong>${totals.delivery ? money(totals.delivery) : "FREE"}</strong></div>`;
  document.getElementById("checkoutTotal").textContent = money(totals.total);
  document.getElementById("checkoutModal").showModal();
}
checkoutBtn.addEventListener("click", openCheckoutPreview);
document.getElementById("doneBtn").addEventListener("click", () => document.getElementById("checkoutModal").close());
document.getElementById("cartJump").addEventListener("click", () => document.getElementById("cart").scrollIntoView({ behavior: "smooth", block: "center" }));

renderProducts();
renderCart();
