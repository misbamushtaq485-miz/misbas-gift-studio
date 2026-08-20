document.addEventListener("DOMContentLoaded", () => {
    renderCheckoutSummary();
});

function renderCheckoutSummary() {
    const itemsContainer = document.getElementById("order-items-list");
    const totalElement = document.getElementById("checkout-total-price");
    
    // LocalStorage se items fetch karein
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
        itemsContainer.innerHTML = "<p style='color: #888; margin: 15px 0;'>No items selected</p>";
        totalElement.textContent = "₹0";
        return;
    }

    let total = 0;
    itemsContainer.innerHTML = ""; // Clear purana static content

    cart.forEach(item => {
        const itemTotal = item.price * (item.quantity || 1);
        total += itemTotal;

        const row = document.createElement("p");
        row.style.display = "flex";
        row.style.justifyContent = "space-between";
        row.style.margin = "10px 0";
        row.innerHTML = `${item.name} (x${item.quantity || 1}) <span>₹${itemTotal}</span>`;
        
        itemsContainer.appendChild(row);
    });

    totalElement.textContent = `₹${total}`;
}

function sendOrderToWhatsApp() {
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const address = document.getElementById("address").value.trim();
    const city = document.getElementById("city").value.trim();
    const pincode = document.getElementById("pincode").value.trim();

    // Customization inputs (Optional)
    const customBudget = document.getElementById("customBudget") ? document.getElementById("customBudget").value.trim() : "";
    const colorTheme = document.getElementById("colorTheme") ? document.getElementById("colorTheme").value.trim() : "";
    const customNotes = document.getElementById("customNotes") ? document.getElementById("customNotes").value.trim() : "";

    if (!name || !phone || !address) {
        alert("Please fill your Name, Phone Number, and Address!");
        return;
    }

    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let itemsText = "";
    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * (item.quantity || 1);
        total += itemTotal;
        itemsText += `• ${item.name} (x${item.quantity || 1}) - ₹${itemTotal}%0A`;
    });

    // WhatsApp Message Build
    let message = `*New Order - Misba's Gift Studio*%0A%0A`;
    message += `*👤 Customer Details:*%0A`;
    message += `Name: ${name}%0A`;
    message += `Phone: ${phone}%0A`;
    message += `Address: ${address}, ${city} - ${pincode}%0A%0A`;

    // Customization Details
    message += `*🎨 Customization Details:*%0A`;
    message += `• Custom Budget: ${customBudget ? '₹' + customBudget : 'Standard Base Price'}%0A`;
    message += `• Theme / Colors: ${colorTheme || 'Default / Studio Choice'}%0A`;
    message += `• Custom Notes: ${customNotes || 'None'}%0A%0A`;

    message += `*🛍️ Ordered Items:*%0A${itemsText}%0A`;
    message += `*💰 Total Amount:* ₹${total}`;

    // WhatsApp Number
    const businessNumber = "919797176639";
    const whatsappUrl = `https://wa.me/${businessNumber}?text=${message}`;

    window.open(whatsappUrl, "_blank");
}