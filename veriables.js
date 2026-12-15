let quizData = [];
let currentTopic = ``;
let currentQuestion = 0;
let score = 0;
let results = [];
let timeLeft = 30;
let timerInterval;
let lives = 0;
let streak = 0;
let bestStreak = 0;

const difficultySettings = {
    easy: { time: 45, streak: 3 },
    medium: { time: 30, streak: 5 },
    hard: { time: 15, streak: 7 },
};

let currentDifficulty = `medium`;

const gameModes = {
    classic: {
        timeType: `question`, lives: Infinity, endless: false,
        description: `Answer every question once. Each question has its own timer.`,
    },
    endless: {
        timeType: `question`, lives: 3, endless: true,
        streakBonus: {multiplier: 1, maxLives: 5},
        description: `Questions keep coming. You start with 3 lives, and a streak of correct answers gives you a new one (max 5).`,
    },
    timeAttack: {
        timeType: `total`, time: 60, lives: Infinity, endless: true,
        description: `Answer as many as you can in 60 seconds.`,
    },
    suddenDeath: {
        timeType: `question`, lives: 1, endless: true,
        streakBonus: { multiplier: 2, maxLives: 2 },
        description: `One wrong answer and it's over. A very long streak earns a second life.`,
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
const bestStreakEl = document.querySelector(`.best-streak`);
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