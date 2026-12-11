
const recruiter = {
    email: "recruiter@gmail.com",
    password: "admin123",
    name: "JobConnect Recruiter"
};

const recruiterLoginForm =
    document.getElementById("recruiterLoginForm");

if (recruiterLoginForm) {

    recruiterLoginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email =
            document.getElementById("recruiterEmail").value;

        const password =
            document.getElementById("recruiterPassword").value;

        const message =
            document.getElementById("loginMessage");

        if (
            email === recruiter.email &&
            password === recruiter.password
        ) {

            localStorage.setItem(
                "currentRecruiter",
                JSON.stringify(recruiter)
            );

            message.textContent = "Login successful!";

            message.style.color = "green";

            setTimeout(() => {
                window.location.href =
                    "recruiter-dashboard.html";
            }, 1000);

        } else {

            message.textContent =
                "Invalid email or password!";

            message.style.color = "red";

        }

    });

}
