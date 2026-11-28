// Notice Board Logic
const notices = [
    {
        title: "B.Tech 1st Year Mid-Semester Examination Schedule Announced",
        category: "Examinations",
        date: "November 28, 2024",
        urgent: true,
        body: "The mid-semester practical and theoretical examinations for 1st-year students will commence from December 12. Students must bring their university ID cards.",
        linkText: "Download Exam Schedule (PDF)"
    },
    {
        title: "Campus Drive by AWS Cloud Partner Company for 3rd & 4th Year Students",
        category: "Placement",
        date: "November 26, 2024",
        urgent: false,
        body: "Pre-placement talk and aptitude assessment for Associate Cloud Engineer positions will be conducted this Friday in Central Auditorium.",
        linkText: "View Eligibility Criteria"
    },
    {
        title: "Registration for AWS Academy Cloud Foundations Laboratory",
        category: "Academic",
        date: "November 20, 2024",
        urgent: true,
        body: "All CSE first-year students must complete their cloud sandbox enrollment on the departmental portal before the upcoming deadline.",
        linkText: "Notice Circular #ACAD-402"
    },
    {
        title: "College Closed for Constitution Day Observance",
        category: "Holidays",
        date: "November 18, 2024",
        urgent: false,
        body: "The college academic blocks and central library will remain closed tomorrow. Online submission portals will remain active.",
        linkText: "Holiday Circular"
    }
];

let activeCat = 'All';

function renderNotices() {
    const container = document.getElementById('noticeContainer');
    container.innerHTML = '';

    const filtered = notices.filter(n => {
        return (activeCat === 'All') || (n.category === activeCat);
    });

    filtered.forEach(n => {
        const card = document.createElement('div');
        card.className = 'notice-card' + (n.urgent ? ' urgent' : '');
        card.innerHTML = `
            <div class="notice-top">
                <h3 class="notice-title">${n.title}</h3>
                <div class="notice-tags">
                    ${n.urgent ? '<span class="urgent-badge">URGENT</span>' : ''}
                    <span class="cat-badge">${n.category}</span>
                </div>
            </div>
            <div class="notice-date">Published on: ${n.date}</div>
            <p class="notice-body">${n.body}</p>
            <a href="#" class="doc-link" onclick="alert('Opening official circular for: ${n.title}'); return false;">${n.linkText} &rarr;</a>
        `;
        container.appendChild(card);
    });
}

window.filterNotices = function(cat) {
    activeCat = cat;
    document.querySelectorAll('.cat-btn').forEach(btn => {
        if (btn.textContent === cat) btn.classList.add('active');
        else btn.classList.remove('active');
    });
    renderNotices();
};

renderNotices();
