// Ключи для LocalStorage
const STORAGE_KEYS = {
    FILTERS: 'portfolioFilters',
    THEME: 'portfolioTheme',
    VIEW_MODE: 'portfolioViewMode'
};

// Сохранить данные в LocalStorage
function saveToStorage(key, data) {
    try {
        const serializedData = JSON.stringify(data);
        localStorage.setItem(key, serializedData);
        return true;
    } catch (error) {
        console.error('Ошибка сохранения в LocalStorage:', error);
        return false;
    }
}

// Получить данные из LocalStorage
function getFromStorage(key) {
    try {
        const serializedData = localStorage.getItem(key);
        if (serializedData === null) {
            return null;
        }
        return JSON.parse(serializedData);
    } catch (error) {
        console.error('Ошибка чтения из LocalStorage:', error);
        return null;
    }
}

// Удалить данные из LocalStorage
function removeFromStorage(key) {
    try {
        localStorage.removeItem(key);
        return true;
    } catch (error) {
        console.error('Ошибка удаления из LocalStorage:', error);
        return false;
    }
}

// Сохранить фильтры
function saveFilters(filters) {
    return saveToStorage(STORAGE_KEYS.FILTERS, filters);
}

// Получить сохраненные фильтры
function getFilters() {
    return getFromStorage(STORAGE_KEYS.FILTERS);
}

// Экспортируем функции
window.saveToStorage = saveToStorage;
window.getFromStorage = getFromStorage;
window.removeFromStorage = removeFromStorage;
window.saveFilters = saveFilters;
window.getFilters = getFilters;