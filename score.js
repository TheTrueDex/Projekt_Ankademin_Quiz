function getHighScores() {
    try {
        return JSON.parse(localStorage.getItem(`quizHighScores`)) || {};
    } catch (e) {
        return {};
    }
}

function saveHighScore(key, value) {
    const scores = getHighScores();

    if (value <= (scores[key] || 0)) return false;
    scores[key] = value;
    try {
        localStorage.setItem(`quizHighScores`, JSON.stringify(scores));
    } catch (e) {}

    return true;
}