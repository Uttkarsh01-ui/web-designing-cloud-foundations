// Online Quiz Application Logic
const quizData = [
    {
        question: "1. What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Hyper Transfer Mark Language",
            "Home Tool Markup Language"
        ],
        correct: 0
    },
    {
        question: "2. Which AWS service is commonly used for hosting static websites?",
        options: [
            "Amazon EC2",
            "Amazon S3",
            "Amazon RDS",
            "AWS Lambda"
        ],
        correct: 1
    },
    {
        question: "3. Which tag is used in HTML to link an external CSS stylesheet?",
        options: [
            "<style>",
            "<script>",
            "<link>",
            "<css>"
        ],
        correct: 2
    },
    {
        question: "4. Which JavaScript method is used to select an element by its ID?",
        options: [
            "document.selectId()",
            "document.queryElement()",
            "document.getElementById()",
            "document.findId()"
        ],
        correct: 2
    },
    {
        question: "5. What is the default port used for HTTP web traffic?",
        options: [
            "22",
            "443",
            "8080",
            "80"
        ],
        correct: 3
    }
];

let currentIndex = 0;
let userAnswers = {}; // questionIndex: selectedOptionIndex

function loadQuestion(index) {
    const q = quizData[index];
    document.getElementById('questionCount').textContent = `Question ${index + 1} of ${quizData.length}`;
    document.getElementById('questionText').textContent = q.question;

    const container = document.getElementById('optionsContainer');
    container.innerHTML = '';

    q.options.forEach((opt, optIdx) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = opt;

        if (userAnswers[index] === optIdx) {
            btn.classList.add('selected');
        }

        btn.addEventListener('click', function() {
            userAnswers[index] = optIdx;
            loadQuestion(index); // re-render selection
        });

        container.appendChild(btn);
    });

    // Toggle button visibility
    document.getElementById('prevBtn').disabled = (index === 0);
    if (index === quizData.length - 1) {
        document.getElementById('nextBtn').style.display = 'none';
        document.getElementById('submitBtn').style.display = 'inline-block';
    } else {
        document.getElementById('nextBtn').style.display = 'inline-block';
        document.getElementById('submitBtn').style.display = 'none';
    }
}

document.getElementById('prevBtn').addEventListener('click', function() {
    if (currentIndex > 0) {
        currentIndex--;
        loadQuestion(currentIndex);
    }
});

document.getElementById('nextBtn').addEventListener('click', function() {
    if (currentIndex < quizData.length - 1) {
        currentIndex++;
        loadQuestion(currentIndex);
    }
});

document.getElementById('submitBtn').addEventListener('click', function() {
    let score = 0;
    quizData.forEach((q, idx) => {
        if (userAnswers[idx] === q.correct) {
            score++;
        }
    });

    document.getElementById('quizBody').style.display = 'none';
    document.querySelector('.quiz-footer').style.display = 'none';
    document.getElementById('resultScreen').style.display = 'block';

    document.getElementById('finalScoreText').textContent = `You scored ${score} out of ${quizData.length}!`;
    let remark = "";
    if (score === 5) remark = "Outstanding performance! Perfect score.";
    else if (score >= 3) remark = "Good effort! Keep revising web and cloud fundamentals.";
    else remark = "Needs practice. Please review HTML, CSS, and AWS concepts.";
    document.getElementById('gradeRemark').textContent = remark;
});

document.getElementById('restartBtn').addEventListener('click', function() {
    currentIndex = 0;
    userAnswers = {};
    document.getElementById('quizBody').style.display = 'block';
    document.querySelector('.quiz-footer').style.display = 'flex';
    document.getElementById('resultScreen').style.display = 'none';
    loadQuestion(0);
});

// Initial load
loadQuestion(0);
