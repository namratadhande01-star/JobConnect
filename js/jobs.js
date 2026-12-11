
const jobContainer = document.getElementById("jobContainer");

function displayJobs(jobList) {

    jobContainer.innerHTML = "";

    if (jobList.length === 0) {
        jobContainer.innerHTML =
            '<p class="no-jobs">No jobs found. Try another search.</p>';
        return;
    }

    jobList.forEach(job => {

        const card = document.createElement("div");
        card.className = "job-card";

        card.innerHTML = `
            <h3>${job.title}</h3>
            <p><strong>Company:</strong> ${job.company}</p>
            <p><strong>Location:</strong> ${job.location}</p>
            <p><strong>Salary:</strong> ${job.salary}</p>
            <p><strong>Job Type:</strong> ${job.type}</p>
            <p><strong>Experience:</strong> ${job.experience}</p>

            <div class="job-actions">
                <button class="btn primary-btn"
                    onclick="viewJob(${job.id})">
                    View Details
                </button>

                <button class="btn secondary-btn"
                    onclick="saveJob(${job.id})">
                    ♡ Save Job
                </button>
            </div>
        `;

        jobContainer.appendChild(card);
    });
}

// Search and filter
function searchJobs() {

    const keyword = document.getElementById("searchInput")
        .value.toLowerCase().trim();

    const location = document.getElementById("locationFilter").value;

    const category = document.getElementById("categoryFilter").value;

    const filteredJobs = jobs.filter(job => {

        const matchesKeyword =
            job.title.toLowerCase().includes(keyword) ||
            job.company.toLowerCase().includes(keyword);

        const matchesLocation =
            location === "" || job.location === location;

        const matchesCategory =
            category === "" || job.category === category;

        return matchesKeyword && matchesLocation && matchesCategory;
    });

    displayJobs(filteredJobs);
}

document.getElementById("searchBtn")
    .addEventListener("click", searchJobs);

document.getElementById("searchInput")
    .addEventListener("input", searchJobs);

document.getElementById("locationFilter")
    .addEventListener("change", searchJobs);

document.getElementById("categoryFilter")
    .addEventListener("change", searchJobs);

// View job details
function viewJob(id) {

    localStorage.setItem("selectedJobId", id);

    window.location.href = "job-details.html";
}

// Save job
function saveJob(id) {

    const user = getCurrentUser();

    if (!user) {
        alert("Please login to save jobs!");
        window.location.href = "login.html";
        return;
    }

    const key = "savedJobs_" + user.id;

    let savedJobs = JSON.parse(localStorage.getItem(key)) || [];

    if (savedJobs.includes(id)) {
        alert("This job is already saved!");
        return;
    }

    savedJobs.push(id);

    localStorage.setItem(key, JSON.stringify(savedJobs));

    alert("Job saved successfully!");
}

// Display all jobs initially
displayJobs(jobs);



// =================================
// SAVED JOBS DISPLAY
// =================================

const savedJobsContainer =
    document.getElementById("savedJobsContainer");

function displaySavedJobs() {

    const user = getCurrentUser();

    if (!savedJobsContainer) return;

    if (!user) {
        savedJobsContainer.innerHTML = `
            <p class="no-jobs">
                Please login to view saved jobs.
                <a href="login.html">Login here</a>
            </p>
        `;
        return;
    }

    const key = "savedJobs_" + user.id;

    const savedIds =
        JSON.parse(localStorage.getItem(key)) || [];

    const savedJobList = jobs.filter(job =>
        savedIds.includes(job.id)
    );

    savedJobsContainer.innerHTML = "";

    if (savedJobList.length === 0) {

        savedJobsContainer.innerHTML = `
            <div class="no-jobs">
                <h3>No Saved Jobs</h3>
                <p>You have not saved any jobs yet.</p>
                <a href="jobs.html" class="btn primary-btn">
                    Explore Jobs
                </a>
            </div>
        `;

        return;
    }

    savedJobList.forEach(job => {

        const card = document.createElement("div");

        card.className = "job-card";

        card.innerHTML = `
            <h3>${job.title}</h3>

            <p><strong>Company:</strong> ${job.company}</p>

            <p><strong>Location:</strong> ${job.location}</p>

            <p><strong>Salary:</strong> ${job.salary}</p>

            <div class="job-actions">

                <button class="btn primary-btn"
                    onclick="viewJob(${job.id})">
                    View Details
                </button>

                <button class="btn secondary-btn"
                    onclick="removeSavedJob(${job.id})">
                    Remove
                </button>

            </div>
        `;

        savedJobsContainer.appendChild(card);

    });
}

// Remove saved job
function removeSavedJob(id) {

    const user = getCurrentUser();

    if (!user) return;

    const key = "savedJobs_" + user.id;

    let savedIds =
        JSON.parse(localStorage.getItem(key)) || [];

    savedIds = savedIds.filter(jobId => jobId !== id);

    localStorage.setItem(key, JSON.stringify(savedIds));

    displaySavedJobs();

    alert("Job removed from saved list!");
}

// Display saved jobs when page loads
displaySavedJobs();
