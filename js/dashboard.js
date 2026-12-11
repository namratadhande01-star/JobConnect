
const user = getCurrentUser();

// Check login
if (!user) {

    alert("Please login to access your dashboard!");

    window.location.href = "login.html";

} else {

    // Display user name
    document.getElementById("dashboardName").textContent =
        user.name;

    // Get applications
    const applications =
        JSON.parse(
            localStorage.getItem("applications_" + user.id)
        ) || [];

    // Get saved jobs
    const savedJobs =
        JSON.parse(
            localStorage.getItem("savedJobs_" + user.id)
        ) || [];

    // Calculate statistics
    const pending = applications.filter(
        app => app.status === "Pending"
    );

    const skills = user.skills
        ? user.skills.split(",").filter(skill => skill.trim()).length
        : 0;

    // Display statistics
    document.getElementById("dashboardApplications").textContent =
        applications.length;

    document.getElementById("dashboardSaved").textContent =
        savedJobs.length;

    document.getElementById("dashboardSkills").textContent =
        skills;

    document.getElementById("dashboardPending").textContent =
        pending.length;
}
