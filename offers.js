const API_URL = "http://localhost:5000";

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let products = [];
let total = 0;

// LOAD CART TOTAL
async function loadOfferTotal() {
    try {
        const response = await fetch(`${API_URL}/api/products`);
        products = await response.json();

        total = 0;

        cart.forEach(id => {
            const product = products.find(item => item.id === Number(id));

            if (product) {
                total += product.price;
            }
        });

        document.getElementById("discount-total").innerText =
            "Total: ₹" + total;

    } catch (error) {
        console.log("Error loading products:", error);
    }
}


// APPLY COUPON
function applyCoupon() {
    const code = document.getElementById("coupon-code").value
        .trim().toUpperCase();

    const message = document.getElementById("coupon-message");

    let discount = 0;

    if (total === 0) {
        message.innerText = "Your Cart is Empty!";
        return;
    }

    if (code === "STYLE10") {
        discount = total * 0.10;
    }
    else if (code === "STYLE20") {
        discount = total * 0.20;
    }
    else if (code === "WELCOME50") {
        discount = 50;
    }
    else {
        message.innerText = "Invalid Coupon Code!";
        localStorage.removeItem("appliedCoupon");
        return;
    }

    if (discount > total) {
        discount = total;
    }

    const finalTotal = total - discount;

    localStorage.setItem("appliedCoupon", JSON.stringify({
        code: code,
        discount: discount
    }));

    message.innerText =
        "Coupon Applied Successfully! You Saved ₹" + discount;

    document.getElementById("discount-total").innerText =
        "Final Total: ₹" + finalTotal;
}

loadOfferTotal();