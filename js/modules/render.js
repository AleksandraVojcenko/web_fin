// Рендеринг проектов
function renderProjects(projects) {
    const projectsGrid = document.getElementById('projectsGrid');
    const noProjects = document.getElementById('noProjects');
    const showingCount = document.getElementById('showingCount');
    const totalCount = document.getElementById('totalCount');
    
    // Обновляем счетчики
    if (showingCount) showingCount.textContent = projects.length;
    if (totalCount) totalCount.textContent = window.getAllProjects ? window.getAllProjects().length : 0;
    
    // Показываем/скрываем сообщение "нет проектов"
    if (projects.length === 0) {
        if (projectsGrid) projectsGrid.style.display = 'none';
        if (noProjects) noProjects.style.display = 'block';
        return;
    } else {
        if (projectsGrid) projectsGrid.style.display = 'grid';
        if (noProjects) noProjects.style.display = 'none';
    }
    
    // Создаем HTML для проектов
    const projectsHTML = projects.map(project => createProjectCard(project)).join('');
    
    if (projectsGrid) {
        // Анимация исчезновения старых карточек
        const oldCards = projectsGrid.querySelectorAll('.project-card');
        oldCards.forEach(card => {
            card.classList.add('fade-out');
        });
        
        // Ждем окончания анимации и обновляем контент
        setTimeout(() => {
            projectsGrid.innerHTML = projectsHTML;
        }, 300);
    }
}

// Создание карточки проекта
function createProjectCard(project) {
    const difficultyLabels = {
        'beginner': 'Новичок',
        'intermediate': 'Средний',
        'advanced': 'Сложный'
    };
    
    const difficultyClasses = {
        'beginner': 'difficulty-beginner',
        'intermediate': 'difficulty-intermediate',
        'advanced': 'difficulty-advanced'
    };
    
    return `
        <article class="project-card" data-project-id="${project.id}">
            <div class="project-card__image-container">
                <img src="${project.image}" 
                     alt="${project.title}" 
                     class="project-card__image"
                     onerror="this.src='./images/projects/placeholder.jpg'">
                <div class="project-card__badges">
                    <span class="project-card__difficulty ${difficultyClasses[project.difficulty]}">
                        ${difficultyLabels[project.difficulty]}
                    </span>
                    ${project.featured ? '<span class="project-card__featured">⭐</span>' : ''}
                </div>
            </div>
            
            <div class="project-card__content">
                <div class="project-card__header">
                    <h3 class="project-card__title">${project.title}</h3>
                    <p class="project-card__description">${project.description}</p>
                </div>
                
                <div class="project-card__technologies">
                    ${project.technologies.map(tech => `
                        <span class="technology-tag">${tech}</span>
                    `).join('')}
                </div>
                
                <div class="project-card__meta">
                    <span class="project-card__year">${project.year}</span>
                    <div class="project-card__links">
                        <a href="${project.demoLink}" 
                           class="project-link" 
                           target="_blank" 
                           rel="noopener noreferrer">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z"/>
                            </svg>
                            Демо
                        </a>
                        <a href="${project.githubLink}" 
                           class="project-link project-link--secondary" 
                           target="_blank" 
                           rel="noopener noreferrer">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12,2A10,10 0 0,0 2,12C2,16.42 4.87,20.17 8.84,21.5C9.34,21.58 9.5,21.27 9.5,21C9.5,20.77 9.5,20.14 9.5,19.31C6.73,19.91 6.14,17.97 6.14,17.97C5.68,16.81 5.03,16.5 5.03,16.5C4.12,15.88 5.1,15.9 5.1,15.9C6.1,15.97 6.63,16.93 6.63,16.93C7.5,18.45 8.97,18 9.54,17.76C9.63,17.11 9.89,16.67 10.17,16.42C7.95,16.17 5.62,15.31 5.62,11.5C5.62,10.39 6,9.5 6.65,8.79C6.55,8.54 6.2,7.5 6.75,6.15C6.75,6.15 7.59,5.88 9.5,7.17C10.29,6.95 11.15,6.84 12,6.84C12.85,6.84 13.71,6.95 14.5,7.17C16.41,5.88 17.25,6.15 17.25,6.15C17.8,7.5 17.45,8.54 17.35,8.79C18,9.5 18.38,10.39 18.38,11.5C18.38,15.32 16.04,16.16 13.81,16.41C14.17,16.72 14.5,17.33 14.5,18.26C14.5,19.6 14.5,20.68 14.5,21C14.5,21.27 14.66,21.59 15.17,21.5C19.14,20.16 22,16.42 22,12A10,10 0 0,0 12,2Z"/>
                            </svg>
                            GitHub
                        </a>
                    </div>
                </div>
            </div>
        </article>
    `;
}

// Обновление статистики в хедере
function updateHeaderStats() {
    const stats = window.getStats ? window.getStats() : { totalProjects: 0, totalTechnologies: 0 };
    const projectsCount = document.getElementById('projectsCount');
    const technologiesCount = document.getElementById('technologiesCount');
    
    if (projectsCount) {
        projectsCount.textContent = stats.totalProjects;
    }
    
    if (technologiesCount) {
        technologiesCount.textContent = stats.totalTechnologies;
    }
}

// Инициализация рендеринга
function initRender() {
    updateHeaderStats();
    const allProjects = window.getAllProjects ? window.getAllProjects() : [];
    renderProjects(allProjects);
}

// Экспортируем функции
window.renderProjects = renderProjects;
window.updateHeaderStats = updateHeaderStats;
window.initRender = initRender;