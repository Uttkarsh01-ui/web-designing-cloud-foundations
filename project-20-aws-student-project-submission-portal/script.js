// Project Submission Portal JS
let submissions = [
    {
        roll: "24CSE01",
        name: "Uttkarsh Verma",
        title: "Personal Portfolio & S3 Hosting",
        github: "https://github.com/Uttkarsh01-ui",
        status: "Graded",
        marks: "10 / 10"
    },
    {
        roll: "24CSE02",
        name: "Rohan Das",
        title: "Student Registration Form",
        github: "https://github.com/Uttkarsh01-ui",
        status: "Under Review",
        marks: "Pending"
    }
];

function renderSubmissions() {
    const tbody = document.getElementById('submissionsTableBody');
    tbody.innerHTML = '';
    submissions.forEach(sub => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong>${sub.roll}</strong></td>
            <td>${sub.name}</td>
            <td>${sub.title}</td>
            <td><a href="${sub.github}" target="_blank" style="color:#0284c7;">View Repo &rarr;</a></td>
            <td><span class="badge-status ${sub.status === 'Graded' ? 'status-graded' : 'status-submitted'}">${sub.status}</span></td>
            <td><strong>${sub.marks}</strong></td>
        `;
        tbody.appendChild(tr);
    });
}

document.getElementById('submissionForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const roll = document.getElementById('subRoll').value.trim();
    const name = document.getElementById('subName').value.trim();
    const title = document.getElementById('subTitle').value.trim();
    const github = document.getElementById('subGithub').value.trim();
    const file = document.getElementById('subFile').files[0];

    if (!file) return;

    submissions.push({
        roll,
        name,
        title,
        github,
        status: "Submitted",
        marks: "Under Review"
    });

    renderSubmissions();

    const alertBox = document.getElementById('uploadAlert');
    alertBox.style.display = 'block';
    alertBox.innerHTML = `
        <strong>Upload Successful!</strong><br>
        File <code>${file.name}</code> (${(file.size / 1024).toFixed(1)} KB) uploaded to S3 bucket practice store.<br>
        Submission metadata registered in RDS for faculty evaluation.
    `;

    document.getElementById('submissionForm').reset();
});

renderSubmissions();
