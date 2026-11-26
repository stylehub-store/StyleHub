const API_URL = "http://localhost:5000";

let products = [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

async function loadCart() {
    try {
        const response = await fetch(`${API_URL}/api/products`);
        products = await response.json();

        displayCart();
    } catch (error) {
        console.log("Error loading cart:", error);
    }
}

function displayCart() {
    const container = document.getElementById("cart-items");
    const totalElement = document.getElementById("total-amount");

    container.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        container.innerHTML = "<p>Your cart is empty!</p>";
        totalElement.innerText = "Total: ₹0";
        return;
    }

    const quantities = {};

    cart.forEach(id => {
        quantities[id] = (quantities[id] || 0) + 1;
    });

    Object.keys(quantities).forEach(id => {
        const product = products.find(item => item.id === Number(id));

        if (!product) return;

        const quantity = quantities[id];
        const subtotal = product.price * quantity;

        total += subtotal;

        const item = document.createElement("div");
        item.className = "product-card";

        item.innerHTML = `
            <h3>${product.name}</h3>
            <p>Price: ₹${product.price}</p>

            <button onclick="decreaseQuantity(${id})">−</button>

            <strong>${quantity}</strong>

            <button onclick="increaseQuantity(${id})">+</button>

            <p>Subtotal: ₹${subtotal}</p>

            <button onclick="removeFromCart(${id})">
                Remove
            </button>
        `;

        container.appendChild(item);
    });

    totalElement.innerText = "Total: ₹" + total;
}

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

function increaseQuantity(id) {
    cart.push(Number(id));
    saveCart();
}

function decreaseQuantity(id) {
    const index = cart.indexOf(Number(id));

    if (index !== -1) {
        cart.splice(index, 1);
    }

    saveCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item !== Number(id));
    saveCart();
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    window.location.href = "checkout.html";
}

loadCart();