/* ===========================
   Quantity Input
=========================== */

const quantityInput = document.querySelector(".product-info input");

quantityInput.addEventListener("change", function(){

    if(this.value < 1){

        this.value = 1;

    }

});

/* ===========================
   Add To Cart
=========================== */

const cartButton = document.querySelector(".cart-btn");

cartButton.addEventListener("click", function(){

    let quantity = quantityInput.value;

    alert(quantity + " Product Added To Cart 🛒");

    this.innerHTML = "Added ✓";

    this.style.background = "green";

});

/* ===========================
   Buy Now
=========================== */

const buyButton = document.querySelector(".buy-btn");

buyButton.addEventListener("click", function(){

    window.location.href = "checkout.html";

});

/* ===========================
   Product Image
=========================== */

const productImage = document.querySelector(".product-image img");

productImage.addEventListener("mouseover", function(){

    this.style.transform = "scale(1.05)";

    this.style.transition = "0.3s";

});

productImage.addEventListener("mouseout", function(){

    this.style.transform = "scale(1)";

});

/* ===========================
   Related Products
=========================== */

const relatedProducts = document.querySelectorAll(".related-card");

relatedProducts.forEach(function(card){

    card.addEventListener("click", function(){

        alert("Opening Product Details...");

        window.location.href = "product.html";

    });

});