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

const levels = [`easy`, `medium`, `hard`];

function getQuestions(topic, difficulty) {
    return quizTopics[topic].filter(question =>
        levels.indexOf(question.difficulty || `medium`) <= levels.indexOf(difficulty));
}

function showTopics() {
    const scores = getHighScores();
    topicListEl.innerHTML = "";

    Object.keys(quizTopics).forEach(topic => {
        const count = getQuestions(topic, currentDifficulty).length;
        const saved = scores[`${topic}-${currentDifficulty}`];
        const best = saved === undefined ? `no score yet` : `best: ${saved} / ${count}`;
        const button = document.createElement(`button`);
        button.classList.add(`option`);
        button.textContent = count ? `${topic} (${best})` : `${topic} (no questions yet)`;
        button.disabled = count === 0;
        button.onclick = () => startQuiz(topic);
        topicListEl.appendChild(button);
    });

    showScreen(startEl);
}

function startQuiz(topic) {
    currentTopic = topic;
    quizData = shuffle(getQuestions(topic, currentDifficulty));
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

/* function showMedia(media) {
    mediaEl.innerHTML = "";
    if (!media) return;

    const isImage = media.type === `image`;
    const element = document.createElement(isImage ? `img` : `audio`);
    element.src = media.src;
    if (isImage) {
        element.alt = media.alt || ``;
    } else {
        element.controls = true;
    }
    mediaEl.appendChild(element);
} */

function loadQuestion() {
    if (currentQuestion >= quizData.length) {
        endQuiz();
        return;
    }

    clearInterval(timerInterval);
    timeLeft = difficultySettings[currentDifficulty].time;
    timeEl.textContent = timeLeft;
    startTimer();

    feedbackEl.textContent = "";
    feedbackEl.className = `feedback`;
    nextBtn.hidden = true;

    const left = quizData.length - currentQuestion - 1;
    progressTextEl.textContent = `Question ${currentQuestion + 1} of ${quizData.length}, ${left} left`;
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
    //mediaEl.querySelector(`audio`)?.pause();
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

    highScoreEl.textContent = saveHighScore(`${currentTopic}-${currentDifficulty}`, score) ? `New high score!` : ``;
    showReview();
}

resetBtn.addEventListener(`click`, () => startQuiz(currentTopic));
menuBtn.addEventListener(`click`, showTopics);

difficultyBtns.forEach(button => {
    button.addEventListener(`click`, () => {
        currentDifficulty = button.dataset.level;
        difficultyBtns.forEach(other => other.classList.toggle(`active`, other === button));
        showTopics();
     });
});

showTopics();