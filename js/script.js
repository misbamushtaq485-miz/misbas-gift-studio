/* ===========================
   Sticky Header
=========================== */

window.addEventListener("scroll", function () {

    const header = document.querySelector("header");

    if (window.scrollY > 50) {

        header.style.position = "fixed";
        header.style.top = "0";
        header.style.left = "0";
        header.style.width = "100%";
        header.style.zIndex = "1000";
        header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.2)";

    }

    else{

        header.style.position = "relative";
        header.style.boxShadow = "none";

    }

});

/* ===========================
   Hero Button
=========================== */

const shopButton = document.querySelector(".hero-buttons a");

if(shopButton){

    shopButton.addEventListener("click", function(){

        alert("Welcome to Misba's Gift Studio 🌸");

    });

}

/* ===========================
   Newsletter
=========================== */

const newsletter = document.querySelector(".newsletter form");

if(newsletter){

newsletter.addEventListener("submit", function(event){

    event.preventDefault();

    alert("Thank you for subscribing! 💖");

});

}

/* ===========================
   Featured Products Button
=========================== */

const featuredButtons = document.querySelectorAll(".product-card button");

featuredButtons.forEach(function(button){

button.addEventListener("click", function(){

    alert("Product Selected 🛍️");

});

});