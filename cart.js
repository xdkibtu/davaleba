const cartContent = document.getElementById("cartContent");
const cartSummary = document.getElementById("cartSummary");
const cartTotal = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");
const checkoutMessage = document.getElementById("checkoutMessage");

function renderCart() {
  const cart = getCart();
  cartContent.innerHTML = "";
  checkoutMessage.style.display = "none";

  if (cart.length === 0) {
    cartContent.innerHTML = "<p class='status-message'>კალათა ცარიელია</p>";
    cartSummary.style.display = "none";
    return;
  }

  const table = document.createElement("table");
  table.className = "cart-table";

  const headerRow = document.createElement("tr");
  headerRow.innerHTML = "<th>პროდუქტი</th><th>ფასი</th><th>რაოდენობა</th><th>ჯამი</th><th></th>";
  table.appendChild(headerRow);

  let totalPrice = 0;

  cart.forEach(function (item) {
    const row = document.createElement("tr");
    const itemTotal = item.price * item.quantity;
    totalPrice += itemTotal;

    const nameCell = document.createElement("td");
    nameCell.textContent = item.name;

    const priceCell = document.createElement("td");
    priceCell.textContent = "$" + item.price;

    const quantityCell = document.createElement("td");
    const quantityBox = document.createElement("div");
    quantityBox.className = "quantity-box";

    const minusBtn = document.createElement("button");
    minusBtn.className = "quantity-btn";
    minusBtn.textContent = "-";
    minusBtn.addEventListener("click", function () {
      changeQuantity(item.id, -1);
    });

    const quantityValue = document.createElement("span");
    quantityValue.className = "quantity-value";
    quantityValue.textContent = item.quantity;

    const plusBtn = document.createElement("button");
    plusBtn.className = "quantity-btn";
    plusBtn.textContent = "+";
    plusBtn.addEventListener("click", function () {
      changeQuantity(item.id, 1);
    });

    quantityBox.appendChild(minusBtn);
    quantityBox.appendChild(quantityValue);
    quantityBox.appendChild(plusBtn);
    quantityCell.appendChild(quantityBox);

    const totalCell = document.createElement("td");
    totalCell.textContent = "$" + itemTotal;

    const removeCell = document.createElement("td");
    const removeBtn = document.createElement("button");
    removeBtn.className = "cart-row-remove";
    removeBtn.textContent = "წაშლა";
    removeBtn.addEventListener("click", function () {
      removeFromCart(item.id);
    });
    removeCell.appendChild(removeBtn);

    row.appendChild(nameCell);
    row.appendChild(priceCell);
    row.appendChild(quantityCell);
    row.appendChild(totalCell);
    row.appendChild(removeCell);

    table.appendChild(row);
  });

  cartContent.appendChild(table);
  cartSummary.style.display = "flex";
  cartTotal.textContent = "ჯამი: $" + totalPrice;
}

function changeQuantity(productId, amount) {
  let cart = getCart();
  const item = cart.find(function (cartItem) {
    return cartItem.id === productId;
  });

  if (!item) {
    return;
  }

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(function (cartItem) {
      return cartItem.id !== productId;
    });
  }

  saveCart(cart);
  updateCartCount();
  renderCart();
}

function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter(function (item) {
    return item.id !== productId;
  });
  saveCart(cart);
  updateCartCount();
  renderCart();
}

checkoutBtn.addEventListener("click", function () {
  saveCart([]);
  updateCartCount();
  renderCart();
  checkoutMessage.style.display = "block";
});

renderCart();
