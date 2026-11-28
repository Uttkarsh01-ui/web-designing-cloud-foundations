// Feedback System Client Script
let mockFeedbackDb = [
    { name: "Anonymous Student", subject: "Web Designing with Cloud Foundations", rating: "5", comments: "Hands on S3 bucket hosting lab was very practical and easy to follow.", date: "Today" },
    { name: "Rahul S.", subject: "Problem Solving & C Programming", rating: "4", comments: "More pointer debugging questions in tutorial class will be helpful.", date: "Yesterday" }
];

function renderFeedbacks() {
    const list = document.getElementById('feedbackList');
    list.innerHTML = '';
    mockFeedbackDb.forEach(item => {
        const div = document.createElement('div');
        div.className = 'feedback-card';
        div.innerHTML = `
            <div class="fb-meta">
                <strong>${item.subject}</strong>
                <span>Rating: ${'★'.repeat(parseInt(item.rating))} (${item.rating}/5)</span>
            </div>
            <p class="fb-text">"${item.comments}"</p>
            <small style="color:#94a3b8; font-size:0.75rem;">By ${item.name} • ${item.date}</small>
        `;
        list.appendChild(div);
    });
}

document.getElementById('feedbackForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('studentName').value.trim() || "Anonymous Student";
    const subject = document.getElementById('subjectSelect').value;
    const rating = document.querySelector('input[name="rating"]:checked').value;
    const comments = document.getElementById('comments').value.trim();

    const newFeedback = {
        name: name,
        subject: subject,
        rating: rating,
        comments: comments,
        date: "Just now"
    };

    // Client update
    mockFeedbackDb.unshift(newFeedback);
    renderFeedbacks();

    const resBox = document.getElementById('feedbackResponse');
    resBox.innerHTML = `<strong>Thank you!</strong> Your feedback on <em>${subject}</em> has been submitted to the department.`;
    resBox.style.display = 'block';

    document.getElementById('feedbackForm').reset();
});

renderFeedbacks();
