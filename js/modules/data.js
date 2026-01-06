// Данные проектов
const projectsData = [
    {
        id: 1,
        title: "Интернет-магазин электроники",
        description: "Полнофункциональный интернет-магазин с корзиной товаров, системой фильтрации и формой заказа. Реализована валидация форм и адаптивный дизайн.",
        image: "./images/projects/project1.jpg",
        technologies: ["HTML", "CSS", "JavaScript", "LocalStorage"],
        difficulty: "intermediate",
        demoLink: "./demos/project1.html",
        githubLink: "https://github.com/example-user/ecommerce-store",
        year: 2024,
        featured: true
    },
    {
        id: 2,
        title: "React Task Manager",
        description: "Приложение для управления задачами с возможностью создания, редактирования, удаления и фильтрации задач. Использованы React Hooks и Context API.",
        image: "./images/projects/project2.jpg",
        technologies: ["React", "JavaScript", "CSS Modules", "Context API"],
        difficulty: "intermediate",
        demoLink: "./demos/project2.html",
        githubLink: "https://github.com/example-user/react-task-manager",
        year: 2024,
        featured: true
    },
    {
        id: 3,
        title: "Веб-приложение для учета финансов",
        description: "SPA для контроля личных финансов с построением графиков, категоризацией расходов и установкой бюджетов. Интеграция с Chart.js для визуализации данных.",
        image: "./images/projects/project3.jpg",
        technologies: ["Vue.js", "Chart.js", "CSS", "REST API"],
        difficulty: "advanced",
        demoLink: "./demos/project3.html",
        githubLink: "https://github.com/example-user/finance-tracker",
        year: 2023,
        featured: false
    },
    {
        id: 4,
        title: "Портфолио фотографа",
        description: "Элегантный и минималистичный сайт-портфолио для фотографа с галереей работ, системой фильтрации по категориям и контактной формой.",
        image: "./images/projects/project4.jpg",
        technologies: ["HTML", "CSS", "JavaScript", "Lightbox"],
        difficulty: "beginner",
        demoLink: "./demos/project4.html",
        githubLink: "https://github.com/example-user/photography-portfolio",
        year: 2023,
        featured: false
    },
    {
        id: 5,
        title: "Angular News Dashboard",
        description: "Дашборд для агрегации новостей из различных источников с возможностью поиска, сохранения избранного и настройки персональной ленты.",
        image: "./images/projects/project5.jpg",
        technologies: ["Angular", "TypeScript", "RxJS", "News API"],
        difficulty: "advanced",
        demoLink: "./demos/project1.html", // Можно переиспользовать
        githubLink: "https://github.com/example-user/news-dashboard",
        year: 2024,
        featured: true
    },
    {
        id: 6,
        title: "Адаптивный лендинг",
        description: "Современный лендинг для IT-компании с анимациями, параллакс эффектами и оптимизированной производительностью. Полностью адаптивный дизайн.",
        image: "./images/projects/project6.jpg",
        technologies: ["HTML", "CSS", "JavaScript", "GSAP"],
        difficulty: "beginner",
        demoLink: "./demos/project2.html", // Можно переиспользовать
        githubLink: "https://github.com/example-user/landing-page",
        year: 2023,
        featured: false
    }
];