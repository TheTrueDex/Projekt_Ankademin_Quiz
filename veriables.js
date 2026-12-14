let quizData = [];
let currentTopic = ``;
let currentQuestion = 0;
let score = 0;
let results = [];
let timeLeft = 30;
let timerInterval;
let lives = 0;

const difficultySettings = {
    easy: { time: 45 },
    medium: { time: 30 },
    hard: { time: 15 },
};

let currentDifficulty = `medium`;

const gameModes = {
    classic: {
        timeType: `question`, lives: Infinity, endless: false,
        description: `Answer every question once. Each question has its own timer.`,
    },
    endless: {
        timeType: `question`, lives: 3, endless: true,
        description: `Questions keep coming. You have 3 lives.`,
    },
    timeAttack: {
        timeType: `total`, time: 60, lives: Infinity, endless: true,
        description: `Answer as many as you can in 60 seconds.`,
    },
    suddenDeath: {
        timeType: `question`, lives: 1, endless: true,
        description: `One wrong answer and it's over. How long can you last?`,
    },
    practice: {
        timeType: `none`, lives: Infinity, endless: false, saveScore: false,
        description: `No timer and no score saved. Just learn the questions.`,
    },
};

let currentMode = `classic`;
const getMode = () => gameModes[currentMode];

const timeEl = document.getElementById(`time`);
const scoreEl = document.getElementById(`score`);
const totalEl = document.getElementById(`total`);
const startEl = document.querySelector(`.start`);
const gameEl = document.querySelector(`.game`);
const progressTextEl = document.querySelector(`.progress-text`);
const progressFillEl = document.querySelector(`.progress-fill`);
const progressBarEl = document.querySelector(`.progress-bar`);
const modeInfoEl = document.querySelector(`.mode-info`); 
const timerEl = document.querySelector(`.timer`);
const topicListEl = document.querySelector(`.topic-list`);
const questionEl = document.querySelector(`.question`);
const mediaEl = document.querySelector(`.media`);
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