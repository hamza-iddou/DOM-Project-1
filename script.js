let cartItems = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    price: 129.99,
    quantity: 1,
    liked: false,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aGVhZHBob25lc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
  },
  {
    id: 2,
    name: "Smart Watch Series 5",
    price: 299.99,
    quantity: 2,
    liked: true,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c21hcnQlMjB3YXRjaHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
  },
  {
    id: 3,
    name: "Gaming Keyboard Mechanical",
    price: 89.99,
    quantity: 1,
    liked: false,
    image:
      "https://images.unsplash.com/photo-1541140532154-b024d705b90a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Z2FtaW5nJTIwa2V5Ym9hcmR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
  },
  {
    id: 4,
    name: "Wireless Mouse Ergonomic",
    price: 49.99,
    quantity: 1,
    liked: false,
    image:
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bW91c2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
  },
];

const cartItemsContainer = document.getElementById("cart-items");
const totalAmountElement = document.getElementById("total-amount");

function initCart() {
  renderCartItems();
  updateTotal();
}

function renderCartItems() {
  if (cartItems.length === 0) {
    cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <h3>Your cart is empty</h3>
                <p>Add some items to get started!</p>
            </div>
        `;
    return;
  }

  cartItemsContainer.innerHTML = cartItems
    .map(
      (item) => `
        <div class="cart-item" data-id="${item.id}">
            <img src="${item.image}" alt="${item.name}" class="item-image">
            <div class="item-details">
                <div class="item-title">${item.name}</div>
                <div class="item-price">$${item.price.toFixed(2)}</div>
            </div>
            <div class="quantity-controls">
                <button class="quantity-btn minus-btn" onclick="decreaseQuantity(${
                  item.id
                })">-</button>
                <span class="quantity-display">${item.quantity}</span>
                <button class="quantity-btn plus-btn" onclick="increaseQuantity(${
                  item.id
                })">+</button>
            </div>
            <button class="like-btn ${
              item.liked ? "liked" : ""
            }" onclick="toggleLike(${item.id})">
                <i class="fas fa-heart"></i>
            </button>
            <button class="delete-btn" onclick="deleteItem(${item.id})">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `
    )
    .join("");
}

function increaseQuantity(itemId) {
  const item = cartItems.find((item) => item.id === itemId);
  if (item) {
    item.quantity++;
    renderCartItems();
    updateTotal();
  }
}

function decreaseQuantity(itemId) {
  const item = cartItems.find((item) => item.id === itemId);
  if (item && item.quantity > 1) {
    item.quantity--;
    renderCartItems();
    updateTotal();
  }
}

function toggleLike(itemId) {
  const item = cartItems.find((item) => item.id === itemId);
  if (item) {
    item.liked = !item.liked;
    renderCartItems();
  }
}

function deleteItem(itemId) {
  if (confirm("Are you sure you want to remove this item from your cart?")) {
    cartItems = cartItems.filter((item) => item.id !== itemId);
    renderCartItems();
    updateTotal();

    showNotification("Item removed from cart");
  }
}

function updateTotal() {
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  totalAmountElement.textContent = total.toFixed(2);
}

function showNotification(message) {
  const notification = document.createElement("div");
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #2ecc71;
        color: white;
        padding: 1rem 2rem;
        border-radius: 5px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
  notification.textContent = message;

  const style = document.createElement("style");
  style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
    `;
  document.head.appendChild(style);

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.remove();
    style.remove();
  }, 3000);
}

document.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    const focusedElement = document.activeElement;
    if (focusedElement.classList.contains("quantity-btn")) {
      const itemId = parseInt(focusedElement.closest(".cart-item").dataset.id);
      if (focusedElement.classList.contains("plus-btn")) {
        increaseQuantity(itemId);
      } else if (focusedElement.classList.contains("minus-btn")) {
        decreaseQuantity(itemId);
      }
    } else if (focusedElement.classList.contains("like-btn")) {
      const itemId = parseInt(focusedElement.closest(".cart-item").dataset.id);
      toggleLike(itemId);
    } else if (focusedElement.classList.contains("delete-btn")) {
      const itemId = parseInt(focusedElement.closest(".cart-item").dataset.id);
      deleteItem(itemId);
    }
  }
});

document.addEventListener("DOMContentLoaded", initCart);
