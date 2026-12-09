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