function validateForm() {

    // CLEAR ALL
    document.getElementById("nameError").innerHTML = "";
    document.getElementById("birthError").innerHTML = "";
    document.getElementById("sexError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("userError").innerHTML = "";
    document.getElementById("passError").innerHTML = "";
    document.getElementById("confirmError").innerHTML = "";
    document.getElementById("catError").innerHTML = "";
    document.getElementById("interestError").innerHTML = "";
    document.getElementById("visitError").innerHTML = "";
    document.getElementById("successMessage").innerHTML = "";

    let isValid = true;

    // ===== PERSONAL INFO =====

    let name = document.getElementById("fullname").value.trim();
    if (name.length < 2) {
        document.getElementById("nameError").innerHTML = "Name must be at least 2 characters.";
        isValid = false;
    }

    let birth = document.getElementById("birthdate").value;
    let birthDate = new Date(birth);
    let today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();

    if (birth === "") {
        document.getElementById("birthError").innerHTML = "Enter your birthdate.";
        isValid = false;
    } else if (age < 13) {
        document.getElementById("birthError").innerHTML = "You must be at least 13 years old.";
        isValid = false;
    }

    let sex = document.getElementsByName("sex");
    let selected = false;

    for (let i = 0; i < sex.length; i++) {
        if (sex[i].checked) {
            selected = true;
        }
    }

    if (!selected) {
        document.getElementById("sexError").innerHTML = "Select your sex.";
        isValid = false;
    }

    let email = document.getElementById("email").value;
    if (email === "" || !email.includes("@") || !email.includes(".")) {
        document.getElementById("emailError").innerHTML = "Enter a valid email.";
        isValid = false;
    }

    // ===== ACCOUNT =====

    let username = document.getElementById("username").value;
    let pattern = /^[a-zA-Z0-9]+$/;

    if (username.length < 8 || username.length > 20) {
        document.getElementById("userError").innerHTML = "Username must be 8-20 characters.";
        isValid = false;
    } else if (!pattern.test(username)) {
        document.getElementById("userError").innerHTML = "Only letters and numbers allowed.";
        isValid = false;
    }

    let password = document.getElementById("password").value;

    if (password.length < 10) {
        document.getElementById("passError").innerHTML = "Password must be at least 10 characters.";
        isValid = false;
    }
    if (!/[A-Z]/.test(password)) {
        document.getElementById("passError").innerHTML += "<br>Need uppercase.";
        isValid = false;
    }
    if (!/[a-z]/.test(password)) {
        document.getElementById("passError").innerHTML += "<br>Need lowercase.";
        isValid = false;
    }
    if (!/[0-9]/.test(password)) {
        document.getElementById("passError").innerHTML += "<br>Need number.";
        isValid = false;
    }

    let confirm = document.getElementById("confirm").value;
    if (confirm !== password) {
        document.getElementById("confirmError").innerHTML = "Passwords do not match.";
        isValid = false;
    }

    // ===== TOPIC QUESTIONS =====

    let category = document.getElementById("category").value;
    if (category === "") {
        document.getElementById("catError").innerHTML = "Choose an option.";
        isValid = false;
    }

    let interest = document.getElementsByName("interest");
    let checked = false;

    for (let i = 0; i < interest.length; i++) {
        if (interest[i].checked) {
            checked = true;
        }
    }

    if (!checked) {
        document.getElementById("interestError").innerHTML = "Select at least one.";
        isValid = false;
    }

    let visit = document.getElementsByName("visit");
    let visitSelected = false;

    for (let i = 0; i < visit.length; i++) {
        if (visit[i].checked) {
            visitSelected = true;
        }
    }

    if (!visitSelected) {
        document.getElementById("visitError").innerHTML = "Select an option.";
        isValid = false;
    }

    // SUCCESS
    if (isValid) {
        document.getElementById("successMessage").innerHTML = "Signup successful!";
    }

    return isValid;
}