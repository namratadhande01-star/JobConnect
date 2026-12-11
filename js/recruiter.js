
// ========================================
// CHECK RECRUITER LOGIN
// ========================================

const currentRecruiter = JSON.parse(
    localStorage.getItem("currentRecruiter")
);

if (!currentRecruiter) {

    window.location.href = "recruiter-login.html";

}


// ========================================
// LOGOUT
// ========================================

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", function() {

        localStorage.removeItem("currentRecruiter");

        window.location.href = "recruiter-login.html";

    });

}


// ========================================
// GET ALL USER APPLICATIONS
// ========================================

function getAllApplications() {

    let allApplications = [];

    for (let i = 0; i < localStorage.length; i++) {

        const key = localStorage.key(i);

        if (key && key.startsWith("applications_")) {

            const applications = JSON.parse(
                localStorage.getItem(key)
            ) || [];

            applications.forEach(app => {

                allApplications.push({
                    ...app,
                    storageKey: key
                });

            });

        }

    }

    return allApplications;

}


// ========================================
// DISPLAY APPLICATIONS
// ========================================

function displayRecruiterApplications() {

    const applications = getAllApplications();

    const container = document.getElementById(
        "recruiterApplications"
    );

    if (!container) return;

    container.innerHTML = "";

    // Statistics
    document.getElementById("recruiterTotal").textContent =
        applications.length;

    document.getElementById("recruiterPending").textContent =
        applications.filter(app => app.status === "Pending").length;

    document.getElementById("recruiterAccepted").textContent =
        applications.filter(app => app.status === "Accepted").length;

    document.getElementById("recruiterRejected").textContent =
        applications.filter(app => app.status === "Rejected").length;


    if (applications.length === 0) {

        container.innerHTML = `
            <tr>
                <td colspan="7">
                    No applications available.
                </td>
            </tr>
        `;

        return;

    }


    // Create table rows
    applications.forEach(app => {

        const row = document.createElement("tr");

        const statuses = [
            "Pending",
            "Viewed",
            "Shortlisted",
            "Accepted",
            "Rejected"
        ];

        const selectOptions = statuses.map(status => `
            <option value="${status}"
                ${app.status === status ? "selected" : ""}>
                ${status}
            </option>
        `).join("");

        row.innerHTML = `
            <td>${app.applicantName}</td>

            <td>${app.jobTitle}</td>

            <td>${app.email}</td>

            <td>${app.qualification}</td>

            <td>${app.resumeName}</td>

            <td>
                <span class="status ${(app.status || "Pending").toLowerCase()}">
                    ${app.status || "Pending"}
                </span>
            </td>

            <td>
                <select class="status-select">
                    ${selectOptions}
                </select>

                <button class="btn primary-btn update-btn">
                    Update
                </button>
            </td>
        `;


        // UPDATE STATUS
        const updateBtn = row.querySelector(".update-btn");

        const statusSelect = row.querySelector(".status-select");

        updateBtn.addEventListener("click", function() {

            updateApplicationStatus(
                app.storageKey,
                app.id,
                statusSelect.value
            );

        });

        container.appendChild(row);

    });

}


// ========================================
// UPDATE APPLICATION STATUS
// ========================================

function updateApplicationStatus(storageKey, applicationId, newStatus) {

    const applications = JSON.parse(
        localStorage.getItem(storageKey)
    ) || [];

    const application = applications.find(
        app => app.id === applicationId
    );

    if (!application) {

        alert("Application not found!");

        return;

    }

    application.status = newStatus;

    localStorage.setItem(
        storageKey,
        JSON.stringify(applications)
    );

    alert("Application status updated successfully!");

    displayRecruiterApplications();

}


// ========================================
// RUN DASHBOARD
// ========================================

displayRecruiterApplications();
