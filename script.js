const quizDataMovies = [
    {
        question: "In The Matrix, Neo takes the red pill.",
        options: ["True", "False"],
        answer: "True"
    },
    {
        question: "The head of a horse is front-and-center in an infamous scene from The Godfather.",
        options: ["True", "False"],
        answer: "True"
    },
    {
        question: "Tom Hanks scored his first Academy Award nomination for Big.",
        options: ["True", "False"],
        answer: "True"
    },
    {
        question: "Henry Fonda played Juror Number 8 in 12 Angry Men.",
        options: ["True", "False"],
        answer: "True"
    },
    {
        question: "Bill Murray plays himself in Zombieland.",
        options: ["True", "False"],
        answer: "True"
    },
    {
        question: "Titanic (1997) was directed by Steven Spielberg.",
        options: ["True", "False"],
        answer: "False"
    },
    {
        question: "Jurassic Park is based on a novel by Michael Crichton.",
        options: ["True", "False"],
        answer: "True"
    },
    {
        question: "Christopher Nolan directed Inception.",
        options: ["True", "False"],
        answer: "True"
    },
    {
        question: "Leonardo DiCaprio won his first Oscar for Titanic.",
        options: ["True", "False"],
        answer: "False"
    },
    {
        question: "The Lion King (1994) is a live-action film.",
        options: ["True", "False"],
        answer: "False"
    },
    {
        question: "In The Empire Strikes Back, Darth Vader reveals he is Luke's father.",
        options: ["True", "False"],
        answer: "True"
    },
    {
        question: "The Godfather was directed by Martin Scorsese.",
        options: ["True", "False"],
        answer: "False"
    },
]

let currentQuestion = 0;
let score = 0;
let timeLeft = 30;
let timerInterval;
const timeEl = document.getElementById(`time`);
const scoreEl = document.getElementById(`score`);
const totalEl = document.getElementById(`total`);
const questionEl = document.querySelector(`.question`);
const optionsEl = document.querySelector(`.options`);
const feedbackEl = document.querySelector(`.feedback`);
const nextBtn = document.querySelector(`.next-btn`);
const resultEl = document.querySelector(`.result`);
const resultTextEl = document.querySelector(`.result-text`);
const resetBtn = document.querySelector(`.reset-btn`);
const themebtn = document.querySelector(`.theme-btn`);

totalEl.textContent = quizDataMovies.length;

function loadQuestion() {
    if (currentQuestion >= quizDataMovies.length) {
        endQuiz();
        return;
    }

    clearInterval(timerInterval);
    timeLeft = 30;
    timeEl.textContent = timeLeft;
    startTimer();

    feedbackEl.textContent = "";
    feedbackEl.className = `feedback`;
    nextBtn.style.display = `none`;

    const currentQuiz = quizDataMovies[currentQuestion];
    questionEl.textContent = currentQuiz.question;
    optionsEl.innerHTML = "";

    currentQuiz.options.forEach(option => {
        const button = document.createElement(`button`);
        button.classList.add(`option`);
        button.textContent = option;
        button.onclick = () => cheackAnswer(option, button);
        optionsEl.appendChild(button);
    });
}

function cheackAnswer(selectedOption, clickedButton) {
    clearInterval(timerInterval);
    const correctAnswer = quizDataMovies[currentQuestion].answer;

    if (selectedOption === correctAnswer) {
        score++;
        feedbackEl.textContent = "Correct!";
        feedbackEl.className = `feedback good`;
    } else {
        feedbackEl.textContent = `Wrong! The correct answer is: ${correctAnswer}`;
        feedbackEl.className = `feedback bad`;
    }

    optionsEl.querySelectorAll(`.option`).forEach(button => {
        button.disabled = true;
        if (button.textContent === correctAnswer) {
            button.classList.add(`correct`);
        } else if (button === clickedButton) {
            button.classList.add(`wrong`);
        }
    });

    const isLast = currentQuestion === quizDataMovies.length - 1;
    nextBtn.textContent = isLast ? `See Results` : `Next Question`;
    nextBtn.style.display = `block`;
}

nextBtn.addEventListener(`click`, () => {
    currentQuestion++;
    loadQuestion();
});

function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        timeEl.textContent = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            endQuiz();
        }
    }, 1000);
}

function endQuiz() {
    clearInterval(timerInterval);
    questionEl.style.display = `none`;
    optionsEl.style.display = `none`;
    feedbackEl.style.display = ``;
    nextBtn.style.display = `none`;
    resultEl.style.display = `block`;
    scoreEl.textContent = score;
    resetBtn.style.display = `block`;

    const percentage = (score / quizDataMovies.length) * 100;
    resultEl.classList.remove(`fail`, `Ok`, `Great`);
    if (percentage < 50) {
        resultEl.classList.add(`fail`);
        resultTextEl.textContent = `Failed`;
    } else if (percentage < 75) {
        resultEl.classList.add(`Ok`);
        resultTextEl.textContent = `Good`;
    } else {
        resultEl.classList.add(`Great`);
        resultTextEl.textContent = `Really Great Job!`;
    }
}

resetBtn.addEventListener(`click`, () => {
    currentQuestion = 0;
    score = 0;
    timeLeft = 30;
    timeEl.textContent = timeLeft;
    questionEl.style.display = `block`;
    optionsEl.style.display = `flex`;
    resultEl.style.display = `none`;
    resetBtn.style.display = `none`;
    loadQuestion();
});

themebtn.addEventListener(`click`, () => {
    const isDarkMode = document.body.classList.toggle(`dark-mode`);
    themebtn.textContent = isDarkMode ? `Light Mode` : `Dark Mode`;
});

loadQuestion();
