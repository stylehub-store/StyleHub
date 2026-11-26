const API_URL = "http://localhost:5000";

let cart = JSON.parse(localStorage.getItem("cart")) || [];

async function loadProducts() {
    try {
        const response = await fetch(`${API_URL}/api/products`);
        const products = await response.json();

        const container = document.getElementById("product-container");

        container.innerHTML = "";

        const images = {
            "Women": "dress.jpg",
            "Men": "shirt.jpg",
            "Shoes": "shoes.jpg",
            "Bags": "bag.jpg"
        };

        products.forEach(product => {
            const card = document.createElement("div");
            card.className = "product-card";

            card.innerHTML = `
                <img
                    src="./images/${images[product.category]}"
                    alt="${product.name}"
                    class="product-image"
                    onerror="this.alt='Image not found'; this.style.display='none';"
                >

                <h3>${product.name}</h3>
                <p>Price: ₹${product.price}</p>
                <p>${product.category}</p>

                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>

                <button onclick="addToWishlist(${product.id})">
                    ❤️ Add to Wishlist
                </button>
            `;

            container.appendChild(card);
        });

    } catch (error) {
        console.log("Error loading products:", error);
    }
}


// ADD TO CART
function addToCart(id) {
    cart.push(id);

    localStorage.setItem("cart", JSON.stringify(cart));

    document.getElementById("cart-count").innerText = cart.length;

    alert("Product added to cart!");
}


// ADD TO WISHLIST
function addToWishlist(id) {
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    if (wishlist.includes(id)) {
        alert("Product already in Wishlist!");
        return;
    }

    wishlist.push(id);

    localStorage.setItem("wishlist", JSON.stringify(wishlist));

    alert("Product Added to Wishlist! ❤️");
}


// OPEN CART
function showCart() {
    window.location.href = "cart.html";
}

function openCart() {
    window.location.href = "cart.html";
}


// CART COUNT
document.getElementById("cart-count").innerText = cart.length;

loadProducts();