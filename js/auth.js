
// Get existing registered users
function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}

// Registration
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim().toLowerCase();
        const phone = document.getElementById("phone").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        const message = document.getElementById("registerMessage");

        if (password !== confirmPassword) {
            message.textContent = "Passwords do not match!";
            message.style.color = "red";
            return;
        }

        const users = getUsers();

        const existingUser = users.find(user => user.email === email);

        if (existingUser) {
            message.textContent = "Email already registered!";
            message.style.color = "red";
            return;
        }

        const newUser = {
            id: Date.now(),
            name,
            email,
            phone,
            password,
            skills: "",
            qualification: "",
            location: ""
        };

        users.push(newUser);

        localStorage.setItem("users", JSON.stringify(users));

        message.textContent = "Registration successful!";
        message.style.color = "green";

        registerForm.reset();

        setTimeout(() => {
            window.location.href = "login.html";
        }, 1000);
    });
}

// Login
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("email")
            .value.trim().toLowerCase();

        const password = document.getElementById("password").value;

        const message = document.getElementById("loginMessage");

        const users = getUsers();

        const user = users.find(
            item => item.email === email && item.password === password
        );

        if (user) {
            localStorage.setItem("currentUser", JSON.stringify(user));

            message.textContent = "Login successful!";
            message.style.color = "green";

            setTimeout(() => {
                window.location.href = "index.html";
            }, 800);
        } else {
            message.textContent = "Invalid email or password!";
            message.style.color = "red";
        }
    });
}
