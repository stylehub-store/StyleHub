// REVIEWS AND RATINGS SYSTEM

let reviews = JSON.parse(localStorage.getItem("reviews")) || [];

const reviewForm = document.getElementById("review-form");

function displayReviews() {
    const container = document.getElementById("review-list");

    container.innerHTML = "";

    if (reviews.length === 0) {
        container.innerHTML = "<p>No Reviews Yet. Be the First to Review!</p>";
        return;
    }

    reviews.forEach(review => {
        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <h3>${review.name}</h3>
            <p>${"⭐".repeat(review.rating)}</p>
            <p>${review.text}</p>
        `;

        container.appendChild(card);
    });
}

reviewForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("reviewer-name").value.trim();
    const rating = Number(document.getElementById("rating").value);
    const reviewText = document.getElementById("review-text").value.trim();

    if (!name || !rating || !reviewText) {
        alert("Please Fill All Details!");
        return;
    }

    reviews.push({
        name: name,
        rating: rating,
        text: reviewText
    });

    localStorage.setItem("reviews", JSON.stringify(reviews));

    alert("Thank You! Your Review Submitted Successfully ❤️");

    reviewForm.reset();

    displayReviews();
});

displayReviews();