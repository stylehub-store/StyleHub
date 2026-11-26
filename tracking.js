// ORDER TRACKING SYSTEM

function trackOrder() {
    const orderId = document.getElementById("order-id").value.trim();

    const result = document.getElementById("tracking-result");

    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    const order = orders.find(item => item.orderId === orderId);

    if (!orderId) {
        result.innerHTML = "<p>Please Enter Order ID!</p>";
        return;
    }

    if (!order) {
        result.innerHTML = "<p>Order Not Found! Please Check Your Order ID.</p>";
        return;
    }

    result.innerHTML = `
        <h2>Order Found! 🎉</h2>
        <p><strong>Order ID:</strong> ${order.orderId}</p>
        <p><strong>Customer:</strong> ${order.name}</p>
        <p><strong>Order Status:</strong> ${order.status}</p>
        <p><strong>Final Amount:</strong> ₹${order.finalTotal}</p>
    `;
}