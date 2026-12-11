let quizData = [];
let currentTopic = ``;
let currentQuestion = 0;
let score = 0;
let results = [];
let timeLeft = 30;
let timerInterval;

const difficultySettings = {
    easy: { time: 45 },
    medium: { time: 30 },
    hard: { time: 15 },
};
let currentDifficulty = `medium`;

const timeEl = document.getElementById(`time`);
const scoreEl = document.getElementById(`score`);
const totalEl = document.getElementById(`total`);
const startEl = document.querySelector(`.start`);
const gameEl = document.querySelector(`.game`);
const progressTextEl = document.querySelector(`.progress-text`);
const progressFillEl = document.querySelector(`.progress-fill`);
const topicListEl = document.querySelector(`.topic-list`);
const difficultyBtns = document.querySelectorAll(`.difficulty-btn`);
const questionEl = document.querySelector(`.question`);
//const mediaEl = document.querySelector(`.media`);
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