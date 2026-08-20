/* ===========================
   Search Products
=========================== */

const searchInput = document.querySelector(".search-section input");

searchInput.addEventListener("keyup", function () {

    let searchValue = searchInput.value.toLowerCase();

    let products = document.querySelectorAll(".product-card");

    products.forEach(function(product){

        let productName = product.querySelector("h3").textContent.toLowerCase();

        if(productName.includes(searchValue)){

            product.style.display = "block";

        }

        else{

            product.style.display = "none";

        }

    });

});

/* ===========================
   Category Filter
=========================== */

const categorySelect = document.querySelectorAll(".search-section select")[0];

categorySelect.addEventListener("change", function(){

    alert("Category: " + this.value);

});

/* ===========================
   Sort Products
=========================== */

const sortSelect = document.querySelectorAll(".search-section select")[1];

sortSelect.addEventListener("change", function(){

    alert("Sort: " + this.value);

});

/* ===========================
   Add To Cart
=========================== */

const cartButtons = document.querySelectorAll(".product-card button");

cartButtons.forEach(function(button){

    button.addEventListener("click", function(){

        this.innerHTML = "Added ✓";

        this.style.background = "green";

        alert("Product Added To Cart 🛒");

    });

});

/* ===========================
   Product Click
=========================== */

const productCards = document.querySelectorAll(".product-card");

productCards.forEach(function(card){

    card.addEventListener("click", function(event){

        if(event.target.tagName != "BUTTON"){

            window.location.href = "product.html";

        }

    });

});