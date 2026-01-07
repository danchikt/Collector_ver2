// Основные данные игры - ОБНОВЛЕННАЯ ВЕРСИЯ
const gameData = {
    coins: 1000,
    level: 1,
    inventory: [],
    selectedCase: null,
    
    settings: {
        sound: true,
        vibration: true,
        darkTheme: false,
        autosave: true,
        language: 'ru'
    },
    
    earnStats: {
        totalEarned: 0,
        totalClicks: 0,
        streakDays: 0,
        lastDaily: null,
        lastAd: null,
        lastGame: null,
        lastPlayTime: Date.now(),
        offlineIncome: 0
    },
    
    playTime: 0, // в минутах
    clickCount: 0,
    
    // 60 предметов (45 старых + 15 новых космических)
    items: [
        // Обычные (rarity 1) - 15 предметов
        {id: 1, name: "Ржавый меч", rarity: 1, emoji: "⚔️", color: "#6c757d"},
        {id: 2, name: "Потёртый щит", rarity: 1, emoji: "🛡️", color: "#6c757d"},
        {id: 3, name: "Кожаный шлем", rarity: 1, emoji: "⛑️", color: "#6c757d"},
        {id: 4, name: "Простая палка", rarity: 1, emoji: "🏑", color: "#6c757d"},
        {id: 5, name: "Каменный топор", rarity: 1, emoji: "🪓", color: "#6c757d"},
        {id: 6, name: "Треснувший кувшин", rarity: 1, emoji: "🏺", color: "#6c757d"},
        {id: 7, name: "Факел", rarity: 1, emoji: "🔥", color: "#6c757d"},
        {id: 8, name: "Верёвка", rarity: 1, emoji: "🪢", color: "#6c757d"},
        {id: 9, name: "Кожаный плащ", rarity: 1, emoji: "🧥", color: "#6c757d"},
        {id: 10, name: "Железный ключ", rarity: 1, emoji: "🔑", color: "#6c757d"},
        {id: 11, name: "Свеча", rarity: 1, emoji: "🕯️", color: "#6c757d"},
        {id: 12, name: "Деревянная миска", rarity: 1, emoji: "🥣", color: "#6c757d"},
        {id: 13, name: "Кошелёк", rarity: 1, emoji: "👛", color: "#6c757d"},
        {id: 14, name: "Перо", rarity: 1, emoji: "🪶", color: "#6c757d"},
        {id: 15, name: "Карта сокровищ", rarity: 1, emoji: "🗺️", color: "#6c757d"},
        
        // Необычные (rarity 2) - 10 предметов
        {id: 16, name: "Охотничий лук", rarity: 2, emoji: "🏹", color: "#38b000"},
        {id: 17, name: "Магический жезл", rarity: 2, emoji: "🔮", color: "#38b000"},
        {id: 18, name: "Серебряный кинжал", rarity: 2, emoji: "🗡️", color: "#38b000"},
        {id: 19, name: "Целительное зелье", rarity: 2, emoji: "🧪", color: "#38b000"},
        {id: 20, name: "Подзорная труба", rarity: 2, emoji: "🔭", color: "#38b000"},
        {id: 21, name: "Маска разбойника", rarity: 2, emoji: "🎭", color: "#38b000"},
        {id: 22, name: "Кольчуга", rarity: 2, emoji: "⛓️", color: "#38b000"},
        {id: 23, name: "Свиток мудрости", rarity: 2, emoji: "📜", color: "#38b000"},
        {id: 24, name: "Часы с кукушкой", rarity: 2, emoji: "⏰", color: "#38b000"},
        {id: 25, name: "Золотой слиток", rarity: 2, emoji: "🪙", color: "#38b000"},
        
        // Редкие (rarity 3) - 8 предметов
        {id: 26, name: "Золотое кольцо", rarity: 3, emoji: "💍", color: "#0077b6"},
        {id: 27, name: "Огненный меч", rarity: 3, emoji: "🔥⚔️", color: "#0077b6"},
        {id: 28, name: "Ледяной посох", rarity: 3, emoji: "❄️", color: "#0077b6"},
        {id: 29, name: "Амулет здоровья", rarity: 3, emoji: "📿", color: "#0077b6"},
        {id: 30, name: "Кольцо невидимости", rarity: 3, emoji: "👁️", color: "#0077b6"},
        {id: 31, name: "Книга заклинаний", rarity: 3, emoji: "📖", color: "#0077b6"},
        {id: 32, name: "Медальон храбреца", rarity: 3, emoji: "🎖️", color: "#0077b6"},
        {id: 33, name: "Эликсир силы", rarity: 3, emoji: "🧴", color: "#0077b6"},
        
        // Эпические (rarity 4) - 6 предметов
        {id: 34, name: "Драконья чешуя", rarity: 4, emoji: "🐉", color: "#9d4edd"},
        {id: 35, name: "Корона короля", rarity: 4, emoji: "👑", color: "#9d4edd"},
        {id: 36, name: "Кристалл маны", rarity: 4, emoji: "💎", color: "#9d4edd"},
        {id: 37, name: "Арбалет охотника", rarity: 4, emoji: "🏹⚡", color: "#9d4edd"},
        {id: 38, name: "Плащ невидимости", rarity: 4, emoji: "👻", color: "#9d4edd"},
        {id: 39, name: "Глаз дракона", rarity: 4, emoji: "👁️‍🗨️", color: "#9d4edd"},
        
        // Легендарные (rarity 5) - 6 предметов
        {id: 40, name: "Крылья ангела", rarity: 5, emoji: "👼", color: "#ff9e00"},
        {id: 41, name: "Артефакт богов", rarity: 5, emoji: "✨", color: "#ff9e00"},
        {id: 42, name: "Феникс", rarity: 5, emoji: "🦅", color: "#ff9e00"},
        {id: 43, name: "Драконий меч", rarity: 5, emoji: "🐲⚔️", color: "#ff9e00"},
        {id: 44, name: "Сфера всевидения", rarity: 5, emoji: "🔮🌟", color: "#ff9e00"},
        {id: 45, name: "Сердце феникса", rarity: 5, emoji: "❤️🔥", color: "#ff9e00"},
        
        // КОСМИЧЕСКИЕ ПРЕДМЕТЫ (id: 46-60)
        {id: 46, name: "Лунный камень", rarity: 1, emoji: "🌕", color: "#a9a9a9", category: "space"},
        {id: 47, name: "Метеоритная пыль", rarity: 1, emoji: "✨", color: "#696969", category: "space"},
        {id: 48, name: "Спутник-навигатор", rarity: 1, emoji: "🛰️", color: "#808080", category: "space"},
        {id: 49, name: "Космический компас", rarity: 2, emoji: "🧭", color: "#1e90ff", category: "space"},
        {id: 50, name: "Звёздная карта", rarity: 2, emoji: "🌟", color: "#4169e1", category: "space"},
        {id: 51, name: "Плазменный кристалл", rarity: 2, emoji: "💠", color: "#00bfff", category: "space"},
        {id: 52, name: "Космический скафандр", rarity: 2, emoji: "👨‍🚀", color: "#4682b4", category: "space"},
        {id: 53, name: "Антигравитационный диск", rarity: 3, emoji: "🛸", color: "#9400d3", category: "space"},
        {id: 54, name: "Нейтронная звезда", rarity: 3, emoji: "⭐", color: "#8a2be2", category: "space"},
        {id: 55, name: "Квантовый процессор", rarity: 3, emoji: "💻", color: "#4b0082", category: "space"},
        {id: 56, name: "Телепортационный чип", rarity: 4, emoji: "⚡", color: "#ff00ff", category: "space"},
        {id: 57, name: "Чёрная дыра", rarity: 4, emoji: "🌀", color: "#000000", category: "space"},
        {id: 58, name: "Солнечный парус", rarity: 4, emoji: "⛵", color: "#ff4500", category: "space"},
        {id: 59, name: "Галактический ядро", rarity: 5, emoji: "🌌", color: "#ff1493", category: "space"},
        {id: 60, name: "Артефакт пришельцев", rarity: 5, emoji: "👽", color: "#32cd32", category: "space"}
    ],
    
    cases: [
        {
            id: 1,
            name: "Обычный сундук",
            price: 100,
            drops: Array(20).fill(1).concat(Array(10).fill(2), Array(5).fill(3))
        },
        {
            id: 2,
            name: "Редкий сундук",
            price: 500,
            drops: Array(10).fill(2).concat(Array(15).fill(3), Array(10).fill(4), Array(5).fill(5))
        },
        {
            id: 3,
            name: "Легендарный сундук",
            price: 2000,
            drops: Array(5).fill(3).concat(Array(15).fill(4), Array(20).fill(5))
        },
        // ВРЕМЕННЫЙ КОСМИЧЕСКИЙ КЕЙС
        {
            id: 4,
            name: "Космический кейс",
            price: 5000,
            drops: Array(10).fill(46).concat(
                Array(8).fill(47), 
                Array(6).fill(48),
                Array(8).fill(49),
                Array(8).fill(50),
                Array(6).fill(51),
                Array(6).fill(52),
                Array(5).fill(53),
                Array(5).fill(54),
                Array(4).fill(55),
                Array(4).fill(56),
                Array(3).fill(57),
                Array(3).fill(58),
                Array(2).fill(59),
                Array(2).fill(60)
            ),
            isLimited: true,
            availableUntil: Date.now() + (30 * 24 * 60 * 60 * 1000) // 30 дней
        }
    ],
    
    // СИСТЕМА ДОСТИЖЕНИЙ
    achievements: [
        // Базовые достижения
        {id: 1, name: "Начало пути", description: "Собрать первый предмет", reward: 100, achieved: false, category: "collection"},
        {id: 2, name: "Коллекционер-новичок", description: "Собрать 10 предметов", reward: 250, achieved: false, category: "collection"},
        {id: 3, name: "Опытный коллекционер", description: "Собрать 25 предметов", reward: 500, achieved: false, category: "collection"},
        {id: 4, name: "Мастер коллекции", description: "Собрать 40 предметов", reward: 1000, achieved: false, category: "collection"},
        {id: 5, name: "Легенда", description: "Собрать все 60 предметов", reward: 5000, achieved: false, category: "collection"},
        
        // Монетные достижения
        {id: 6, name: "Первые сбережения", description: "Накопить 1000 монет", reward: 50, achieved: false, category: "coins"},
        {id: 7, name: "Богач", description: "Накопить 5000 монет", reward: 200, achieved: false, category: "coins"},
        {id: 8, name: "Магнат", description: "Накопить 10000 монет", reward: 500, achieved: false, category: "coins"},
        {id: 9, name: "Король монет", description: "Накопить 50000 монет", reward: 2000, achieved: false, category: "coins"},
        {id: 10, name: "Монетный титан", description: "Накопить 100000 монет", reward: 5000, achieved: false, category: "coins"},
        
        // Открытия кейсов
        {id: 11, name: "Первый кейс", description: "Открыть первый кейс", reward: 50, achieved: false, category: "cases"},
        {id: 12, name: "10 кейсов", description: "Открыть 10 кейсов", reward: 200, achieved: false, category: "cases"},
        {id: 13, name: "50 кейсов", description: "Открыть 50 кейсов", reward: 500, achieved: false, category: "cases"},
        {id: 14, name: "100 кейсов", description: "Открыть 100 кейсов", reward: 1000, achieved: false, category: "cases"},
        {id: 15, name: "500 кейсов", description: "Открыть 500 кейсов", reward: 5000, achieved: false, category: "cases"},
        
        // Клики
        {id: 16, name: "Первые клики", description: "Сделать 100 кликов", reward: 50, achieved: false, category: "clicks"},
        {id: 17, name: "1000 кликов", description: "Сделать 1000 кликов", reward: 200, achieved: false, category: "clicks"},
        {id: 18, name: "5000 кликов", description: "Сделать 5000 кликов", reward: 500, achieved: false, category: "clicks"},
        {id: 19, name: "10000 кликов", description: "Сделать 10000 кликов", reward: 1000, achieved: false, category: "clicks"},
        {id: 20, name: "Мастер кликов", description: "Сделать 50000 кликов", reward: 5000, achieved: false, category: "clicks"},
        
        // Время игры
        {id: 21, name: "Часовой сеанс", description: "Играть 1 час", reward: 100, achieved: false, category: "time"},
        {id: 22, name: "День в игре", description: "Играть 24 часа", reward: 500, achieved: false, category: "time"},
        {id: 23, name: "Неделя в игре", description: "Играть 168 часов", reward: 1000, achieved: false, category: "time"},
        {id: 24, name: "Месяц в игре", description: "Играть 720 часов", reward: 5000, achieved: false, category: "time"},
        {id: 25, name: "Ветеран", description: "Играть 1000 часов", reward: 10000, achieved: false, category: "time"},
        
        // Уровни
        {id: 26, name: "Новичок", description: "Достигнуть 5 уровня", reward: 200, achieved: false, category: "level"},
        {id: 27, name: "Опытный", description: "Достигнуть 10 уровня", reward: 500, achieved: false, category: "level"},
        {id: 28, name: "Мастер", description: "Достигнуть 20 уровня", reward: 1000, achieved: false, category: "level"},
        {id: 29, name: "Легенда", description: "Достигнуть 30 уровня", reward: 5000, achieved: false, category: "level"},
        {id: 30, name: "Божество", description: "Достигнуть 50 уровня", reward: 10000, achieved: false, category: "level"},
        
        // Ежедневные награды
        {id: 31, name: "Первый день", description: "Получить первую ежедневную награду", reward: 100, achieved: false, category: "daily"},
        {id: 32, name: "Неделя подряд", description: "7 дней подряд", reward: 500, achieved: false, category: "daily"},
        {id: 33, name: "Месяц подряд", description: "30 дней подряд", reward: 2000, achieved: false, category: "daily"},
        {id: 34, name: "100 дней", description: "100 дней подряд", reward: 10000, achieved: false, category: "daily"},
        {id: 35, name: "Год подряд", description: "365 дней подряд", reward: 50000, achieved: false, category: "daily"},
        
        // Редкие предметы
        {id: 36, name: "Первая редкость", description: "Получить редкий предмет", reward: 200, achieved: false, category: "rarity"},
        {id: 37, name: "Эпический миг", description: "Получить эпический предмет", reward: 500, achieved: false, category: "rarity"},
        {id: 38, name: "Легенда рождается", description: "Получить легендарный предмет", reward: 1000, achieved: false, category: "rarity"},
        {id: 39, name: "Полная редкость", description: "Собрать все редкие предметы", reward: 2000, achieved: false, category: "rarity"},
        {id: 40, name: "Божественная коллекция", description: "Собрать все легендарные предметы", reward: 10000, achieved: false, category: "rarity"}
    ],
    
    stats: {
        casesOpened: 0,
        dailyClaims: 0,
        adsWatched: 0,
        totalPlayTime: 0
    }
};

// ============ ОСНОВНЫЕ ФУНКЦИИ ИГРЫ ============

// Инициализация игры
function initGame() {
    loadGame();
    updateUI();
    showScreen('main');
    updateCollection();
    updateEarnStats();
    startPlayTimeCounter();
    calculateOfflineIncome();
    
    // Применяем сохранённые настройки
    document.getElementById('soundToggle').checked = gameData.settings.sound;
    document.getElementById('themeToggle').checked = gameData.settings.darkTheme;
    document.getElementById('autosaveToggle').checked = gameData.settings.autosave;
    document.getElementById('languageSelect').value = gameData.settings.language;
    
    if (gameData.settings.darkTheme) {
        document.body.classList.add('dark-theme');
    }
    
    // Проверить достижения при загрузке
    setTimeout(() => {
        checkAchievements();
    }, 1000);
}

// Переключение экранов
function showScreen(screenName) {
    // Скрыть все экраны
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Показать нужный экран
    const screenElement = document.getElementById(screenName + 'Screen');
    if (screenElement) {
        screenElement.classList.add('active');
    }
    
    // Если переходим на главный, сбросить выбор кейса
    if (screenName === 'main') {
        gameData.selectedCase = null;
        updateOpenButton();
    }
    
    // Если переходим на экран заработка, обновить кулдауны
    if (screenName === 'earn') {
        updateCooldowns();
    }
    
    // Если переходим на экран достижений, обновить их
    if (screenName === 'achievements') {
        updateAchievementsTab();
        updateAchievementsProgress();
    }
}

// Выбор кейса
function selectCase(caseId) {
    // Убрать выделение со всех кейсов
    document.querySelectorAll('.case-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    // Выделить выбранный кейс
    const selectedCard = document.querySelector(`.case-card[data-case="${caseId}"]`);
    if (selectedCard) {
        selectedCard.classList.add('selected');
    }
    
    gameData.selectedCase = caseId;
    updateOpenButton();
}

// Обновление кнопки открытия
function updateOpenButton() {
    const openBtn = document.getElementById('openBtn');
    if (!openBtn) return;
    
    if (!gameData.selectedCase) {
        openBtn.innerHTML = '<i class="fas fa-lock"></i> Выберите кейс';
        openBtn.disabled = true;
        return;
    }
    
    const caseData = gameData.cases.find(c => c.id === gameData.selectedCase);
    if (!caseData) return;
    
    if (gameData.coins < caseData.price) {
        openBtn.innerHTML = `<i class="fas fa-exclamation-triangle"></i> Не хватает монет (${caseData.price})`;
        openBtn.disabled = true;
    } else {
        openBtn.innerHTML = `<i class="fas fa-key"></i> Открыть за ${caseData.price} <i class="fas fa-coins"></i>`;
        openBtn.disabled = false;
    }
}

// Открытие кейса
function openCase() {
    if (!gameData.selectedCase || gameData.coins < 0) return;
    
    const caseData = gameData.cases.find(c => c.id === gameData.selectedCase);
    if (!caseData) return;
    
    // Проверяем хватает ли денег
    if (gameData.coins < caseData.price) {
        showMessage('Не хватает монет!', 'error');
        return;
    }
    
    // Списать монеты
    gameData.coins -= caseData.price;
    
    // Увеличить счётчик открытых кейсов
    gameData.stats.casesOpened++;
    
    // Выбрать случайный предмет из дропа кейса
    const randomDrop = caseData.drops[Math.floor(Math.random() * caseData.drops.length)];
    const wonItem = gameData.items.find(item => item.id === randomDrop);
    
    if (!wonItem) return;
    
    // Добавить в инвентарь (если еще нет)
    const isNew = !gameData.inventory.includes(wonItem.id);
    if (isNew) {
        gameData.inventory.push(wonItem.id);
    }
    
    // Показать результат
    showResult(wonItem, isNew);
    
    // Обновить UI
    updateUI();
    updateCollection();
    
    // Проверить достижения
    checkAchievements();
    
    // Сохранить игру
    if (gameData.settings.autosave) {
        saveGame();
    }
    
    // Виброотклик
    if (gameData.settings.vibration && navigator.vibrate) {
        navigator.vibrate(isNew ? [100, 50, 100] : 100);
    }
}

// Показать результат открытия
function showResult(item, isNew) {
    const resultDiv = document.getElementById('result');
    if (!resultDiv) return;
    
    const rarityNames = ['Обычный', 'Необычный', 'Редкий', 'Эпический', 'Легендарный'];
    
    resultDiv.innerHTML = `
        <div class="win-item" style="text-align: center;">
            <div style="font-size: 64px; margin-bottom: 15px; animation: pulse 1s infinite">${item.emoji}</div>
            <h3 style="color: ${item.color}; margin-bottom: 10px;">${item.name}</h3>
            <div class="item-rarity rarity-${item.rarity}" style="margin-bottom: 15px;">
                ${rarityNames[item.rarity - 1]}
            </div>
            ${isNew ? 
                '<div style="background: #4cc9f0; color: white; padding: 10px 20px; border-radius: 15px; display: inline-block; animation: pulse 1s infinite; font-weight: bold;">НОВЫЙ ПРЕДМЕТ!</div>' : 
                '<div style="color: #aaa; background: rgba(255,255,255,0.1); padding: 10px 20px; border-radius: 15px;">Уже есть в коллекции</div>'}
        </div>
    `;
}

// Обновление UI
function updateUI() {
    // Монеты
    const coinsElement = document.getElementById('coins');
    if (coinsElement) coinsElement.textContent = gameData.coins;
    
    // Уровень
    const collected = gameData.inventory.length;
    if (collected >= 48) gameData.level = 5; // 80% от 60
    else if (collected >= 36) gameData.level = 4; // 60% от 60
    else if (collected >= 24) gameData.level = 3; // 40% от 60
    else if (collected >= 12) gameData.level = 2; // 20% от 60
    else gameData.level = 1;
    
    const levelElement = document.getElementById('level');
    if (levelElement) levelElement.textContent = gameData.level;
    
    // Прогресс коллекции
    const total = gameData.items.length;
    const progress = (collected / total) * 100;
    
    const collectedElement = document.getElementById('collected');
    if (collectedElement) collectedElement.textContent = collected;
    
    const totalItemsElement = document.getElementById('totalItems');
    if (totalItemsElement) totalItemsElement.textContent = total;
    
    const progressFill = document.getElementById('progressFill');
    if (progressFill) progressFill.style.width = progress + '%';
    
    
    // Время игры
    const hours = Math.floor(gameData.playTime / 60);
    const minutes = gameData.playTime % 60;
    const playTimeElement = document.getElementById('playTime');
    if (playTimeElement) playTimeElement.textContent = `${hours}ч ${minutes}м`;
    
    updateOpenButton();
}

// Обновление коллекции
function updateCollection() {
    const collectionGrid = document.getElementById('collectionGrid');
    if (!collectionGrid) return;
    
    collectionGrid.innerHTML = '';
    
    // Добавляем фильтры
    const filterDiv = document.createElement('div');
    filterDiv.className = 'collection-filters';
    filterDiv.innerHTML = `
        <button class="filter-btn active" onclick="filterCollection('all')">Все</button>
        <button class="filter-btn" onclick="filterCollection('space')">Космические</button>
        <button class="filter-btn" onclick="filterCollection('common')">Обычные</button>
        <button class="filter-btn" onclick="filterCollection('rare')">Редкие+</button>
    `;
    collectionGrid.appendChild(filterDiv);
    
    // Отображаем все предметы по умолчанию
    displayFilteredItems('all');
}

// Функция фильтрации коллекции
function filterCollection(filter) {
    // Обновляем активную кнопку
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Отображаем отфильтрованные предметы
    displayFilteredItems(filter);
}

function displayFilteredItems(filter) {
    const collectionGrid = document.getElementById('collectionGrid');
    if (!collectionGrid) return;
    
    // Удаляем старые предметы, кроме фильтров
    const items = collectionGrid.querySelectorAll('.collection-item');
    items.forEach(item => item.remove());
    
    let filteredItems = gameData.items;
    
    switch(filter) {
        case 'space':
            filteredItems = gameData.items.filter(item => item.category === 'space');
            break;
        case 'common':
            filteredItems = gameData.items.filter(item => item.rarity === 1);
            break;
        case 'rare':
            filteredItems = gameData.items.filter(item => item.rarity >= 3);
            break;
    }
    
    // Отображаем отфильтрованные предметы
    filteredItems.forEach(item => {
        const hasItem = gameData.inventory.includes(item.id);
        const rarityNames = ['Обычный', 'Необычный', 'Редкий', 'Эпический', 'Легендарный'];
        
        const itemDiv = document.createElement('div');
        itemDiv.className = `collection-item ${hasItem ? '' : 'locked'} ${item.category || ''}`;
        itemDiv.innerHTML = `
            <div style="font-size: 36px; margin-bottom: 10px;">${item.emoji}</div>
            <div style="font-weight: bold; margin-bottom: 5px; font-size: 14px;">${item.name}</div>
            <div class="item-rarity rarity-${item.rarity}">
                ${rarityNames[item.rarity - 1]}
            </div>
            ${item.category === 'space' ? 
                '<div style="margin-top: 5px; font-size: 10px; color: #4cc9f0;"><i class="fas fa-rocket"></i> Космос</div>' : ''}
            ${hasItem ? 
                '<div style="margin-top: 10px; color: #4cc9f0; font-size: 12px;"><i class="fas fa-check"></i> Есть</div>' : 
                '<div style="margin-top: 10px; color: #aaa; font-size: 12px;"><i class="fas fa-times"></i> Нет</div>'}
        `;
        
        collectionGrid.appendChild(itemDiv);
    });
}

// ============ ФУНКЦИИ ЗАРАБОТКА ============

function clickCoin() {
    const reward = 10;
    gameData.coins += reward;
    gameData.earnStats.totalEarned += reward;
    gameData.clickCount++;
    gameData.earnStats.totalClicks++;
    
    updateUI();
    updateEarnStats();
    
    // Проверить достижения каждые 100 кликов
    if (gameData.clickCount % 100 === 0) {
        checkAchievements();
    }
    
    // Анимация клика
    const clicker = event.target.closest('.earn-card');
    if (clicker) {
        clicker.style.transform = 'scale(0.95)';
        setTimeout(() => {
            clicker.style.transform = '';
        }, 100);
    }
    
    const clickCountElement = document.getElementById('clickCount');
    if (clickCountElement) clickCountElement.textContent = gameData.clickCount;
    
    // Звук клика
    if (gameData.settings.sound) {
        playSound('click');
    }
    
    saveGame();
}

function claimDailyBonus() {
    const now = Date.now();
    const lastDaily = gameData.earnStats.lastDaily;
    const dailyReward = 500;
    
    // Проверяем, прошло ли 24 часа
    if (lastDaily && (now - lastDaily) < 24 * 60 * 60 * 1000) {
        const hoursLeft = 24 - Math.floor((now - lastDaily) / (60 * 60 * 1000));
        showMessage(`Ежедневный бонус будет доступен через ${hoursLeft} часов`, 'warning');
        return;
    }
    
    gameData.coins += dailyReward;
    gameData.earnStats.totalEarned += dailyReward;
    gameData.earnStats.lastDaily = now;
    gameData.earnStats.streakDays++;
    gameData.stats.dailyClaims++;
    
    updateUI();
    updateEarnStats();
    showMessage(`Получено ${dailyReward} монет! Серия: ${gameData.earnStats.streakDays} дней`, 'success');
    
    // Проверить достижения
    checkAchievements();
    
    if (gameData.settings.sound) {
        playSound('reward');
    }
    
    saveGame();
}

function watchAd() {
    const now = Date.now();
    const lastAd = gameData.earnStats.lastAd;
    const adReward = 250;
    
    // Проверяем кулдаун (30 минут)
    if (lastAd && (now - lastAd) < 30 * 60 * 1000) {
        const minutesLeft = 30 - Math.floor((now - lastAd) / (60 * 1000));
        showMessage(`Видео будет доступно через ${minutesLeft} минут`, 'warning');
        return;
    }
    
    // Имитация просмотра рекламы
    showMessage("Просмотр рекламы...", 'info');
    
    setTimeout(() => {
        gameData.coins += adReward;
        gameData.earnStats.totalEarned += adReward;
        gameData.earnStats.lastAd = now;
        gameData.stats.adsWatched++;
        
        updateUI();
        updateEarnStats();
        showMessage(`Получено ${adReward} монет за просмотр рекламы!`, 'success');
        
        if (gameData.settings.sound) {
            playSound('reward');
        }
        
        saveGame();
    }, 2000);
}

function claimOfflineIncome() {
    const income = gameData.earnStats.offlineIncome;
    if (income <= 0) {
        showMessage("Оффлайн доход пока не накопился", 'info');
        return;
    }
    
    gameData.coins += income;
    gameData.earnStats.totalEarned += income;
    gameData.earnStats.offlineIncome = 0;
    
    updateUI();
    updateEarnStats();
    showMessage(`Получено ${income} монет оффлайн дохода!`, 'success');
    
    if (gameData.settings.sound) {
        playSound('coins');
    }
    
    saveGame();
}

function calculateOfflineIncome() {
    const now = Date.now();
    const lastPlay = gameData.earnStats.lastPlayTime;
    const minutesPassed = Math.floor((now - lastPlay) / (60 * 1000));
    
    // 10 монет в час = 0.166 монет в минуту
    const income = Math.floor(minutesPassed * 0.166 * gameData.level);
    
    if (income > 0) {
        gameData.earnStats.offlineIncome = income;
        const offlineRewardElement = document.getElementById('offlineReward');
        if (offlineRewardElement) offlineRewardElement.textContent = `Забрать: ${income} монет`;
    }
    
    gameData.earnStats.lastPlayTime = now;
}

function updateEarnStats() {
    const totalEarnedElement = document.getElementById('totalEarned');
    if (totalEarnedElement) totalEarnedElement.textContent = gameData.earnStats.totalEarned;
    
    const totalClicksElement = document.getElementById('totalClicks');
    if (totalClicksElement) totalClicksElement.textContent = gameData.earnStats.totalClicks;
    
    const streakDaysElement = document.getElementById('streakDays');
    if (streakDaysElement) streakDaysElement.textContent = gameData.earnStats.streakDays;
    
    const clickCountElement = document.getElementById('clickCount');
    if (clickCountElement) clickCountElement.textContent = gameData.clickCount;
    
    // Обновляем кулдауны
    updateCooldowns();
}

function updateCooldowns() {
    const now = Date.now();
    
    // Ежедневный бонус
    const dailyCooldown = document.getElementById('dailyCooldown');
    if (dailyCooldown && gameData.earnStats.lastDaily) {
        const hoursLeft = 24 - Math.floor((now - gameData.earnStats.lastDaily) / (60 * 60 * 1000));
        if (hoursLeft > 0) {
            dailyCooldown.textContent = `Доступно через ${hoursLeft}ч`;
            dailyCooldown.style.display = 'block';
        } else {
            dailyCooldown.style.display = 'none';
        }
    }
    
    // Реклама
    const adCooldown = document.getElementById('adCooldown');
    if (adCooldown && gameData.earnStats.lastAd) {
        const minutesLeft = 30 - Math.floor((now - gameData.earnStats.lastAd) / (60 * 1000));
        if (minutesLeft > 0) {
            adCooldown.textContent = `Доступно через ${minutesLeft}м`;
            adCooldown.style.display = 'block';
        } else {
            adCooldown.style.display = 'none';
        }
    }
}

// ============ ДОСТИЖЕНИЯ ============

// Функция для проверки достижений
function checkAchievements() {
    let earnedAchievements = 0;
    const collected = gameData.inventory.length;
    const totalItems = gameData.items.length;
    
    gameData.achievements.forEach(achievement => {
        if (achievement.achieved) return;
        
        let conditionMet = false;
        
        switch(achievement.id) {
            // Коллекция
            case 1: conditionMet = collected >= 1; break;
            case 2: conditionMet = collected >= 10; break;
            case 3: conditionMet = collected >= 25; break;
            case 4: conditionMet = collected >= 40; break;
            case 5: conditionMet = collected >= totalItems; break;
            
            // Монеты
            case 6: conditionMet = gameData.coins >= 1000; break;
            case 7: conditionMet = gameData.coins >= 5000; break;
            case 8: conditionMet = gameData.coins >= 10000; break;
            case 9: conditionMet = gameData.coins >= 50000; break;
            case 10: conditionMet = gameData.coins >= 100000; break;
            
            // Кейсы
            case 11: conditionMet = gameData.stats.casesOpened >= 1; break;
            case 12: conditionMet = gameData.stats.casesOpened >= 10; break;
            case 13: conditionMet = gameData.stats.casesOpened >= 50; break;
            case 14: conditionMet = gameData.stats.casesOpened >= 100; break;
            case 15: conditionMet = gameData.stats.casesOpened >= 500; break;
            
            // Клики
            case 16: conditionMet = gameData.clickCount >= 100; break;
            case 17: conditionMet = gameData.clickCount >= 1000; break;
            case 18: conditionMet = gameData.clickCount >= 5000; break;
            case 19: conditionMet = gameData.clickCount >= 10000; break;
            case 20: conditionMet = gameData.clickCount >= 50000; break;
            
            // Время
            case 21: conditionMet = gameData.playTime >= 60; break;
            case 22: conditionMet = gameData.playTime >= 1440; break;
            case 23: conditionMet = gameData.playTime >= 10080; break;
            case 24: conditionMet = gameData.playTime >= 43200; break;
            case 25: conditionMet = gameData.playTime >= 60000; break;
            
            // Уровни
            case 26: conditionMet = gameData.level >= 5; break;
            case 27: conditionMet = gameData.level >= 10; break;
            case 28: conditionMet = gameData.level >= 20; break;
            case 29: conditionMet = gameData.level >= 30; break;
            case 30: conditionMet = gameData.level >= 50; break;
            
            // Ежедневные
            case 31: conditionMet = gameData.earnStats.streakDays >= 1; break;
            case 32: conditionMet = gameData.earnStats.streakDays >= 7; break;
            case 33: conditionMet = gameData.earnStats.streakDays >= 30; break;
            case 34: conditionMet = gameData.earnStats.streakDays >= 100; break;
            case 35: conditionMet = gameData.earnStats.streakDays >= 365; break;
            
            // Редкость
            case 36: conditionMet = collected >= 1 && gameData.items.some(item => 
                gameData.inventory.includes(item.id) && item.rarity >= 3); break;
            case 37: conditionMet = collected >= 1 && gameData.items.some(item => 
                gameData.inventory.includes(item.id) && item.rarity >= 4); break;
            case 38: conditionMet = collected >= 1 && gameData.items.some(item => 
                gameData.inventory.includes(item.id) && item.rarity >= 5); break;
            case 39: conditionMet = gameData.items.filter(item => item.rarity === 3)
                .every(item => gameData.inventory.includes(item.id)); break;
            case 40: conditionMet = gameData.items.filter(item => item.rarity === 5)
                .every(item => gameData.inventory.includes(item.id)); break;
        }
        
        if (conditionMet) {
            achievement.achieved = true;
            earnedAchievements++;
            
            // Выдать награду
            gameData.coins += achievement.reward;
            gameData.earnStats.totalEarned += achievement.reward;
            
            // Показать уведомление
            showAchievementNotification(achievement);
        }
    });
    
    if (earnedAchievements > 0) {
        updateUI();
        updateAchievementsTab();
        saveGame();
    }
}

// Показать уведомление о достижении
function showAchievementNotification(achievement) {
    const notification = document.createElement('div');
    notification.className = 'achievement-notification';
    notification.innerHTML = `
        <div class="achievement-icon">🏆</div>
        <div class="achievement-content">
            <div class="achievement-title">Достижение разблокировано!</div>
            <div class="achievement-name">${achievement.name}</div>
            <div class="achievement-desc">${achievement.description}</div>
            <div class="achievement-reward">+${achievement.reward} монет</div>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Анимация появления
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Удалить через 5 секунд
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// Обновить вкладку достижений
function updateAchievementsTab() {
    const achievementsGrid = document.getElementById('achievementsGrid');
    if (!achievementsGrid) return;
    
    achievementsGrid.innerHTML = '';
    
    const categories = [...new Set(gameData.achievements.map(a => a.category))];
    
    categories.forEach(category => {
        // Заголовок категории
        const categoryTitle = document.createElement('h3');
        categoryTitle.className = 'achievement-category';
        categoryTitle.textContent = getCategoryName(category);
        achievementsGrid.appendChild(categoryTitle);
        
        // Достижения категории
        gameData.achievements
            .filter(a => a.category === category)
            .forEach(achievement => {
                const achievementDiv = document.createElement('div');
                achievementDiv.className = `achievement-item ${achievement.achieved ? 'achieved' : 'locked'}`;
                achievementDiv.innerHTML = `
                    <div class="achievement-icon">${achievement.achieved ? '🏆' : '🔒'}</div>
                    <div class="achievement-info">
                        <div class="achievement-name">${achievement.name}</div>
                        <div class="achievement-desc">${achievement.description}</div>
                        <div class="achievement-reward">Награда: ${achievement.reward} монет</div>
                    </div>
                    <div class="achievement-status">
                        ${achievement.achieved ? 
                            '<span style="color:#38b000"><i class="fas fa-check"></i> Получено</span>' : 
                            '<span style="color:#6c757d"><i class="fas fa-lock"></i> Заблокировано</span>'}
                    </div>
                `;
                achievementsGrid.appendChild(achievementDiv);
            });
    });
}

// Получить название категории
function getCategoryName(category) {
    const names = {
        'collection': 'Коллекция',
        'coins': 'Монеты',
        'cases': 'Кейсы',
        'clicks': 'Клики',
        'time': 'Время игры',
        'level': 'Уровни',
        'daily': 'Ежедневные',
        'rarity': 'Редкость'
    };
    return names[category] || category;
}

// Обновить прогресс достижений
function updateAchievementsProgress() {
    const achieved = gameData.achievements.filter(a => a.achieved).length;
    const total = gameData.achievements.length;
    const progress = (achieved / total) * 100;
    
    if (document.getElementById('achievedCount')) {
        document.getElementById('achievedCount').textContent = achieved;
        const achievementsProgress = document.getElementById('achievementsProgress');
        if (achievementsProgress) achievementsProgress.style.width = progress + '%';
        
        // Общая сумма наград
        const totalRewards = gameData.achievements
            .filter(a => a.achieved)
            .reduce((sum, a) => sum + a.reward, 0);
        
        const totalRewardsElement = document.getElementById('totalRewards');
        if (totalRewardsElement) totalRewardsElement.textContent = totalRewards + ' монет';
    }
}

// ============ НАСТРОЙКИ ============

function changeLanguage(lang) {
    gameData.settings.language = lang;
    showMessage(lang === 'ru' ? 'Язык изменён на русский' : 'Language changed to English', 'success');
    saveGame();
}

function toggleSound(enabled) {
    gameData.settings.sound = enabled;
    showMessage(enabled ? 'Звуки включены' : 'Звуки выключены', 'info');
    saveGame();
}

function toggleTheme(enabled) {
    gameData.settings.darkTheme = enabled;
    document.body.classList.toggle('dark-theme', enabled);
    showMessage(enabled ? 'Тёмная тема включена' : 'Тёмная тема выключена', 'info');
    saveGame();
}

function toggleAutosave(enabled) {
    gameData.settings.autosave = enabled;
    showMessage(enabled ? 'Авто-сохранение включено' : 'Авто-сохранение выключено', 'info');
    saveGame();
}

// Сброс игры
function resetGame() {
    if (confirm('Вы уверены? Весь прогресс будет удален!')) {
        localStorage.removeItem('collectorSimulatorSave');
        
        // Сброс данных
        gameData.coins = 1000;
        gameData.level = 1;
        gameData.inventory = [];
        gameData.selectedCase = null;
        gameData.playTime = 0;
        gameData.clickCount = 0;
        
        gameData.earnStats = {
            totalEarned: 0,
            totalClicks: 0,
            streakDays: 0,
            lastDaily: null,
            lastAd: null,
            lastGame: null,
            lastPlayTime: Date.now(),
            offlineIncome: 0
        };
        
        gameData.stats = {
            casesOpened: 0,
            dailyClaims: 0,
            adsWatched: 0,
            totalPlayTime: 0
        };
        
        // Сброс достижений
        gameData.achievements.forEach(achievement => {
            achievement.achieved = false;
        });
        
        updateUI();
        updateCollection();
        updateEarnStats();
        updateAchievementsTab();
        showMessage('Игра сброшена!', 'success');
    }
}


// Экспорт сохранения
function exportSave() {
    const saveData = {
        coins: gameData.coins,
        level: gameData.level,
        inventory: gameData.inventory,
        settings: gameData.settings,
        earnStats: gameData.earnStats,
        playTime: gameData.playTime,
        clickCount: gameData.clickCount,
        stats: gameData.stats,
        achievements: gameData.achievements,
        lastSave: Date.now(),
        version: '1.3.0'
    };
    
    const dataStr = JSON.stringify(saveData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = 'collector_save.json';
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    showMessage('Сохранение экспортировано!', 'success');
}

// ============ СОХРАНЕНИЕ И ЗАГРУЗКА ============

// Сохранение игры
function saveGame() {
    const saveData = {
        coins: gameData.coins,
        level: gameData.level,
        inventory: gameData.inventory,
        settings: gameData.settings,
        earnStats: gameData.earnStats,
        playTime: gameData.playTime,
        clickCount: gameData.clickCount,
        stats: gameData.stats,
        achievements: gameData.achievements,
        lastSave: Date.now(),
        version: '1.3.0'
    };
    
    localStorage.setItem('collectorSimulatorSave', JSON.stringify(saveData));
}

// Загрузка игры
function loadGame() {
    const saveData = localStorage.getItem('collectorSimulatorSave');
    
    if (saveData) {
        try {
            const saved = JSON.parse(saveData);
            
            // Проверяем версию сохранения
            if (saved.version === '1.3.0') {
                gameData.coins = saved.coins || 1000;
                gameData.level = saved.level || 1;
                gameData.inventory = saved.inventory || [];
                gameData.settings = saved.settings || gameData.settings;
                gameData.earnStats = saved.earnStats || gameData.earnStats;
                gameData.playTime = saved.playTime || 0;
                gameData.clickCount = saved.clickCount || 0;
                gameData.stats = saved.stats || gameData.stats;
                gameData.achievements = saved.achievements || gameData.achievements;
                
                // Обновляем время последней игры
                if (saved.lastSave) {
                    const minutesPassed = Math.floor((Date.now() - saved.lastSave) / (60 * 1000));
                    gameData.playTime += minutesPassed;
                }
            } else if (saved.version === '1.2.0') {
                // Миграция с версии 1.2.0
                gameData.coins = saved.coins || 1000;
                gameData.level = saved.level || 1;
                gameData.inventory = saved.inventory || [];
                gameData.settings = saved.settings || gameData.settings;
                gameData.earnStats = saved.earnStats || gameData.earnStats;
                gameData.playTime = saved.playTime || 0;
                gameData.clickCount = saved.clickCount || 0;
                
                // Инициализируем новые поля
                gameData.stats = {
                    casesOpened: 0,
                    dailyClaims: saved.earnStats?.streakDays || 0,
                    adsWatched: 0,
                    totalPlayTime: saved.playTime || 0
                };
                
                // Обновляем время последней игры
                if (saved.lastSave) {
                    const minutesPassed = Math.floor((Date.now() - saved.lastSave) / (60 * 1000));
                    gameData.playTime += minutesPassed;
                }
            } else {
                // Для более старых версий
                gameData.coins = saved.coins || 1000;
                gameData.level = saved.level || 1;
                gameData.inventory = saved.inventory || [];
                gameData.settings = saved.settings || gameData.settings;
                gameData.earnStats = saved.earnStats || gameData.earnStats;
                gameData.playTime = saved.playTime || 0;
                gameData.clickCount = saved.clickCount || 0;
                
                gameData.stats = {
                    casesOpened: 0,
                    dailyClaims: saved.earnStats?.streakDays || 0,
                    adsWatched: 0,
                    totalPlayTime: saved.playTime || 0
                };
            }
        } catch (e) {
            console.error('Ошибка загрузки сохранения:', e);
        }
    }
}

// ============ ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ============

function showMessage(text, type) {
    // Создаем элемент сообщения
    const message = document.createElement('div');
    message.textContent = text;
    message.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        padding: 15px 25px;
        border-radius: 10px;
        color: white;
        font-weight: bold;
        z-index: 1000;
        animation: slideDown 0.3s ease-out;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
    `;
    
    // Цвет в зависимости от типа
    if (type === 'success') message.style.background = '#38b000';
    else if (type === 'error') message.style.background = '#ef233c';
    else if (type === 'warning') message.style.background = '#ff9e00';
    else message.style.background = '#4361ee';
    
    document.body.appendChild(message);
    
    // Удаляем через 3 секунды
    setTimeout(() => {
        message.style.animation = 'slideUp 0.3s ease-out';
        setTimeout(() => message.remove(), 300);
    }, 3000);
    
    // Добавляем CSS анимации
    if (!document.getElementById('messageAnimations')) {
        const style = document.createElement('style');
        style.id = 'messageAnimations';
        style.textContent = `
            @keyframes slideDown {
                from { transform: translateX(-50%) translateY(-100%); opacity: 0; }
                to { transform: translateX(-50%) translateY(0); opacity: 1; }
            }
            @keyframes slideUp {
                from { transform: translateX(-50%) translateY(0); opacity: 1; }
                to { transform: translateX(-50%) translateY(-100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
}

function playSound(type) {
    // Простая имитация звуков
    if (!gameData.settings.sound) return;
    
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        if (type === 'click') {
            oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
            oscillator.start();
            oscillator.stop(audioContext.currentTime + 0.1);
        } else if (type === 'coins') {
            oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5
            oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1); // E5
            oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.2); // G5
            gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
            oscillator.start();
            oscillator.stop(audioContext.currentTime + 0.3);
        } else if (type === 'reward') {
            oscillator.frequency.setValueAtTime(1046.50, audioContext.currentTime); // C6
            oscillator.frequency.setValueAtTime(1318.51, audioContext.currentTime + 0.1); // E6
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
            oscillator.start();
            oscillator.stop(audioContext.currentTime + 0.2);
        }
    } catch (e) {
        // Аудио не поддерживается
    }
}

function startPlayTimeCounter() {
    setInterval(() => {
        gameData.playTime++;
        if (gameData.playTime % 60 === 0) { // Каждый час
            updateUI();
            if (gameData.settings.autosave) {
                saveGame();
            }
        }
    }, 60000); // Каждую минуту
}

// ============ ЗАПУСК ИГРЫ ============

// Запуск игры при загрузке страницы
window.onload = initGame;

// Экспорт функций для глобального доступа
window.gameData = gameData;
window.showScreen = showScreen;
window.selectCase = selectCase;
window.openCase = openCase;
window.clickCoin = clickCoin;
window.claimDailyBonus = claimDailyBonus;
window.watchAd = watchAd;
window.claimOfflineIncome = claimOfflineIncome;
window.changeLanguage = changeLanguage;
window.toggleSound = toggleSound;
window.toggleTheme = toggleTheme;
window.toggleAutosave = toggleAutosave;
window.resetGame = resetGame;
window.exportSave = exportSave;
window.filterCollection = filterCollection;
window.updateAchievementsProgress = updateAchievementsProgress;
window.updateAchievementsTab = updateAchievementsTab;