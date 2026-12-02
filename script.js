const quizDataMovies = [
    {
        question: "In The Matrix, does Neo take the blue pill or the red pill?",
        options: ["Blue", "Red", "green", "yellow"],
        answer: "Red"
    },
    {
        question: "The head of what kind of animal is front-and-center in an infamous scene from The Godfather?",
        options: ["Dog", "Cat", "Horse", "Cow"],
        answer: "Horse"
    },
    {
        question: "For what movie did Tom Hanks score his first Academy Award nomination?",
        options: ["big", "Cast Away", "The Money Pit", "Forrest Gump"],
        answer: "big"
    },
    {
        question: "Who played Juror Number 8 in 12 Angry Men?",
        options: ["Bradley Cooper", "Gal Gadot", "Tom Hanks", "Henry Fonda"],
        answer: "Henry Fonda"
    },
    {
        question: "What Hollywood movie star plays himself in Zombieland?",
        options: ["Bill Murray", "Idris Elba", "Samuel L. Jackson", "Mads Mikkelsen"],
        answer: "Bill Murray"
    },
]

let currentQuestion = 0;
let score = 0;
let timeLeft = 30;
let timerInterval;
const timeEl = document.getElementById(`time`);
const scoreEl = document.getElementById(`score`);
const questionEl = document.querySelector(`.question`);
const optionsEl = document.querySelector(`.options`);
const resuntEl = document.querySelector(`.result`);
const resetBtn = document.querySelector(`.reset-btn`);

function loadQuestion() {
    if (currentQuestion >= quizDataMovies.length) {
        endQuiz();
        return;
    }

    clearInterval(timerInterval);
    timeLeft = 30;
    timeEl.textContent = timeLeft;
    startTimer();

    const currentQuiz = quizDataMovies[currentQuestion];
    questionEl.textContent = currentQuiz.question;
    optionsEl.innerHTML = "";

    currentQuiz.options.forEach(option => {
        const button = document.createElement(`button`);
        button.classList.add(`option`);
        button.textContent = option;
        button.onclick = () => cheackAnswer(option);
        optionsEl.appendChild(button);
    });
}

function cheackAnswer(selectedOption) {
    if (selectedOption === quizDataMovies[currentQuestion].answer) {
        score++;
    }
    currentQuestion++;
    loadQuestion();
}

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
    resuntEl.style.display = `block`;
    scoreEl.textContent = score;
    resetBtn.style.display = `block`;
}

resetBtn.addEventListener(`click`, () => {
    currentQuestion = 0;
    score = 0;
    timeLeft = 30;
    timeEl.textContent = timeLeft;
    questionEl.style.display = `block`;
    optionsEl.style.display = `flex`;
    resuntEl.style.display = `none`;
    resetBtn.style.display = `none`;
    loadQuestion();
});

loadQuestion();
