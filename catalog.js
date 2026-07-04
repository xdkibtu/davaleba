const dataUrl = "https://raw.githubusercontent.com/lomsadze123/audiophile-ecommerce-website/master/public/data.json";
const imageBaseUrl = "https://raw.githubusercontent.com/lomsadze123/audiophile-ecommerce-website/master/src";

let allProducts = [];
let currentCategory = "all";

const productGrid = document.getElementById("productGrid");
const statusMessage = document.getElementById("statusMessage");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const categoryFilters = document.getElementById("categoryFilters");

async function loadProducts() {
  statusMessage.textContent = "პროდუქტები იტვირთება...";
  try {
    const response = await fetch(dataUrl);
    const data = await response.json();
    allProducts = data;
    statusMessage.textContent = "";
    const savedSearch = localStorage.getItem("lastSearchTerm");
    if (savedSearch) {
      searchInput.value = savedSearch;
    }
    renderProducts();
  } catch (error) {
    statusMessage.textContent = "მონაცემების ჩატვირთვა ვერ მოხერხდა";
  }
}

function renderProducts() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  let filtered = allProducts.filter(function (product) {
    const matchesCategory = currentCategory === "all" || product.category === currentCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm);
    return matchesCategory && matchesSearch;
  });

  productGrid.innerHTML = "";

  if (filtered.length === 0) {
    statusMessage.textContent = "პროდუქტი ვერ მოიძებნა";
    return;
  }

  statusMessage.textContent = "";

  filtered.forEach(function (product) {
    const card = document.createElement("div");
    card.className = "product-card";

    const productImage = document.createElement("img");
    productImage.className = "product-image";
    const imagePath = product.categoryImage.desktop.replace("./", "/");
    productImage.src = imageBaseUrl + imagePath;
    productImage.alt = product.name;
    productImage.onerror = function () {
      const fallback = document.createElement("div");
      fallback.className = "product-image-placeholder";
      fallback.textContent = product.category;
      productImage.replaceWith(fallback);
    };

    const category = document.createElement("span");
    category.className = "category-tag";
    category.textContent = product.category;

    const title = document.createElement("h3");
    title.textContent = product.name;

    const description = document.createElement("p");
    description.className = "description";
    description.textContent = "ხარისხიანი აუდიო მოწყობილობა ყოველდღიური გამოყენებისთვის.";

    const price = document.createElement("p");
    price.className = "price";
    price.textContent = "$" + product.price;

    let selectedQuantity = 1;

    const quantityBox = document.createElement("div");
    quantityBox.className = "quantity-box";

    const minusBtn = document.createElement("button");
    minusBtn.className = "quantity-btn";
    minusBtn.textContent = "-";

    const quantityValue = document.createElement("span");
    quantityValue.className = "quantity-value";
    quantityValue.textContent = selectedQuantity;

    const plusBtn = document.createElement("button");
    plusBtn.className = "quantity-btn";
    plusBtn.textContent = "+";

    minusBtn.addEventListener("click", function () {
      if (selectedQuantity > 1) {
        selectedQuantity -= 1;
        quantityValue.textContent = selectedQuantity;
      }
    });

    plusBtn.addEventListener("click", function () {
      selectedQuantity += 1;
      quantityValue.textContent = selectedQuantity;
    });

    quantityBox.appendChild(minusBtn);
    quantityBox.appendChild(quantityValue);
    quantityBox.appendChild(plusBtn);

    const addBtn = document.createElement("button");
    addBtn.className = "btn";
    addBtn.textContent = "დამატება კალათაში";
    addBtn.addEventListener("click", function () {
      addToCart(product, selectedQuantity);
      selectedQuantity = 1;
      quantityValue.textContent = selectedQuantity;
    });

    card.appendChild(productImage);
    card.appendChild(category);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(price);
    card.appendChild(quantityBox);
    card.appendChild(addBtn);

    productGrid.appendChild(card);
  });
}

function addToCart(product, quantity) {
  const cart = getCart();
  const existingItem = cart.find(function (item) {
    return item.id === product.id;
  });

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: quantity
    });
  }

  saveCart(cart);
  updateCartCount();
}

searchBtn.addEventListener("click", function () {
  localStorage.setItem("lastSearchTerm", searchInput.value.trim());
  renderProducts();
});

searchInput.addEventListener("keyup", function (event) {
  if (event.key === "Enter") {
    localStorage.setItem("lastSearchTerm", searchInput.value.trim());
    renderProducts();
  }
});

categoryFilters.addEventListener("click", function (event) {
  if (event.target.tagName !== "BUTTON") {
    return;
  }
  const buttons = categoryFilters.querySelectorAll("button");
  buttons.forEach(function (btn) {
    btn.classList.remove("active");
  });
  event.target.classList.add("active");
  currentCategory = event.target.getAttribute("data-category");
  renderProducts();
});

loadProducts();
