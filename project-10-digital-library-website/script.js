// Digital Library JS
const resources = [
    {
        title: "HTML5 & CSS3 First-Year Lab Manual",
        subject: "Web Development",
        type: "Lab Manual",
        author: "Dept. of CSE",
        desc: "Step by step experiments covering basic tags, forms, tables, flexbox, and simple JavaScript validation."
    },
    {
        title: "AWS Cloud Foundations - Student Module Guide",
        subject: "Cloud Computing",
        type: "Lecture Notes",
        author: "AWS Academy",
        desc: "Overview of cloud economics, global infrastructure, Amazon S3 static hosting, and Amazon EC2 compute."
    },
    {
        title: "Problem Solving through C Programming Handouts",
        subject: "Programming in C",
        type: "E-Book",
        author: "Prof. R. K. Sharma",
        desc: "Complete reference with solved examples for loops, arrays, functions, pointers, and file operations."
    },
    {
        title: "Data Structures Lecture Slides (Sem II)",
        subject: "Data Structures",
        type: "Presentation",
        author: "Prof. Amit Verma",
        desc: "Visual diagrams and C implementations for stacks, queues, linked lists, and binary search trees."
    },
    {
        title: "JavaScript DOM Manipulation Crash Course",
        subject: "Web Development",
        type: "Tutorial Guide",
        author: "Uttkarsh & CSE Club",
        desc: "Beginner-friendly tutorial on event listeners, DOM element modification, and building interactive web apps."
    },
    {
        title: "Linux Command Line Cheat Sheet for EC2",
        subject: "Cloud Computing",
        type: "Cheat Sheet",
        author: "Dept. of CSE",
        desc: "Essential SSH, file management, Nginx setup, and user permissions commands for AWS Linux instances."
    }
];

let selectedSubject = 'All';

function renderResources() {
    const searchVal = document.getElementById('libSearch').value.toLowerCase();
    const grid = document.getElementById('resourceGrid');
    grid.innerHTML = '';

    const filtered = resources.filter(res => {
        const matchesSubject = (selectedSubject === 'All') || (res.subject === selectedSubject);
        const matchesSearch = res.title.toLowerCase().includes(searchVal) || 
                              res.desc.toLowerCase().includes(searchVal) || 
                              res.author.toLowerCase().includes(searchVal);
        return matchesSubject && matchesSearch;
    });

    document.getElementById('resourceCount').textContent = filtered.length;

    filtered.forEach(res => {
        const card = document.createElement('div');
        card.className = 'resource-card';
        card.innerHTML = `
            <div>
                <h3>${res.title}</h3>
                <div class="resource-meta">Subject: <strong>${res.subject}</strong> | Type: <strong>${res.type}</strong></div>
                <p class="resource-desc">${res.desc}</p>
            </div>
            <div>
                <a href="#" class="download-link" onclick="alert('Downloading resource: ${res.title}'); return false;">Download PDF / Notes</a>
            </div>
        `;
        grid.appendChild(card);
    });
}

window.setSubject = function(sub) {
    selectedSubject = sub;
    const pills = document.querySelectorAll('.pill');
    pills.forEach(p => {
        if (p.textContent.trim() === sub || (sub === 'All' && p.textContent.trim() === 'All Subjects')) {
            p.classList.add('active');
        } else {
            p.classList.remove('active');
        }
    });
    renderResources();
};

document.getElementById('libSearch').addEventListener('input', renderResources);

renderResources();
