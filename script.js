const form = document.getElementById("loginForm");
const message = document.getElementById("message");

const correctUsername = "admin";
const correctPassword = "1234";

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    // Validation 1: Empty fields
    if (username === "" || password === "") {
        message.textContent = "Please fill in all fields.";
        message.className = "text-red-600 text-center mb-4 font-medium";
        return;
    }

    // Validation 2: Correct credentials
    if (username === correctUsername && password === correctPassword) {
        message.textContent = "Login successful!";
        message.className = "text-green-600 text-center mb-4 font-medium";

        setTimeout(() => {
            window.location.href = "https://vt.tiktok.com/ZSXQRL8xX/";
        }, 1000);
    }
    // Validation 3: Incorrect credentials
    else {
        message.textContent = "Incorrect username or password.";
        message.className = "text-red-600 text-center mb-4 font-medium";
    }
});