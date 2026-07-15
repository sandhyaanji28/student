/**
 * exam.js - ULTIMATE FIX
 * This version includes built-in questions so it works without a server.
 */

class ExamEngine {
    constructor() {
        // Built-in Question Data (No need to fetch external JSON)
        this.questionPool = [
            { id: 1, category: "JavaScript", difficulty: "Medium", question: "What is the output of 'typeof NaN'?", options: ["number", "string", "undefined", "object"], correct: 0 },
            { id: 2, category: "CSS", difficulty: "Easy", question: "Which property is used to change the background color?", options: ["color", "bgcolor", "background-color", "fill"], correct: 2 },
            { id: 3, category: "HTML", difficulty: "Easy", question: "Which HTML element is used for the largest heading?", options: ["<heading>", "<h6>", "<head>", "<h1>"], correct: 3 },
            { id: 4, category: "JavaScript", difficulty: "Hard", question: "Which of the following is not a closure?", options: ["Inner function accessing outer variables", "A function returned from another function", "A global variable", "Encapsulated data"], correct: 2 },
            { id: 5, category: "CSS", difficulty: "Medium", question: "How do you select an element with id 'demo'?", options: [".demo", "#demo", "demo", "*demo"], correct: 1 },
            { id: 6, category: "HTML", difficulty: "Medium", question: "Which attribute is used to provide alternative text for an image?", options: ["title", "src", "alt", "longdesc"], correct: 2 },
            { id: 7, category: "JavaScript", difficulty: "Medium", question: "Which method adds an element to the end of an array?", options: ["push()", "pop()", "shift()", "join()"], correct: 0 },
            { id: 8, category: "CSS", difficulty: "Hard", question: "What is the correct CSS syntax for making all the <p> elements bold?", options: ["p {font-weight:bold;}", "p {text-size:bold;}", "p {font-style:bold;}", "p {style:bold;}"], correct: 0 },
            { id: 9, category: "HTML", difficulty: "Easy", question: "What is the correct HTML element for inserting a line break?", options: ["<break>", "<lb>", "<br>", "<rb>"], correct: 2 },
            { id: 10, category: "JavaScript", difficulty: "Hard", question: "Which operator is used to assign a value to a variable?", options: ["*", "x", "-", "="], correct: 3 }
        ];

        this.questions = [];
        this.currentIdx = 0;
        this.answers = {}; 
        this.timeLeft = 1800; // 30 mins
        this.timerInterval = null;
        this.isSubmitted = false;

        this.init();
    }

    init() {
        // Shuffle the pool and pick 10
        this.questions = [...this.questionPool].sort(() => Math.random() - 0.5);
        
        console.log("Exam Engine Started...");
        this.renderQuestion();
        this.renderPalette();
        this.startTimer();
    }

    renderQuestion() {
        const q = this.questions[this.currentIdx];
        if (!q) return;

        // Update Text
        document.getElementById('questionText').innerText = q.question;
        document.getElementById('qNumber').innerText = `Question ${this.currentIdx + 1} of ${this.questions.length}`;
        document.getElementById('qDifficulty').innerText = q.difficulty;

        // Update Options
        const grid = document.getElementById('optionsGrid');
        grid.innerHTML = '';
        
        q.options.forEach((opt, index) => {
            const btn = document.createElement('div');
            const isSelected = this.answers[q.id] === index;
            
            btn.className = `option-item animate-entrance ${isSelected ? 'selected' : ''}`;
            btn.innerHTML = `
                <span class="opt-letter">${String.fromCharCode(65 + index)}</span>
                <span class="opt-text"></span>
            `;
            btn.querySelector('.opt-text').textContent = opt;
            
            btn.onclick = () => {
                this.answers[q.id] = index;
                this.renderQuestion();
            };
            grid.appendChild(btn);
        });

        // Navigation
        const nextBtn = document.getElementById('nextBtn');
        document.getElementById('prevBtn').disabled = this.currentIdx === 0;
        nextBtn.innerText = (this.currentIdx === this.questions.length - 1) ? "Finish Exam" : "Next Question";
        
        this.updatePalette();
    }

    startTimer() {
        const timerEl = document.getElementById('timer');
        this.timerInterval = setInterval(() => {
            this.timeLeft--;
            const m = Math.floor(this.timeLeft / 60);
            const s = this.timeLeft % 60;
            timerEl.innerText = `${m}:${s.toString().padStart(2, '0')}`;
            if (this.timeLeft <= 0) this.submitExam(false);
        }, 1000);
    }

    submitExam(confirmNeeded = true) {
        if (this.isSubmitted) return;
        if (confirmNeeded && !confirm("Do you want to submit your exam?")) return;

        this.isSubmitted = true;
        clearInterval(this.timerInterval);

        let score = 0;
        this.questions.forEach((q) => {
            if (this.answers[q.id] !== undefined && Number(this.answers[q.id]) === Number(q.correct)) {
                score++;
            }
        });

        const result = {
            score: score,
            total: this.questions.length,
            percentage: Math.round((score / this.questions.length) * 100),
            timeTaken: 1800 - this.timeLeft,
            date: new Date().toISOString()
        };

        localStorage.setItem('oes_last_result', JSON.stringify(result));
        
        const currentUser = JSON.parse(localStorage.getItem('oes_current_user')) || {name: "Student"};
        const allResults = JSON.parse(localStorage.getItem('oes_results') || "[]");
        allResults.push({...result, userName: currentUser.name});
        localStorage.setItem('oes_results', JSON.stringify(allResults));

        window.location.href = 'result.html';
    }

    renderPalette() {
        const grid = document.getElementById('paletteGrid');
        grid.innerHTML = '';
        this.questions.forEach((_, i) => {
            const div = document.createElement('div');
            div.className = 'palette-item';
            div.innerText = i + 1;
            div.onclick = () => { this.currentIdx = i; this.renderQuestion(); };
            grid.appendChild(div);
        });
    }

    updatePalette() {
        const items = document.querySelectorAll('.palette-item');
        items.forEach((item, i) => {
            const qId = this.questions[i].id;
            item.classList.remove('active', 'answered');
            if (i === this.currentIdx) item.classList.add('active');
            if (this.answers[qId] !== undefined) item.classList.add('answered');
        });
    }

    handleNext() {
        if (this.currentIdx < this.questions.length - 1) {
            this.currentIdx++;
            this.renderQuestion();
        } else {
            this.submitExam();
        }
    }

    handlePrev() {
        if (this.currentIdx > 0) {
            this.currentIdx--;
            this.renderQuestion();
        }
    }
}

// Global initialization
let engine;
window.onload = () => { engine = new ExamEngine(); };
function nextQuestion() { engine.handleNext(); }
function prevQuestion() { engine.handlePrev(); }