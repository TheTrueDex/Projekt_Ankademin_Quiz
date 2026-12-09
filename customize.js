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