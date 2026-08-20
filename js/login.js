/* ===========================
   Login Form
=========================== */

const loginForm = document.querySelector("form");

loginForm.addEventListener("submit", function(event){

    event.preventDefault();

    const email = document.querySelector('input[type="email"]').value.trim();

    const password = document.querySelector('input[type="password"]').value.trim();

    if(email === "" || password === ""){

        alert("Please fill all fields.");

        return;

    }

    if(!email.includes("@")){

        alert("Please enter a valid email address.");

        return;

    }

    if(password.length < 6){

        alert("Password must be at least 6 characters.");

        return;

    }

    alert("Login Successful 🎉");

    window.location.href = "index.html";

});

/* ===========================
   Remember Me
=========================== */

const remember = document.querySelector('input[type="checkbox"]');

remember.addEventListener("change", function(){

    if(this.checked){

        console.log("Remember Me Enabled");

    }

    else{

        console.log("Remember Me Disabled");

    }

});

/* ===========================
   Forgot Password
=========================== */

const forgotPassword = document.querySelector(".login-options a");

forgotPassword.addEventListener("click", function(event){

    event.preventDefault();

    alert("Forgot Password feature will be available soon.");

});