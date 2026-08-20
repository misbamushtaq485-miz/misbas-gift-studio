document.addEventListener("DOMContentLoaded", function () {
    renderCartFromStorage();
});

/* ===========================
   1. Render Cart From LocalStorage
=========================== */
function renderCartFromStorage() {
    const cartContainer = document.querySelector(".cart-items") || document.querySelector(".cart-container");
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (!cartContainer) return;

    if (cart.length === 0) {
        cartContainer.innerHTML = "<p style='padding: 20px; font-size: 1.1rem; color: #777;'>Your cart is empty! 🛍️</p>";
        updateTotal();
        return;
    }

    cartContainer.innerHTML = "";

    cart.forEach(function (item, index) {
        const itemDiv = document.createElement("div");
        itemDiv.className = "cart-item";
        itemDiv.setAttribute("data-index", index);

        itemDiv.innerHTML = `
            <img src="${item.image || 'images/logo.png'}" alt="${item.name}">
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p>₹${item.price}</p>
            </div>
            <input type="number" value="${item.quantity || 1}" min="1">
            <button type="button" class="remove-btn">Remove ❌</button>
        `;

        cartContainer.appendChild(itemDiv);
    });

    attachCartEvents();
    updateTotal();
}

/* ===========================
   2. Attach Events (Qty & Remove)
=========================== */
function attachCartEvents() {
    // Quantity Change
    const quantityInputs = document.querySelectorAll(".cart-item input");
    quantityInputs.forEach(function (input) {
        input.addEventListener("change", function () {
            if (this.value < 1) {
                this.value = 1;
            }
            const itemElement = this.closest(".cart-item");
            const index = Number(itemElement.getAttribute("data-index"));

            // Update LocalStorage
            let cart = JSON.parse(localStorage.getItem("cart")) || [];
            if (cart[index]) {
                cart[index].quantity = Number(this.value);
                localStorage.setItem("cart", JSON.stringify(cart));
            }

            updateTotal();
        });
    });

    // Remove Product
    const removeButtons = document.querySelectorAll(".cart-item .remove-btn");
    removeButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const itemElement = this.closest(".cart-item");
            const index = Number(itemElement.getAttribute("data-index"));

            // LocalStorage se delete karein
            let cart = JSON.parse(localStorage.getItem("cart")) || [];
            cart.splice(index, 1);
            localStorage.setItem("cart", JSON.stringify(cart));

            // Re-render UI taaki index aur storage match karein
            renderCartFromStorage();
            alert("Product Removed From Cart");
        });
    });
}

/* ===========================
   3. Update Total Price
=========================== */
function updateTotal() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    let total = 0;

    cart.forEach(function (item) {
        total += Number(item.price) * Number(item.quantity || 1);
    });

    const totalHeading = document.querySelector(".cart-summary h3 span");
    const subtotalPara = document.querySelector(".cart-summary p span");

    if (totalHeading) totalHeading.textContent = "₹" + total;
    if (subtotalPara) subtotalPara.textContent = "₹" + total;
}

/* ===========================
   4. Checkout Button
=========================== */
const checkoutButton = document.querySelector(".checkout-btn");
if (checkoutButton) {
    checkoutButton.addEventListener("click", function (event) {
        const cart = JSON.parse(localStorage.getItem("cart")) || [];
        if (cart.length === 0) {
            event.preventDefault();
            alert("Your cart is empty.");
        }
    });
}