
let cart = [];

const cartDisplay = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

const addToCartButtons = document.querySelectorAll(
    ".product-card button"
);

// Add Products
addToCartButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const product = button.closest(".product-card");

        const name = product.querySelector("h3").textContent;
        const priceText = product.querySelector("p").textContent;
        const price = Number(priceText.replace(/[^\d]/g, ""));

        const existingProduct = cart.find(
            item => item.name === name
        );

        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        updateCart();

        alert("Product added successfully!");
    });

});

// Update Cart
function updateCart() {

    let total = 0;
    let count = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.textContent = "Your cart is currently empty.";
    }

    cart.forEach(function(item, index) {

        const subtotal = item.price * item.quantity;

        total += subtotal;
        count += item.quantity;

        const row = document.createElement("div");
        row.className = "cart-item-row";

        const details = document.createElement("p");

        details.textContent =
            item.name + " | Rs. " +
            item.price.toLocaleString("en-PK") +
            " | Quantity: " + item.quantity +
            " | Subtotal: Rs. " +
            subtotal.toLocaleString("en-PK");

        const decreaseBtn = document.createElement("button");
        decreaseBtn.textContent = "−";
        decreaseBtn.onclick = function() {
            changeQuantity(index, -1);
        };

        const increaseBtn = document.createElement("button");
        increaseBtn.textContent = "+";
        increaseBtn.onclick = function() {
            changeQuantity(index, 1);
        };

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";
        removeBtn.onclick = function() {
            removeProduct(index);
        };

        row.appendChild(details);
        row.appendChild(decreaseBtn);
        row.appendChild(increaseBtn);
        row.appendChild(removeBtn);

        cartItems.appendChild(row);

    });

    cartDisplay.textContent = count;
    cartTotal.textContent = total.toLocaleString("en-PK");
}

// Increase or Decrease Quantity
function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}

// Remove Product
function removeProduct(index) {

    cart.splice(index, 1);

    updateCart();
}

// Checkout
document.getElementById("checkout-btn")
    .addEventListener("click", function() {

        if (cart.length === 0) {
            alert("Your cart is empty!");
        } else {
            alert(
                "Your total is Rs. " +
                cartTotal.textContent +
                ". Checkout feature coming soon!"
            );
        }

    });

    // Demo Login System
const loginForm = document.getElementById("login-form");

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Login demo successful!");
    loginForm.reset();
});

// Demo Sign Up System
const signupForm = document.getElementById("signup-form");

signupForm.addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Account created successfully! (Demo Only)");
    signupForm.reset();
});
// Product Search
const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");

function searchProducts() {
    const searchValue = searchInput.value.toLowerCase().trim();
    const products = document.querySelectorAll(".product-card");

    products.forEach(function(product) {
        const productName = product.querySelector("h3").textContent.toLowerCase();

        if (productName.includes(searchValue)) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }
    });
}

searchBtn.addEventListener("click", searchProducts);

searchInput.addEventListener("input", searchProducts);
// Category Filter
const categoryCards = document.querySelectorAll(".category-card");
const allProducts = document.querySelectorAll(".product-card");

categoryCards.forEach(function(category) {
    category.addEventListener("click", function() {
        const selectedCategory = category.dataset.category;

        allProducts.forEach(function(product) {
            if (product.dataset.category === selectedCategory) {
                product.style.display = "block";
            } else {
                product.style.display = "none";
            }
        });
    });
});
// Show All Products
const allProductsBtn = document.getElementById("all-products-btn");

allProductsBtn.addEventListener("click", function() {
    allProducts.forEach(function(product) {
        product.style.display = "block";
    });
});
