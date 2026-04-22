// auth.js
// Handles Login and Signup logic

document.addEventListener('DOMContentLoaded', () => {
    // If already logged in, redirect to dashboard
    if (localStorage.getItem("loggedIn") === "true") {
        window.location.href = "dashboard.html";
    }
});

function showMessage(msg, isSuccess = false) {
    const msgElement = document.getElementById("msg");
    if(!msgElement) return;
    msgElement.textContent = msg;
    msgElement.style.color = isSuccess ? "var(--status-success)" : "#ef4444";
}

function signup(event) {
    if(event) event.preventDefault();
    
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!name || !email || !password) {
        showMessage("Please fill all fields.");
        return;
    }

    const user = { name, email, password };
    localStorage.setItem("user", JSON.stringify(user));

    showMessage("Account created successfully! Redirecting to login...", true);
    
    // Redirect to login after a brief delay
    setTimeout(() => {
        window.location.href = "index.html";
    }, 1500);
}

function login(event) {
    if(event) event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!email || !password) {
        showMessage("Please enter both email and password.");
        return;
    }

    const user = JSON.parse(localStorage.getItem("user"));

    if (user && user.email === email && user.password === password) {
        localStorage.setItem("loggedIn", "true");
        window.location.href = "dashboard.html";
    } else {
        showMessage("Invalid credentials or account does not exist.");
    }
}
