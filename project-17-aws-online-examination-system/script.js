// Online Examination JS with Timer
const examQuestions = [
    {
        q: "Which AWS service is specifically designed for hosting serverless relational databases?",
        opts: ["Amazon S3", "Amazon RDS", "Amazon EC2", "AWS Route 53"],
        ans: 1
    },
    {
        q: "In Web Development, which HTTP status code signifies that a resource was not found?",
        opts: ["200 OK", "301 Moved", "404 Not Found", "500 Internal Server Error"],
        ans: 2
    },
    {
        q: "Which Linux command is used to restart the Nginx web server?",
        opts: ["sudo service start", "sudo systemctl restart nginx", "nginx -run", "restart-webserver"],
        ans: 1
    },
    {
        q: "What does CSS stand for in web designing?",
        opts: ["Cascading Style Sheets", "Creative Style System", "Computer Styling Software", "Custom Sheet Syntax"],
        ans: 0
    },
    {
        q: "Which port is used by default for SSH communication with EC2 Linux instances?",
        opts: ["80", "443", "8080", "22"],
        ans: 3
    }
];

let curQ = 0;
let userSelections = {};
let timerInterval = null;
let secondsLeft = 600; // 10 minutes

document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const roll = document.getElementById('examRoll').value.trim();

    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('examScreen').style.display = 'block';
    document.getElementById('examMeta').style.display = 'flex';
    document.getElementById('dispStudentName').textContent = roll;

    startTimer();
    renderExamQuestion(0);
});

function startTimer() {
    timerInterval = setInterval(() => {
        secondsLeft--;
        const mins = Math.floor(secondsLeft / 60);
        const secs = secondsLeft % 60;
        document.getElementById('timerText').textContent = 
            `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

        if (secondsLeft <= 0) {
            clearInterval(timerInterval);
            alert("Time expired! Your exam will now be submitted automatically.");
            submitExam();
        }
    }, 1000);
}

function renderExamQuestion(idx) {
    curQ = idx;
    const qObj = examQuestions[idx];
    document.getElementById('qNumText').textContent = `Question ${idx + 1} of ${examQuestions.length}`;
    document.getElementById('qText').textContent = qObj.q;

    const cont = document.getElementById('optionsContainer');
    cont.innerHTML = '';

    qObj.opts.forEach((opt, optIdx) => {
        const lbl = document.createElement('label');
        lbl.className = 'opt-label' + (userSelections[idx] === optIdx ? ' selected' : '');
        lbl.innerHTML = `
            <input type="radio" name="qOpt" value="${optIdx}" ${userSelections[idx] === optIdx ? 'checked' : ''}>
            <span>${opt}</span>
        `;
        lbl.addEventListener('click', () => {
            userSelections[idx] = optIdx;
            renderExamQuestion(idx);
        });
        cont.appendChild(lbl);
    });

    document.getElementById('prevQBtn').disabled = (idx === 0);
    document.getElementById('nextQBtn').disabled = (idx === examQuestions.length - 1);
}

document.getElementById('prevQBtn').addEventListener('click', () => {
    if (curQ > 0) renderExamQuestion(curQ - 1);
});

document.getElementById('nextQBtn').addEventListener('click', () => {
    if (curQ < examQuestions.length - 1) renderExamQuestion(curQ + 1);
});

function submitExam() {
    clearInterval(timerInterval);
    let marks = 0;
    examQuestions.forEach((q, idx) => {
        if (userSelections[idx] === q.ans) marks++;
    });

    const pct = Math.round((marks / examQuestions.length) * 100);

    document.getElementById('examScreen').style.display = 'none';
    document.getElementById('examMeta').style.display = 'none';
    document.getElementById('resultScreen').style.display = 'block';

    document.getElementById('scoreMarks').textContent = `${marks} / ${examQuestions.length}`;
    document.getElementById('scorePct').textContent = `${pct}%`;
    document.getElementById('passFailRemark').innerHTML = pct >= 40 
        ? '<strong style="color:#16a34a;">Result: PASSED</strong>'
        : '<strong style="color:#dc2626;">Result: FAILED (Passing mark is 40%)</strong>';
}

document.getElementById('submitExamBtn').addEventListener('click', () => {
    if (confirm("Are you sure you want to finish and submit your exam?")) {
        submitExam();
    }
});
