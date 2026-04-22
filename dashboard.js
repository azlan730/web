// dashboard.js
// Handles dashboard interactivity and data display

document.addEventListener('DOMContentLoaded', () => {
    // Protect route
    const loggedIn = localStorage.getItem("loggedIn");
    if (!loggedIn || loggedIn !== "true") {
        window.location.href = "index.html";
        return;
    }

    // Set Active Sidebar Link
    const currentPath = window.location.pathname.split('/').pop() || 'dashboard.html';
    const navLinks = document.querySelectorAll('.sidebar-nav a');
    
    navLinks.forEach(link => {
        const li = link.parentElement;
        li.classList.remove('active'); // Remove active from all
        
        // Check if the link href matches the current path
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPath) {
            li.classList.add('active');
        }
    });

    // Populate user info
    const userStr = localStorage.getItem("user");
    if (userStr) {
        const user = JSON.parse(userStr);
        document.getElementById("userName").textContent = user.name || "User";
        
        // Setup Avatar
        const avatar = document.getElementById("userAvatar");
        if(user.name) {
            avatar.textContent = user.name.charAt(0).toUpperCase();
        }
    }

    // Initialize mock data (optional: can add chart.js or other visual logic here)
});

function logout() {
    localStorage.removeItem("loggedIn");
    window.location.href = "index.html";
}
