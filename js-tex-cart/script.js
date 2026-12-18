// Product list
const products = [
  {
    id: 1,
    name: "T-Shirt",
    category: "Men",
    price: 2200,
    image: "images/tshirt.jpg"
  },
  {
    id: 2,
    name: "Silk Saree",
    category: "Women",
    price: 8500,
    image: "images/saree.jpg"
  },
  {
    id: 3,
    name: "Shirt",
    category: "Men",
    price: 3400,
    image: "images/shirt.jpg"
  },
  {
    id: 4,
    name: "Short Kurti",
    category: "Women",
    price: 2600,
    image: "images/kurti.jpg"
  }
];

// Load saved cart or start with empty array
let cart = JSON.parse(localStorage.getItem("jstex_cart")) || [];

// Format price like Rs. 2,200
function formatPrice(amount) {
  return "Rs. " + amount.toLocaleString();
}

// Show products on the page
function showProducts(category) {
  const productList = document.getElementById("product-list");

  const filtered =
    category === "All"
      ? products
      : products.filter((item) => item.category === category);

  productList.innerHTML = "";

  filtered.forEach((product) => {
    const card = document.createElement("div");
    card.className = "bg-white rounded-lg shadow-sm overflow-hidden";

    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" class="w-full h-56 object-cover">
      <div class="p-4">
        <span class="text-xs text-blue-800 bg-blue-50 px-2 py-0.5 rounded">${product.category}</span>
        <h3 class="font-bold text-gray-900 mt-2">${product.name}</h3>
        <p class="text-sm text-gray-600 mt-1 mb-3">${formatPrice(product.price)}</p>
        <button type="button" onclick="addToCart(${product.id})"
          class="w-full bg-blue-800 text-white py-2 rounded text-sm hover:bg-blue-900 cursor-pointer">
          Add to Cart
        </button>
      </div>
    `;

    productList.appendChild(card);
  });
}

// Filter products by category
function filterCategory(category) {
  const buttons = document.querySelectorAll(".filter-btn");

  buttons.forEach((btn) => {
    if (btn.dataset.category === category) {
      btn.className =
        "filter-btn bg-blue-800 text-white px-4 py-1.5 rounded-md text-sm cursor-pointer";
    } else {
      btn.className =
        "filter-btn bg-white text-gray-700 border border-gray-300 px-4 py-1.5 rounded-md text-sm hover:bg-gray-50 cursor-pointer";
    }
  });

  showProducts(category);
}

// Add item to cart
function addToCart(id) {
  const product = products.find((item) => item.id === id);
  if (!product) return;

  const existing = cart.find((item) => item.id === id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      qty: 1
    });
  }

  saveCart();
  showCart();
  showMessage(product.name + " added to cart.");
}

// Increase or decrease item quantity
function updateQty(id, change) {
  const item = cart.find((cartItem) => cartItem.id === id);
  if (!item) return;

  item.qty += change;

  if (item.qty <= 0) {
    removeItem(id);
    return;
  }

  saveCart();
  showCart();
}

// Remove item from cart
function removeItem(id) {
  cart = cart.filter((item) => item.id !== id);
  saveCart();
  showCart();
}

// Clear all cart items
function clearCart() {
  cart = [];
  saveCart();
  showCart();
  showMessage("Cart cleared.");
}

// Calculate total items and total price
function calculateTotal() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  return { totalItems, totalPrice };
}

// Display cart items and update totals
function showCart() {
  const cartItems = document.getElementById("cart-items");
  const cartCount = document.getElementById("cart-count");
  const totalItemsEl = document.getElementById("total-items");
  const totalPriceEl = document.getElementById("total-price");
  const clearBtn = document.getElementById("clear-btn");
  const checkoutBtn = document.getElementById("checkout-btn");

  const { totalItems, totalPrice } = calculateTotal();

  cartCount.textContent = totalItems;
  totalItemsEl.textContent = totalItems;
  totalPriceEl.textContent = formatPrice(totalPrice);

  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p class="text-sm text-gray-500 text-center py-6">Your cart is empty. Add a dress above to get started.</p>';
    clearBtn.classList.add("hidden");
    checkoutBtn.disabled = true;
    return;
  }

  clearBtn.classList.remove("hidden");
  checkoutBtn.disabled = false;
  cartItems.innerHTML = "";

  cart.forEach((item) => {
    const subtotal = item.price * item.qty;

    const row = document.createElement("div");
    row.className =
      "flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gray-50 border border-gray-200 rounded-lg p-4";

    row.innerHTML = `
      <div class="flex items-center gap-4">
        <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded">
        <div>
          <h3 class="font-bold text-gray-900">${item.name}</h3>
          <p class="text-sm text-gray-600">${formatPrice(item.price)} each</p>
        </div>
      </div>

      <div class="flex items-center justify-between sm:justify-end gap-6">
        <div class="flex items-center gap-2">
          <button type="button" onclick="updateQty(${item.id}, -1)"
            class="w-8 h-8 bg-white border border-gray-300 rounded text-gray-800 hover:bg-gray-100 cursor-pointer">
            -
          </button>
          <span class="w-6 text-center font-medium text-sm">${item.qty}</span>
          <button type="button" onclick="updateQty(${item.id}, 1)"
            class="w-8 h-8 bg-white border border-gray-300 rounded text-gray-800 hover:bg-gray-100 cursor-pointer">
            +
          </button>
        </div>

        <p class="font-bold text-gray-900 w-24 text-right">${formatPrice(subtotal)}</p>

        <button type="button" onclick="removeItem(${item.id})"
          class="text-sm text-red-600 hover:text-red-700 cursor-pointer">
          Remove
        </button>
      </div>
    `;

    cartItems.appendChild(row);
  });
}

// Save cart in browser localStorage
function saveCart() {
  localStorage.setItem("jstex_cart", JSON.stringify(cart));
}

// Show short message below cart
let msgTimeout;
function showMessage(text) {
  const msg = document.getElementById("cart-msg");
  msg.textContent = text;
  msg.classList.remove("hidden");

  clearTimeout(msgTimeout);
  msgTimeout = setTimeout(() => {
    msg.classList.add("hidden");
  }, 2500);
}

// Checkout order
function checkout() {
  if (cart.length === 0) return;

  const { totalPrice } = calculateTotal();
  cart = [];
  saveCart();
  showCart();
  showMessage("Order placed successfully! Total: " + formatPrice(totalPrice));
}

// Run when page loads
showProducts("All");
showCart();
