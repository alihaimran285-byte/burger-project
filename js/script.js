// Ingredient prices
const ingredientPrices = {
  lettuce: 0.5,
  bacon: 0.7,
  cheese: 0.4,
  meat: 1.3
};

// Track total price
let totalPrice = 3.00;
let burgerIngredients = [];

// Update price
function updatePrice() {
  const priceEl = document.getElementById("price");
  if (priceEl) priceEl.innerText = totalPrice.toFixed(2);
}

// Update buttons
function updateButtons() {
  const orderBtn = document.getElementById("orderBtn");
  const ingredients = ["lettuce", "bacon", "cheese", "meat"];

  ingredients.map(type => {
    const btn = document.getElementById("less-" + type);
    if (btn) btn.disabled = !burgerIngredients.includes(type);
  });

  if (orderBtn) {
    orderBtn.disabled = burgerIngredients.length === 0;
    orderBtn.className = burgerIngredients.length > 0 ? "OrderButton" : "order-btn";
  }
}

// Add ingredient
function addIngredient(type) {
  const burger = document.getElementById("burger");
  const noText = document.getElementById("no-ingredients");

  if (noText) burger.removeChild(noText);

  const ingredient = document.createElement("div");
  ingredient.className = "ingredient-" + type;

  const breadBottom = burger.lastElementChild;
  burger.insertBefore(ingredient, breadBottom);

  burgerIngredients.push(type);
  totalPrice += ingredientPrices[type];

  updatePrice();
  updateButtons();
}

// Remove ingredient
function removeIngredient(type) {
  const burger = document.getElementById("burger");
  const items = burger.getElementsByClassName("ingredient-" + type);

  if (items.length > 0) {
    burger.removeChild(items[items.length - 1]);
    const index = burgerIngredients.lastIndexOf(type);
    if (index !== -1) burgerIngredients.splice(index, 1);
    totalPrice -= ingredientPrices[type];
    updatePrice();
    updateButtons();
  }

  const totalDivs = burger.getElementsByTagName("div").length;
  const noText = document.getElementById("no-ingredients");

  if (totalDivs === 2 && !noText) {
    const p = document.createElement("p");
    p.id = "no-ingredients";
    p.innerHTML = "<b>No Ingredients Added</b>";
    burger.insertBefore(p, burger.lastElementChild);
  }
}

// Save burger using map
function saveBurger() {
  const ingredients = ["lettuce", "bacon", "cheese", "meat"];

  ingredients.map(type => {
    const count = burgerIngredients.filter(item => item === type).length;
    localStorage.setItem(type, count);
  });
}

// Load burger from localStorage
function loadBurger() {
  const container = document.getElementById("ingredientsList");
  if (!container) return;

  const ingredients = ["lettuce", "bacon", "cheese", "meat"];

  ingredients.map(type => {
    let count = parseInt(localStorage.getItem(type)) || 0;

    Array.from({ length: count }).map(() => {
      const div = document.createElement("div");
      div.className = "ingredient-" + type;
      container.appendChild(div);
      burgerIngredients.push(type);
    });
  });

  updatePrice();
  updateButtons();
}

// Go to login
function goToLogin() {
  const orderBtn = document.getElementById("orderBtn");
  if (orderBtn && !orderBtn.disabled) {
    saveBurger();
    window.location.href = "login.html";
  }
}

// Initial load
if (document.getElementById("ingredientsList")) loadBurger();

function checkLogin() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const msg = document.getElementById("msg");

  if (password.length < 1 || password.length > 8) {
    msg.innerText = "Password must be 1-8 characters";
  } else {
    msg.innerText = "";
    window.location.href = "checkout.html";
  }
}

function toggleText() {
  const btn = document.getElementById("toggleBtn");
  if (btn) btn.innerText = btn.innerText === "SIGNIN" ? "REGISTER" : "SIGNIN";
}

function continueOrder() {
  const form = document.getElementById("contactForm");
  const continueBtn = document.getElementById("continueBtn");

  if (form) form.style.display = "block";
  if (continueBtn) continueBtn.style.display = "none";
}

function submitOrder() {
  window.location.href = "burger.html";
}
