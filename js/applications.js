
// Get selected job ID
const selectedJobId = Number(
    localStorage.getItem("selectedJobId")
);

// Find selected job
const selectedJob = jobs.find(
    job => job.id === selectedJobId
);

// Get logged-in user
const currentUser = getCurrentUser();

// Display job details
const jobDetails = document.getElementById("jobDetails");

if (!selectedJob) {
    jobDetails.innerHTML = `
        <h2>Job Not Found</h2>
        <p>Please select a job from the job listing page.</p>
        <a href="jobs.html" class="btn primary-btn">Back to Jobs</a>
    `;

    document.getElementById("applicationSection").style.display = "none";

} else {

    jobDetails.innerHTML = `
        <h2>${selectedJob.title}</h2>

        <p><strong>Company:</strong> ${selectedJob.company}</p>
        <p><strong>Location:</strong> ${selectedJob.location}</p>
        <p><strong>Salary:</strong> ${selectedJob.salary}</p>
        <p><strong>Job Type:</strong> ${selectedJob.type}</p>
        <p><strong>Experience:</strong> ${selectedJob.experience}</p>

        <h3>Job Description</h3>
        <p>${selectedJob.description}</p>

        <h3>Required Skills</h3>
        <p>${selectedJob.skills.join(", ")}</p>
    `;
}

// Check login
if (!currentUser && selectedJob) {
    document.getElementById("applicationSection").innerHTML = `
        <h2>Please Login First</h2>
        <p>You must log in before applying for a job.</p>
        <a href="login.html" class="btn primary-btn">Login Now</a>
    `;
}

// Fill user details automatically
if (currentUser && selectedJob) {

    document.getElementById("applicantName").value =
        currentUser.name;

    document.getElementById("applicantEmail").value =
        currentUser.email;

    document.getElementById("applicantPhone").value =
        currentUser.phone;
}

// Submit application
const applicationForm =
    document.getElementById("applicationForm");

if (applicationForm) {

    applicationForm.addEventListener("submit", function(event) {

        event.preventDefault();

        if (!currentUser || !selectedJob) {
            alert("Please login first!");
            return;
        }

        const resumeFile =
            document.getElementById("resume").files[0];

        const message =
            document.getElementById("applicationMessage");

        if (!resumeFile) {
            message.textContent = "Please upload your resume.";
            message.style.color = "red";
            return;
        }

        if (resumeFile.type !== "application/pdf") {
            message.textContent = "Please upload a PDF file.";
            message.style.color = "red";
            return;
        }

        if (resumeFile.size > 2 * 1024 * 1024) {
            message.textContent = "Resume must be smaller than 2 MB.";
            message.style.color = "red";
            return;
        }

        const key = "applications_" + currentUser.id;

        const applications =
            JSON.parse(localStorage.getItem(key)) || [];

        // Prevent duplicate applications
        const alreadyApplied = applications.some(
            app => app.jobId === selectedJob.id
        );

        if (alreadyApplied) {
            message.textContent =
                "You have already applied for this job!";

            message.style.color = "red";
            return;
        }

        // Create application object
        const newApplication = {
            id: Date.now(),
            jobId: selectedJob.id,
            jobTitle: selectedJob.title,
            company: selectedJob.company,
            location: selectedJob.location,
            salary: selectedJob.salary,
            applicantName:
                document.getElementById("applicantName").value,
            email:
                document.getElementById("applicantEmail").value,
            phone:
                document.getElementById("applicantPhone").value,
            qualification:
                document.getElementById("qualification").value,
            resumeName: resumeFile.name,
            coverLetter:
                document.getElementById("coverLetter").value,
            status: "Pending",
            appliedDate: new Date().toLocaleDateString()
        };

        

        // Save application
        applications.push(newApplication);

        localStorage.setItem(
            key,
            JSON.stringify(applications)
        );

        message.textContent =
            "Application submitted successfully!";

        message.style.color = "green";

        applicationForm.reset();

        setTimeout(() => {
            window.location.href = "applications.html";
        }, 1500);

    });
}



// =================================
// MY APPLICATIONS DISPLAY
// =================================

const applicationsContainer =
    document.getElementById("applicationsContainer");

function displayApplications() {

    const user = getCurrentUser();

    if (!user) {
        if (applicationsContainer) {
            applicationsContainer.innerHTML =
                '<p class="no-jobs">Please login to view your applications.</p>';
        }
        return;
    }

    const key = "applications_" + user.id;

    const applications =
        JSON.parse(localStorage.getItem(key)) || [];

    // Update statistics
    const total = document.getElementById("totalApplications");
    const pending = document.getElementById("pendingApplications");
    const accepted = document.getElementById("acceptedApplications");

    if (total) total.textContent = applications.length;

    if (pending) {
        pending.textContent = applications.filter(
            app => app.status === "Pending"
        ).length;
    }

    if (accepted) {
        accepted.textContent = applications.filter(
            app => app.status === "Accepted"
        ).length;
    }

    if (!applicationsContainer) return;

    applicationsContainer.innerHTML = "";

    if (applications.length === 0) {
        applicationsContainer.innerHTML = `
            <div class="no-jobs">
                <h3>No Applications Yet</h3>
                <p>Explore jobs and submit your first application.</p>
                <a href="jobs.html" class="btn primary-btn">
                    Find Jobs
                </a>
            </div>
        `;
        return;
    }

    applications.forEach(app => {

        const card = document.createElement("div");

        card.className = "job-card";

        card.innerHTML = `
            <h3>${app.jobTitle}</h3>

            <p><strong>Company:</strong> ${app.company}</p>

            <p><strong>Location:</strong> ${app.location}</p>

            <p><strong>Salary:</strong> ${app.salary}</p>

            <p><strong>Applied Date:</strong> ${app.appliedDate}</p>

            <p>
                <strong>Status:</strong>
                <span class="status ${app.status.toLowerCase()}">
                    ${app.status}
                </span>
            </p>

            <p><strong>Resume:</strong> ${app.resumeName}</p>
        `;

        applicationsContainer.appendChild(card);

    });
}

// Run only on applications page
displayApplications();
