function getCart() {
  const cartData = localStorage.getItem("cart");
  if (!cartData) {
    return [];
  }
  return JSON.parse(cartData);
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartCount() {
  const cart = getCart();
  let totalItems = 0;
  cart.forEach(function (item) {
    totalItems += item.quantity;
  });
  const cartCountEl = document.getElementById("cartCount");
  if (cartCountEl) {
    cartCountEl.textContent = totalItems;
  }
}

document.addEventListener("DOMContentLoaded", updateCartCount);
