/* ===========================
   Signup Form
=========================== */

const signupForm = document.querySelector("form");

signupForm.addEventListener("submit", function(event){

    event.preventDefault();

    const fullName = document.querySelector('input[type="text"]').value.trim();

    const email = document.querySelector('input[type="email"]').value.trim();

    const phone = document.querySelector('input[type="tel"]').value.trim();

    const password = document.querySelectorAll('input[type="password"]')[0].value;

    const confirmPassword = document.querySelectorAll('input[type="password"]')[1].value;

    if(fullName === "" || email === "" || phone === "" || password === "" || confirmPassword === ""){

        alert("Please fill all fields.");

        return;

    }

    if(fullName.length < 3){

        alert("Please enter a valid full name.");

        return;

    }

    if(!email.includes("@")){

        alert("Please enter a valid email address.");

        return;

    }

    if(phone.length != 10){

        alert("Please enter a valid phone number.");

        return;

    }

    if(password.length < 6){

        alert("Password must be at least 6 characters.");

        return;

    }

    if(password !== confirmPassword){

        alert("Passwords do not match.");

        return;

    }

    alert("Account Created Successfully 🎉");

    window.location.href = "login.html";

});