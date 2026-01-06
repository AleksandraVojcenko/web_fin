// Текущие фильтры
let currentFilters = {
    technologies: [],
    difficulty: 'all'
};

// Инициализация фильтров
function initFilters() {
    loadSavedFilters();
    renderFilterControls();
    applyFilters();
}

// Загрузка сохраненных фильтров
function loadSavedFilters() {
    const savedFilters = window.getFilters ? window.getFilters() : null;
    if (savedFilters) {
        currentFilters = { ...currentFilters, ...savedFilters };
    }
}

// Рендеринг элементов управления фильтрами
function renderFilterControls() {
    const filtersContainer = document.getElementById('filters');
    if (!filtersContainer) return;
    
    const technologies = window.getAllTechnologies ? window.getAllTechnologies() : [];
    const difficultyLevels = window.getDifficultyLevels ? window.getDifficultyLevels() : [];
    
    filtersContainer.innerHTML = `
        <div class="filters__header">
            <h2 class="filters__title">Фильтры проектов</h2>
        </div>
        
        <div class="filter-group">
            <div class="filter-group__header">
                <h3 class="filter-group__title">Технологии</h3>
                <button class="filter-group__clear" onclick="window.filters.clearTechnologies()">
                    Очистить
                </button>
            </div>
            <div class="technologies-filter">
                ${technologies.map(tech => `
                    <button class="technology-btn ${currentFilters.technologies.includes(tech) ? 'active' : ''}" 
                            data-technology="${tech}"
                            onclick="window.filters.toggleTechnology('${tech}')">
                        ${tech}
                    </button>
                `).join('')}
            </div>
        </div>
        
        <div class="filter-group">
            <div class="filter-group__header">
                <h3 class="filter-group__title">Сложность</h3>
                <button class="filter-group__clear" onclick="window.filters.clearDifficulty()">
                    Очистить
                </button>
            </div>
            <div class="difficulty-filter">
                ${difficultyLevels.map(level => `
                    <label class="difficulty-option">
                        <input type="radio" 
                               name="difficulty" 
                               value="${level.value}" 
                               ${currentFilters.difficulty === level.value ? 'checked' : ''}
                               onchange="window.filters.setDifficulty('${level.value}')">
                        <span class="difficulty-label">${level.label}</span>
                    </label>
                `).join('')}
            </div>
        </div>
        
        <div class="filters__actions">
            <button class="reset-btn" onclick="window.filters.resetFilters()">
                Сбросить все фильтры
            </button>
        </div>
    `;
}

// Переключение технологии
function toggleTechnology(technology) {
    const index = currentFilters.technologies.indexOf(technology);
    
    if (index > -1) {
        currentFilters.technologies.splice(index, 1);
    } else {
        currentFilters.technologies.push(technology);
    }
    
    if (window.saveFilters) window.saveFilters(currentFilters);
    renderFilterControls();
    applyFilters();
}

// Установка сложности
function setDifficulty(difficulty) {
    currentFilters.difficulty = difficulty;
    if (window.saveFilters) window.saveFilters(currentFilters);
    applyFilters();
}

// Очистка технологий
function clearTechnologies() {
    currentFilters.technologies = [];
    if (window.saveFilters) window.saveFilters(currentFilters);
    renderFilterControls();
    applyFilters();
}

// Очистка сложности
function clearDifficulty() {
    currentFilters.difficulty = 'all';
    if (window.saveFilters) window.saveFilters(currentFilters);
    renderFilterControls();
    applyFilters();
}

// Сброс всех фильтров
function resetFilters() {
    currentFilters = {
        technologies: [],
        difficulty: 'all'
    };
    
    if (window.saveFilters) window.saveFilters(currentFilters);
    renderFilterControls();
    applyFilters();
}

// Применение фильтров
function applyFilters() {
    let filteredProjects = window.getAllProjects ? window.getAllProjects() : [];
    
    // Фильтрация по технологиям
    if (currentFilters.technologies.length > 0) {
        filteredProjects = filteredProjects.filter(project =>
            currentFilters.technologies.every(tech =>
                project.technologies.includes(tech)
            )
        );
    }
    
    // Фильтрация по сложности
    if (currentFilters.difficulty !== 'all') {
        filteredProjects = filteredProjects.filter(project =>
            project.difficulty === currentFilters.difficulty
        );
    }
    
    // Рендеринг отфильтрованных проектов
    if (window.renderProjects) {
        window.renderProjects(filteredProjects);
    }
}

// Получение текущих фильтров
function getCurrentFilters() {
    return { ...currentFilters };
}

// Установка фильтров
function setFilters(filters) {
    if (filters.technologies) {
        currentFilters.technologies = filters.technologies;
    }
    if (filters.difficulty) {
        currentFilters.difficulty = filters.difficulty;
    }
    if (window.saveFilters) window.saveFilters(currentFilters);
    renderFilterControls();
    applyFilters();
}

// Экспортируем функции
window.initFilters = initFilters;
window.applyFilters = applyFilters;

// Глобальный объект фильтров
window.filters = {
    toggleTechnology,
    setDifficulty,
    clearTechnologies,
    clearDifficulty,
    resetFilters,
    getCurrentFilters,
    setFilters,
    init: initFilters
};