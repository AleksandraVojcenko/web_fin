// Главный файл приложения
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Инициализация Умного портфолио...');
    
    // Загружаем модули в правильном порядке
    loadScript('./js/modules/data.js', function() {
        loadScript('./js/modules/storage.js', function() {
            loadScript('./js/modules/render.js', function() {
                loadScript('./js/modules/filters.js', function() {
                    // Инициализируем приложение
                    initializeApp();
                });
            });
        });
    });
});

// Функция загрузки скриптов по порядку
function loadScript(src, callback) {
    const script = document.createElement('script');
    script.src = src;
    script.onload = callback;
    script.onerror = function() {
        console.error('Ошибка загрузки скрипта:', src);
        callback();
    };
    document.head.appendChild(script);
}

// Инициализация приложения
function initializeApp() {
    // Инициализация рендеринга
    if (window.initRender) {
        window.initRender();
    }
    
    // Инициализация фильтров
    if (window.initFilters) {
        window.initFilters();
    }
    
    // Показываем уведомление о загрузке
    setTimeout(() => {
        if (window.showNotification) {
            window.showNotification('Портфолио успешно загружено!', 'success');
        }
    }, 1000);
    
    console.log('✅ Приложение успешно инициализировано');
}

// Простая функция уведомлений
window.showNotification = function(message, type = 'info') {
    console.log(`[${type.toUpperCase()}] ${message}`);
    
    // Создаем простое уведомление
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 3000);
    // Управление скроллом для предотвращения наложения
function setupScrollManagement() {
    const filtersSection = document.querySelector('.filters-section');
    const projectsInfo = document.querySelector('.projects-info');
    
    if (!filtersSection || !projectsInfo) return;
    
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const filtersHeight = filtersSection.offsetHeight;
        
        // Компактный режим для фильтров при скролле
        if (scrollTop > 100) {
            filtersSection.classList.add('compact');
        } else {
            filtersSection.classList.remove('compact');
        }
        
        // Обновляем top для projects-info чтобы он был под фильтрами
        if (scrollTop > filtersHeight) {
            projectsInfo.style.top = '0';
        } else {
            projectsInfo.style.top = 'auto';
        }
        
        lastScrollTop = scrollTop;
    });
}

// Вызовите эту функцию в initializeApp()
function initializeApp() {
    // Инициализация рендеринга
    if (window.initRender) {
        window.initRender();
    }
    
    // Инициализация фильтров
    if (window.initFilters) {
        window.initFilters();
    }
    
    // Настройка управления скроллом
    setupScrollManagement();
    
    // Показываем уведомление о загрузке
    setTimeout(() => {
        if (window.showNotification) {
            window.showNotification('Портфолио успешно загружено!', 'success');
        }
    }, 1000);
    
    console.log('✅ Приложение успешно инициализировано');
}
};