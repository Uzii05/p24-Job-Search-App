async function searchJobs() {
    const query = document.getElementById("jobInput").value;

    if (!query) {
        alert("Enter job title");
        return;
    }

    try {
        const response = await fetch(
            `https://remotive.com/api/remote-jobs?search=${query}`
        );

        const data = await response.json();

        displayJobs(data.jobs);

    } catch (error) {
        console.log("Error:", error);
    }
}

function displayJobs(jobs) {
    const container = document.getElementById("jobs");
    container.innerHTML = "";

    if (!jobs.length) {
        container.innerHTML = "<p>No jobs found.</p>";
        return;
    }

    jobs.slice(0, 10).forEach(job => {
        const card = document.createElement("div");
        card.className = "job-card";

        card.innerHTML = `
            <h3>${job.title}</h3>
            <p><strong>Company:</strong> ${job.company_name}</p>
            <p><strong>Location:</strong> ${job.candidate_required_location}</p>
            <a href="${job.url}" target="_blank">View Job</a>
        `;

        container.appendChild(card);
    });
}
