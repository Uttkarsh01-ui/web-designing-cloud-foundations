// College Event Management JS
const eventList = [
    {
        id: "EVT1",
        title: "HackCampus 2024 - 24-Hour Hackathon",
        date: "December 15, 2024",
        venue: "Central Auditorium & Computer Labs",
        description: "Build innovative web and cloud prototypes solving campus sustainability and educational problems. Prizes worth Rs. 50,000."
    },
    {
        id: "EVT2",
        title: "AWS Cloud Foundations Bootcamp",
        date: "December 20, 2024",
        venue: "Seminar Hall 3",
        description: "Hands-on workshop covering Amazon S3 static web hosting, EC2 instances, and RDS databases for beginners."
    },
    {
        id: "EVT3",
        title: "Inter-College Robotics League",
        date: "January 10, 2025",
        venue: "College Sports Complex",
        description: "Annual obstacle robotics race and line follower autonomous bots showdown."
    }
];

function renderEvents() {
    const container = document.getElementById('eventCards');
    const select = document.getElementById('eventSelect');

    eventList.forEach(evt => {
        // Card
        const card = document.createElement('div');
        card.className = 'event-card';
        card.innerHTML = `
            <h3>${evt.title}</h3>
            <div class="event-meta">Date: <strong>${evt.date}</strong> | Venue: <strong>${evt.venue}</strong></div>
            <p>${evt.description}</p>
        `;
        container.appendChild(card);

        // Select option
        const opt = document.createElement('option');
        opt.value = evt.title;
        opt.textContent = evt.title;
        select.appendChild(opt);
    });
}

document.getElementById('eventRegForm').addEventListener('submit', function(e) {
    e.preventDefault();

    let valid = true;
    const evtVal = document.getElementById('eventSelect').value;
    const nameVal = document.getElementById('studentName').value.trim();
    const rollVal = document.getElementById('rollNo').value.trim();
    const emailVal = document.getElementById('studentEmail').value.trim();

    // Reset errors
    document.getElementById('errEvent').textContent = '';
    document.getElementById('errName').textContent = '';
    document.getElementById('errRoll').textContent = '';
    document.getElementById('errEmail').textContent = '';

    if (!evtVal) {
        document.getElementById('errEvent').textContent = 'Please choose an event.';
        valid = false;
    }
    if (!nameVal) {
        document.getElementById('errName').textContent = 'Name is required.';
        valid = false;
    }
    if (!rollVal) {
        document.getElementById('errRoll').textContent = 'Roll number is required.';
        valid = false;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailVal || !emailPattern.test(emailVal)) {
        document.getElementById('errEmail').textContent = 'Enter a valid email address.';
        valid = false;
    }

    if (valid) {
        const ticketId = 'TKT-' + Math.floor(10000 + Math.random() * 90000);
        const banner = document.getElementById('confirmationBanner');
        banner.style.display = 'block';
        document.getElementById('ticketDetails').innerHTML = `
            <strong>Ticket ID:</strong> ${ticketId}<br>
            <strong>Event:</strong> ${evtVal}<br>
            <strong>Participant:</strong> ${nameVal} (${rollVal})<br>
            A confirmation pass has been noted for ${emailVal}.
        `;
        document.getElementById('eventRegForm').reset();
    }
});

renderEvents();
