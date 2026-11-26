// WISHLIST SYSTEM

const API_URL = "http://localhost:5000";

let products = [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

async function loadWishlist() {
    try {
        const response = await fetch(`${API_URL}/api/products`);
        products = await response.json();

        displayWishlist();
    } catch (error) {
        console.log("Error loading wishlist:", error);
    }
}

function displayWishlist() {
    const container = document.getElementById("wishlist-items");

    container.innerHTML = "";

    if (wishlist.length === 0) {
        container.innerHTML = "<h3>Your Wishlist is Empty! ❤️</h3>";
        return;
    }

    wishlist.forEach(id => {
        const product = products.find(item => item.id === Number(id));

        if (!product) return;

        const item = document.createElement("div");
        item.className = "product-card";

        item.innerHTML = `
            <h3>${product.name}</h3>
            <p>Price: ₹${product.price}</p>
            <p>${product.category}</p>

            <button onclick="removeFromWishlist(${product.id})">
                Remove ❤️
            </button>
        `;

        container.appendChild(item);
    });
}

function removeFromWishlist(id) {
    wishlist = wishlist.filter(item => item !== id);

    localStorage.setItem("wishlist", JSON.stringify(wishlist));

    displayWishlist();
}

loadWishlist();