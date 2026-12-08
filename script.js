let quizData = [];
let currentTopic = ``;
let currentQuestion = 0;
let score = 0;
let results = [];
let timeLeft = 30;
let timerInterval;

const timeEl = document.getElementById(`time`);
const scoreEl = document.getElementById(`score`);
const totalEl = document.getElementById(`total`);
const startEl = document.querySelector(`.start`);
const gameEl = document.querySelector(`.game`);
const progressTextEl = document.querySelector(`.progress-text`);
const progressFillEl = document.querySelector(`.progress-fill`);
const topicListEl = document.querySelector(`.topic-list`);
const questionEl = document.querySelector(`.question`);
const optionsEl = document.querySelector(`.game .options`);
const feedbackEl = document.querySelector(`.feedback`);
const submitBtn = document.querySelector(`.submit-btn`);
const nextBtn = document.querySelector(`.next-btn`);
const resultEl = document.querySelector(`.result`);
const resultTextEl = document.querySelector(`.result-text`);
const highScoreEl = document.querySelector(`.high-score`);
const reviewEl = document.querySelector(`.review`);
const resetBtn = document.querySelector(`.reset-btn`);
const menuBtn = document.querySelector(`.menu-btn`);
const customizeBtn = document.querySelector(`.customize-btn`);
const panelEl = document.querySelector(`.customize-panel`);
const darkToggle = document.getElementById(`dark-toggle`);
const accentInput = document.getElementById(`accent-color`);
const fontSelect = document.getElementById(`font-select`);
const sizeSelect = document.getElementById(`size-select`);
const customResetBtn = document.querySelector(`.custom-reset`);

function showScreen(screen) {
    [startEl, gameEl, resultEl].forEach(el => el.hidden = el !== screen);
}

function shuffle(array) {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function getHighScores() {
    try {
        return JSON.parse(localStorage.getItem(`quizHighScores`)) || {};
    } catch (e) {
        return {};
    }
}

function saveHighScore(topic, value) {
    const scores = getHighScores();

    if (value <= (scores[topic] || 0)) return false;
    scores[topic] = value;
    try {
        localStorage.setItem(`quizHighScores`, JSON.stringify(scores));
    } catch (e) {}

    return true;
}

function showTopics() {
    const scores = getHighScores();
    topicListEl.innerHTML = "";

    Object.keys(quizTopics).forEach(topic => {
        const best = scores[topic] === undefined
            ? `no score yet`
            : `best: ${scores[topic]} / ${quizTopics[topic].length}`;
        const button = document.createElement(`button`);

        button.classList.add(`option`);
        button.textContent = `${topic} (${best})`;
        button.onclick = () => startQuiz(topic);
        topicListEl.appendChild(button);
    });

    showScreen(startEl);
}

function startQuiz(topic) {
    currentTopic = topic;
    quizData = shuffle(quizTopics[topic]);
    currentQuestion = 0;
    score = 0;
    results = [];
    totalEl.textContent = quizData.length;

    showScreen(gameEl);
    loadQuestion();
}

function createOption(option, isMulti) {
    const element = document.createElement(isMulti ? `label` : `button`);
    element.classList.add(`option`);
    element.dataset.value = option;

    if (isMulti) {
        const checkbox = document.createElement(`input`);
        checkbox.type = `checkbox`;
        checkbox.value = option;
        element.append(checkbox, option);
    } else {
        element.textContent = option;
        element.onclick = () => cheackAnswer([option]);
    }
    return element;
}

function getSelected() {
    return [...optionsEl.querySelectorAll(`input:checked`)].map(input => input.value);
}

function loadQuestion() {
    if (currentQuestion >= quizData.length) {
        endQuiz();
        return;
    }

    clearInterval(timerInterval);
    timeLeft = 30;
    timeEl.textContent = timeLeft;
    startTimer();

    feedbackEl.textContent = "";
    feedbackEl.className = `feedback`;
    nextBtn.hidden = true;

    const left = quizData.length - currentQuestion - 1;
    progressTextEl.textContent = `Question ${currentQuestion + 1} of ${quizData.length} · ${left} left`;
    progressFillEl.style.width = `${((currentQuestion + 1) / quizData.length) * 100}%`;

    const currentQuiz = quizData[currentQuestion];
    const isMulti = currentQuiz.type === `multi`;
    submitBtn.hidden = !isMulti;

    questionEl.textContent = isMulti
        ? `${currentQuiz.question} (select all that apply)`
        : currentQuiz.question;
    optionsEl.innerHTML = "";
    currentQuiz.options.forEach(option => {
        optionsEl.appendChild(createOption(option, isMulti));
    });
}

function cheackAnswer(selected) {
    clearInterval(timerInterval);
    const currentQuiz = quizData[currentQuestion];
    const correctAnswer = currentQuiz.answer;
    const isCorrect = selected.length === correctAnswer.length
        && selected.every(item => correctAnswer.includes(item));
    if (isCorrect) {
        score++;
        feedbackEl.textContent = "Correct!";
        feedbackEl.className = `feedback good`;
    } else {
        const prefix = selected.length ? `Wrong!` : `No answer!`;
        feedbackEl.textContent = `${prefix} The correct answer is: ${correctAnswer.join(`, `)}`;
        feedbackEl.className = `feedback bad`;
    }

    results.push({ question: currentQuiz.question, selected, correctAnswer, isCorrect });

    optionsEl.querySelectorAll(`.option`).forEach(element => {
        element.classList.add(`locked`);
        (element.querySelector(`input`) || element).disabled = true;
        if (correctAnswer.includes(element.dataset.value)) {
            element.classList.add(`correct`);
        } else if (selected.includes(element.dataset.value)) {
            element.classList.add(`wrong`);
        }
    });

    const isLast = currentQuestion === quizData.length - 1;
    nextBtn.textContent = isLast ? `See Results` : `Next Question`;
    submitBtn.hidden = true;
    nextBtn.hidden = false;
}

submitBtn.addEventListener(`click`, () => cheackAnswer(getSelected()));
nextBtn.addEventListener(`click`, () => {
    currentQuestion++;
    loadQuestion();
});

function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        timeEl.textContent = timeLeft;
        if (timeLeft <= 0) {
            cheackAnswer(getSelected());
        }
    }, 1000);
}

function showReview() {
    reviewEl.innerHTML = "";
    results.forEach(result => {
        const item = document.createElement(`li`);
        item.classList.add(result.isCorrect ? `right` : `incorrect`);
        const yourAnswer = result.selected.length ? result.selected.join(`, `) : `no answer`;
        let text = `${result.isCorrect ? `✔` : `✘`} ${result.question} Your answer: ${yourAnswer}`;
        if (!result.isCorrect) {
            text += `Correct answer: ${result.correctAnswer.join(`, `)}`;
        }
        item.textContent = text;
        reviewEl.appendChild(item);
    });
}

function endQuiz() {
    clearInterval(timerInterval);
    showScreen(resultEl);
    scoreEl.textContent = score;
    const percentage = (score / quizData.length) * 100;

    resultEl.classList.remove(`fail`, `Ok`, `Great`);
    if (percentage < 50) {
        resultEl.classList.add(`fail`);
        resultTextEl.textContent = `Failed`;
    } else if (percentage <= 75) {
        resultEl.classList.add(`Ok`);
        resultTextEl.textContent = `Good`;
    } else {
        resultEl.classList.add(`Great`);
        resultTextEl.textContent = `Really Great Job!`;
    }

    highScoreEl.textContent = saveHighScore(currentTopic, score) ? `New high score!` : ``;
    showReview();
}

resetBtn.addEventListener(`click`, () => startQuiz(currentTopic));
menuBtn.addEventListener(`click`, showTopics);

const defaultSettings = { dark: false, accent: `#007bff`, font: `'times new roman', sans-serif`, size: `1` };
let settings = { ...defaultSettings };

function applySettings() {
    document.body.classList.toggle(`dark-mode`, settings.dark);
    const root = document.documentElement.style;

    root.setProperty(`--primary`, settings.accent);
    root.setProperty(`--font`, settings.font);
    root.setProperty(`--scale`, settings.size);

    darkToggle.checked = settings.dark;
    accentInput.value = settings.accent;
    fontSelect.value = settings.font;
    sizeSelect.value = settings.size;
}

function saveSettings() {
    try {
        localStorage.setItem(`quizSettings`, JSON.stringify(settings));
    } catch (e) {}
    applySettings();
}

function loadSettings() {
    try {
        settings = { ...defaultSettings, ...JSON.parse(localStorage.getItem(`quizSettings`)) };
    } catch (e) {}
    applySettings();
}

function bindSetting(element, key, event, prop) {
    element.addEventListener(event, () => {
        settings[key] = element[prop];
        saveSettings();
    });
}

bindSetting(darkToggle, `dark`, `change`, `checked`);
bindSetting(accentInput, `accent`, `input`, `value`);
bindSetting(fontSelect, `font`, `change`, `value`);
bindSetting(sizeSelect, `size`, `change`, `value`);

customizeBtn.addEventListener(`click`, () => panelEl.hidden = !panelEl.hidden);
customResetBtn.addEventListener(`click`, () => {
    settings = { ...defaultSettings };
    saveSettings();
});

loadSettings();
showTopics();