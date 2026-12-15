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

function getStreakGoal() {
    const bonus = getMode().streakBonus;
    return bonus ? difficultySettings[currentDifficulty].streak * bonus.multiplier : 0;
}

const scoreKey = topic => `${topic}-${currentDifficulty}-${currentMode}`;

function showTopics() {
    const scores = getHighScores();
    const mode = getMode();
    const goal = getStreakGoal();
    modeInfoEl.textContent = goal ? `${mode.description} Streak goal: ${goal}.` : mode.description;
    topicListEl.innerHTML = "";

    Object.keys(quizTopics).forEach(topic => {
        const count = getQuestions(topic, currentDifficulty).length;
        const saved = scores[scoreKey(topic)];
        const best = mode.saveScore === false ? `practice` : saved === undefined ? `no score yet` : mode.endless ? `best: ${saved}` : `best: ${saved} / ${count}`;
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
    const mode = getMode();
    clearInterval(timerInterval);
    timerEl.hidden = mode.timeType === `none`;
    currentTopic = topic;
    quizData = shuffle(getQuestions(topic, currentDifficulty));
    currentQuestion = 0;
    score = 0;
    results = [];
    lives = mode.lives;
    streak = 0;
    bestStreak = 0;

    showScreen(gameEl);

    if (mode.timeType === `total`) {
        timeLeft = mode.time;
        timeEl.textContent = timeLeft;
        startTimer();
    }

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

function showMedia(media) {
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
}

function updateProgress() {
    const mode = getMode();
    progressBarEl.hidden = mode.endless;

    if (mode.endless) {
        const hearts = mode.lives === Infinity ? `` : `${`❤️`.repeat(lives)}`;
        progressTextEl.textContent = `Question ${results.length + 1}${hearts}`;
        const goal = getStreakGoal();
        const streakText = goal ? ` 🔥 ${streak % goal}/${goal}` : ``;
        progressTextEl.textContent = `Question ${results.length + 1}${hearts}${streakText}`;
        return;
    }

    const left = quizData.length - currentQuestion - 1;
    progressTextEl.textContent = `Question ${currentQuestion + 1} of ${quizData.length} ${left} left`;
    progressFillEl.style.width = `${((currentQuestion + 1) / quizData.length) * 100}%`;
}

function loadQuestion() {
    const mode = getMode();
    if (currentQuestion >= quizData.length) {
        if (!mode.endless) {
            endQuiz();
            return;
        }
        quizData = shuffle(getQuestions(currentTopic, currentDifficulty));
        currentQuestion = 0;
    }

    if (mode.timeType === `question`) {
        clearInterval(timerInterval);
        timeLeft = difficultySettings[currentDifficulty].time;
        timeEl.textContent = timeLeft;
        startTimer();
    }

    feedbackEl.textContent = "";
    feedbackEl.className = `feedback`;
    nextBtn.hidden = true;

    updateProgress();

    const currentQuiz = quizData[currentQuestion];
    showMedia(currentQuiz.media);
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
    const mode = getMode();
    if (mode.timeType === `question`) clearInterval(timerInterval);
    mediaEl.querySelector(`audio`)?.pause();
    const currentQuiz = quizData[currentQuestion];
    const correctAnswer = currentQuiz.answer;
    const isCorrect = selected.length === correctAnswer.length
        && selected.every(item => correctAnswer.includes(item));
    const streakGoal = getStreakGoal();

    if (isCorrect) {
        score++;
        streak++;
        bestStreak = Math.max(bestStreak, streak);
        const bonusLife = streakGoal
            && streak % streakGoal === 0
            && lives < mode.streakBonus.maxLives;
        if (bonusLife) lives++;
        feedbackEl.textContent = "Correct!";
        feedbackEl.className = `feedback good`;
    } else {
        lives--;
        streak = 0;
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

    const gameOver = lives <= 0;
    const isLast = !mode.endless && currentQuestion === quizData.length - 1;
    nextBtn.textContent = isLast || gameOver ? `See Results` : `Next Question`;
    submitBtn.hidden = true;

    if (mode.timeType === `total`) {
        setTimeout(nextQuestion, 600);
    } else {
        nextBtn.hidden = false;
    }
}

function nextQuestion() {
    if (gameEl.hidden) return;
    if (lives <= 0) {
        endQuiz();
        return;
    }
    currentQuestion++;
    loadQuestion();
}

submitBtn.addEventListener(`click`, () => cheackAnswer(getSelected()));
nextBtn.addEventListener(`click`, nextQuestion);

function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        timeEl.textContent = timeLeft;
        if (timeLeft <= 0) {
            if (getMode().timeType === `total`) {
                endQuiz();
            } else {
                cheackAnswer(getSelected());
            } 
        }
    }, 1000);
}

function showReview() {
    reviewEl.innerHTML = "";

    results.forEach(result => {
        const item = document.createElement(`li`);
        item.classList.add(result.isCorrect ? `right` : `incorrect`);

        const yourAnswer = result.selected.length ? result.selected.join(`, `) : `no answer`;
        let text = `${result.isCorrect ? `✔` : `✘`} ${result.question}\nYour answer: ${yourAnswer}`;
        if (!result.isCorrect) {
            text += `\nCorrect answer: ${result.correctAnswer.join(`, `)}`;
        }
        item.textContent = text;
        reviewEl.appendChild(item);
    });
}

function endQuiz() {
    clearInterval(timerInterval);
    showScreen(resultEl);
    scoreEl.textContent = score;
    const answered = results.length;
    totalEl.textContent = answered;
    const percentage = answered ? (score / answered) * 100 : 0;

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

    if (getMode().saveScore === false) {
        highScoreEl.textContent = `Practice: score not saved`;
    } else {
        highScoreEl.textContent = saveHighScore(scoreKey(currentTopic), score) ? `New high score!` : ``;
    }
    bestStreakEl.textContent = `Best streak: ${bestStreak} 🔥`;
    showReview();
}

resetBtn.addEventListener(`click`, () => startQuiz(currentTopic));
menuBtn.addEventListener(`click`, showTopics);

function bindPicker(selector, dataKey, onPick) {
    const buttons = document.querySelectorAll(selector);
    buttons.forEach(button => {
        button.addEventListener(`click`, () => {
            buttons.forEach(other => other.classList.toggle(`active`, other === button));
            onPick(button.dataset[dataKey]);
            showTopics();
        });
    });
}

bindPicker(`.difficulty-picker-btn`, `level`, level => currentDifficulty = level);
bindPicker(`.mode-picker-btn`, `mode`, mode => currentMode = mode);

showTopics();