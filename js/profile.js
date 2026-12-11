
// Get logged-in user
let user = getCurrentUser();

// Check login
if (!user) {
    alert("Please login to view your profile!");
    window.location.href = "login.html";
}

// Display profile information
if (user) {

    document.getElementById("profileName").textContent =
        user.name;

    document.getElementById("profileFullName").value =
        user.name || "";

    document.getElementById("profileEmail").value =
        user.email || "";

    document.getElementById("profilePhone").value =
        user.phone || "";

    document.getElementById("profileQualification").value =
        user.qualification || "";

    document.getElementById("profileSkills").value =
        user.skills || "";

    document.getElementById("profileLocation").value =
        user.location || "";

    document.getElementById("profileAbout").value =
        user.about || "";
}

// Update profile
const profileForm = document.getElementById("profileForm");

if (profileForm && user) {

    profileForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const users =
            JSON.parse(localStorage.getItem("users")) || [];

        const updatedUser = {
            ...user,

            name: document.getElementById("profileFullName").value.trim(),

            phone: document.getElementById("profilePhone").value.trim(),

            qualification:
                document.getElementById("profileQualification").value.trim(),

            skills:
                document.getElementById("profileSkills").value.trim(),

            location:
                document.getElementById("profileLocation").value.trim(),

            about:
                document.getElementById("profileAbout").value.trim()
        };

        // Update registered user
        const index = users.findIndex(
            item => item.id === user.id
        );

        if (index !== -1) {

            users[index] = updatedUser;

            localStorage.setItem(
                "users",
                JSON.stringify(users)
            );

            localStorage.setItem(
                "currentUser",
                JSON.stringify(updatedUser)
            );

            user = updatedUser;

            document.getElementById("profileName").textContent =
                updatedUser.name;

            document.getElementById("profileMessage").textContent =
                "Profile updated successfully!";

            document.getElementById("profileMessage").style.color =
                "green";
        }
    });
}
