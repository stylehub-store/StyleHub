let cart = JSON.parse(localStorage.getItem("cart")) || [];
let subtotal = 0;
let discount = 0;
let finalTotal = 0;

async function loadCheckout() {
    try {
        const response = await fetch("http://localhost:5000/api/products");
        const products = await response.json();

        subtotal = 0;

        cart.forEach(id => {
            const product = products.find(p => p.id === Number(id));
            if (product) {
                subtotal += product.price;
            }
        });

        const coupon = JSON.parse(localStorage.getItem("appliedCoupon"));
        discount = 0;

        if (coupon && subtotal > 0) {
            if (coupon.code === "STYLE10") {
                discount = subtotal * 0.10;
            } else if (coupon.code === "STYLE20") {
                discount = subtotal * 0.20;
            } else if (coupon.code === "WELCOME50") {
                discount = 50;
            }
        }

        discount = Math.min(discount, subtotal);
        finalTotal = subtotal - discount;

        document.getElementById("checkout-total").innerText =
            "Subtotal: ₹" + subtotal +
            " | Discount: ₹" + discount +
            " | Final Total: ₹" + finalTotal;

    } catch (error) {
        console.log("Error:", error);
    }
}


// PLACE ORDER
document.getElementById("checkout-form").addEventListener("submit", function(event) {
    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const name = document.getElementById("customer-name").value;
    const mobile = document.getElementById("mobile").value;
    const address = document.getElementById("address").value;

    const orderId = "SH" + Date.now();

    const order = {
        orderId: orderId,
        name: name,
        mobile: mobile,
        address: address,
        subtotal: subtotal,
        discount: discount,
        finalTotal: finalTotal,
        status: "Order Confirmed"
    };

    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    orders.push(order);

    localStorage.setItem("orders", JSON.stringify(orders));

    document.getElementById("order-message").innerHTML = `
        <h2>Order Placed Successfully! 🎉</h2>
        <p>Thank you ${name} for shopping with StyleHub.</p>
        <h3>Your Order ID: ${orderId}</h3>
        <p>हा Order ID Delivery Tracking साठी जपून ठेवा.</p>
        <p>Subtotal: ₹${subtotal}</p>
        <p>Discount: ₹${discount}</p>
        <h3>Final Amount: ₹${finalTotal}</h3>
        <p>Payment: Cash on Delivery</p>
    `;

    cart = [];
    localStorage.setItem("cart", JSON.stringify(cart));
    localStorage.removeItem("appliedCoupon");

    document.getElementById("checkout-form").reset();
    loadCheckout();
});

loadCheckout();