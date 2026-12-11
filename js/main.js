
// Check whether a user is logged in
function getCurrentUser() {
    return JSON.parse(localStorage.getItem("currentUser"));
}

// Update navbar based on login status
const navButtons = document.getElementById("navButtons");

function updateNavbar() {
    const user = getCurrentUser();

    if (user && navButtons) {
        navButtons.innerHTML = `
            <span>Hi, ${user.name}</span>
            <button class="btn primary-btn" onclick="logout()">
                Logout
            </button>
        `;
    }
}

// Logout function
function logout() {
    localStorage.removeItem("currentUser");

    alert("You have logged out successfully!");

    window.location.href = "index.html";
}

// Run when page loads
updateNavbar();
