/* ===========================
   1. Sticky Header
=========================== */
window.addEventListener("scroll", function () {
    const header = document.querySelector("header");
    if (!header) return;

    if (window.scrollY > 50) {
        header.style.position = "fixed";
        header.style.top = "0";
        header.style.left = "0";
        header.style.width = "100%";
        header.style.zIndex = "1000";
        header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.2)";
    } else {
        header.style.position = "relative";
        header.style.boxShadow = "none";
    }
});

/* ===========================
   2. Newsletter
=========================== */
const newsletter = document.querySelector(".newsletter form");
if (newsletter) {
    newsletter.addEventListener("submit", function (event) {
        event.preventDefault();
        alert("Thank you for subscribing! 💖");
        this.reset();
    });
}

/* ===========================
   3. Dynamic Add to Cart & Buy Now
=========================== */
document.addEventListener("DOMContentLoaded", () => {
    // LocalStorage se cart nikaalne ka function
    function getCart() {
        return JSON.parse(localStorage.getItem("cart")) || [];
    }

    // Exact clicked product ko cart me add karna
    function addToCart(card) {
        const id = card.getAttribute("data-id");
        const name = card.getAttribute("data-name");
        const price = parseFloat(card.getAttribute("data-price"));
        const img = card.getAttribute("data-img");

        let cart = getCart();
        const existingItem = cart.find(item => item.id === id);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: id,
                name: name,
                price: price,
                image: img,
                quantity: 1
            });
        }

        localStorage.setItem("cart", JSON.stringify(cart));
    }

    // Add to Cart Button Logic
    const addButtons = document.querySelectorAll(".add-to-cart-btn");
    addButtons.forEach(btn => {
        btn.addEventListener("click", function (e) {
            e.preventDefault();
            const card = this.closest(".product-card");
            addToCart(card);
            alert(`${card.getAttribute("data-name")} added to cart! 🛒`);
        });
    });

    // Buy Now Button Logic
    const buyButtons = document.querySelectorAll(".buy-now-btn");
    buyButtons.forEach(btn => {
        btn.addEventListener("click", function (e) {
            e.preventDefault();
            const card = this.closest(".product-card");
            addToCart(card);
            window.location.href = "checkout.html";
        });
    });
});