/* ===========================
   Checkout Form + WhatsApp Order
=========================== */

const checkoutForm = document.querySelector("form");
const placeOrderButton = document.querySelector(".order-summary button");

placeOrderButton.addEventListener("click", function(event) {

    event.preventDefault();

    const fullName = document.querySelector('input[placeholder="Full Name"]').value.trim();
    const email = document.querySelector('input[type="email"]').value.trim();
    const phone = document.querySelector('input[type="tel"]').value.trim();
    const city = document.querySelector('input[placeholder="City"]').value.trim();
    const state = document.querySelector('input[placeholder="State"]').value.trim();
    const pinCode = document.querySelector('input[placeholder="Pin Code"]').value.trim();
    const address = document.querySelector("textarea").value.trim();

    /* Check empty fields */

    if (
        fullName === "" ||
        email === "" ||
        phone === "" ||
        city === "" ||
        state === "" ||
        pinCode === "" ||
        address === ""
    ) {
        alert("Please fill all billing details.");
        return;
    }

    /* Check email */

    if (!email.includes("@")) {
        alert("Please enter a valid email.");
        return;
    }

    /* Check phone */

    if (phone.length !== 10 || isNaN(phone)) {
        alert("Please enter a valid 10-digit phone number.");
        return;
    }

    /* Check PIN */

    if (pinCode.length !== 6 || isNaN(pinCode)) {
        alert("Please enter a valid 6-digit PIN Code.");
        return;
    }

    /* ===========================
       WhatsApp Order Message
    =========================== */

    const message = `
🌸 *NEW ORDER - MISBA'S GIFT STUDIO* 🌸

👤 *Customer Details*

Name: ${fullName}
Email: ${email}
Phone: ${phone}

📍 *Delivery Address*

${address}
${city}, ${state} - ${pinCode}

🛍️ *Order Details*

Customized Frame - ₹799
Customized Mug - ₹399

💰 *Total: ₹1198*

Please confirm my order. 💕
`;

    /* ===========================
       YOUR WHATSAPP NUMBER
    =========================== */

    const whatsappNumber = "919797176639";

    const whatsappURL =
        "https://wa.me/" +
        whatsappNumber +
        "?text=" +
        encodeURIComponent(message);

    /* Open WhatsApp */

    window.open(whatsappURL, "_blank");

});


/* ===========================
   Input Focus Effect
=========================== */

const inputs = document.querySelectorAll("input, textarea");

inputs.forEach(function(input) {

    input.addEventListener("focus", function() {

        this.style.borderColor = "#c2185b";

    });

    input.addEventListener("blur", function() {

        this.style.borderColor = "#e91e63";

    });

});