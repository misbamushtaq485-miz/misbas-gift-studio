/* ===========================
   Quantity Change
=========================== */

const quantityInputs = document.querySelectorAll(".cart-item input");

quantityInputs.forEach(function(input){

    input.addEventListener("change", function(){

        if(this.value < 1){

            this.value = 1;

        }

        updateTotal();

    });

});

/* ===========================
   Remove Product
=========================== */

const removeButtons = document.querySelectorAll(".cart-item button");

removeButtons.forEach(function(button){

    button.addEventListener("click", function(){

        this.parentElement.remove();

        updateTotal();

        alert("Product Removed From Cart");

    });

});

/* ===========================
   Update Total Price
=========================== */

function updateTotal(){

    let cartItems = document.querySelectorAll(".cart-item");

    let total = 0;

    cartItems.forEach(function(item){

        let price = item.querySelector("p").textContent;

        price = Number(price.replace("₹",""));

        let quantity = Number(item.querySelector("input").value);

        total += price * quantity;

    });

    document.querySelector(".cart-summary h3 span").textContent = "₹" + total;

    document.querySelector(".cart-summary p span").textContent = total === 0 ? "₹0" : "₹" + total;

}

/* ===========================
   Checkout Button
=========================== */

const checkoutButton = document.querySelector(".checkout-btn");

checkoutButton.addEventListener("click", function(event){

    let cartItems = document.querySelectorAll(".cart-item");

    if(cartItems.length === 0){

        event.preventDefault();

        alert("Your cart is empty.");

    }

});

/* ===========================
   Load Total
=========================== */

updateTotal();