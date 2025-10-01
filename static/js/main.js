// Кулинарная книга - JavaScript

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Добавляем анимации при скролле
    setupScrollAnimations();

    // Настраиваем поиск рецептов
    setupRecipeSearch();

    // Инициализируем чекбоксы ингредиентов
    setupIngredientChecks();

    // Настраиваем навигацию
    setupNavigation();

    // Добавляем обработчики для мобильного меню
    setupMobileMenu();

    console.log('🍳 Кулинарная книга загружена успешно!');
}

// Анимации при скролле
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    // Наблюдаем за карточками рецептов
    document.querySelectorAll('.recipe-card, .feature-card, .about-feature').forEach(card => {
        observer.observe(card);
    });
}

// Поиск рецептов
function setupRecipeSearch() {
    const searchInput = document.querySelector('.search-input');
    if (!searchInput) return;

    let searchTimeout;

    searchInput.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            const searchTerm = this.value.toLowerCase();
            filterRecipeCards(searchTerm);
        }, 300);
    });
}

function filterRecipeCards(searchTerm) {
    const recipeCards = document.querySelectorAll('.recipe-card');
    let visibleCount = 0;

    recipeCards.forEach(card => {
        const title = card.querySelector('.recipe-card-title');
        if (title) {
            const titleText = title.textContent.toLowerCase();
            if (titleText.includes(searchTerm)) {
                card.style.display = 'block';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        }
    });

    // Обновляем счетчик
    updateRecipeCount(visibleCount);
}

function updateRecipeCount(count) {
    const countElement = document.querySelector('.recipes-count strong');
    if (countElement) {
        countElement.textContent = count;
    }
}

// Чекбоксы ингредиентов
function setupIngredientChecks() {
    const checkboxes = document.querySelectorAll('.ingredient-checkbox input[type="checkbox"]');

    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const item = this.closest('.ingredient-item');
            if (this.checked) {
                item.classList.add('checked');
                playCheckSound();
            } else {
                item.classList.remove('checked');
            }

            updateProgress();
        });
    });
}

function playCheckSound() {
    // Создаем короткий звуковой эффект
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.1);

    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
}

function updateProgress() {
    const totalIngredients = document.querySelectorAll('.ingredient-checkbox input[type="checkbox"]').length;
    const checkedIngredients = document.querySelectorAll('.ingredient-checkbox input[type="checkbox"]:checked').length;

    if (totalIngredients > 0) {
        const progress = Math.round((checkedIngredients / totalIngredients) * 100);

        // Можно добавить индикатор прогресса
        if (progress === 100) {
            showNotification('🎉 Все ингредиенты готовы!', 'success');
        }
    }
}

// Навигация
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Обновляем активную ссылку
            navLinks.forEach(nl => nl.classList.remove('active'));
            this.classList.add('active');

            // Сохраняем в localStorage для восстановления состояния
            localStorage.setItem('activeNavLink', this.getAttribute('href'));
        });
    });

    // Восстанавливаем активную ссылку
    const savedLink = localStorage.getItem('activeNavLink');
    if (savedLink) {
        const activeLink = document.querySelector(`[href="${savedLink}"]`);
        if (activeLink) {
            navLinks.forEach(nl => nl.classList.remove('active'));
            activeLink.classList.add('active');
        }
    }
}

// Мобильное меню
function setupMobileMenu() {
    const navbar = document.querySelector('.navbar');
    let isMenuOpen = false;

    // Создаем кнопку меню для мобильных устройств
    if (window.innerWidth <= 768) {
        const menuButton = document.createElement('button');
        menuButton.innerHTML = '<i class="fas fa-bars"></i>';
        menuButton.className = 'mobile-menu-btn';
        menuButton.addEventListener('click', toggleMobileMenu);

        navbar.querySelector('.container').appendChild(menuButton);
    }
}

function toggleMobileMenu() {
    const navList = document.querySelector('.navbar-nav');
    navList.classList.toggle('mobile-active');
}

// Уведомления
function showNotification(message, type = 'info') {
    // Удаляем существующие уведомления
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());

    // Создаем новое уведомление
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;

    // Добавляем стили для уведомления
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#3498db'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 10px;
        animation: slideInRight 0.3s ease-out;
        max-width: 300px;
    `;

    // Добавляем обработчик закрытия
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 18px;
        cursor: pointer;
        padding: 0;
        margin-left: 10px;
    `;

    closeBtn.addEventListener('click', () => notification.remove());

    // Добавляем в DOM
    document.body.appendChild(notification);

    // Автоматически убираем через 4 секунды
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease-in';
            setTimeout(() => notification.remove(), 300);
        }
    }, 4000);
}

// Утилиты для работы с localStorage
function saveToStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        console.warn('Не удалось сохранить в localStorage:', e);
    }
}

function loadFromStorage(key, defaultValue = null) {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : defaultValue;
    } catch (e) {
        console.warn('Не удалось загрузить из localStorage:', e);
        return defaultValue;
    }
}

// Функции для работы с рецептами
function favoriteRecipe(recipeId) {
    const favorites = loadFromStorage('favoriteRecipes', []);

    if (!favorites.includes(recipeId)) {
        favorites.push(recipeId);
        saveToStorage('favoriteRecipes', favorites);
        showNotification('Рецепт добавлен в избранное! ⭐', 'success');
    } else {
        const index = favorites.indexOf(recipeId);
        favorites.splice(index, 1);
        saveToStorage('favoriteRecipes', favorites);
        showNotification('Рецепт удален из избранного', 'info');
    }

    updateFavoriteButtons();
}

function updateFavoriteButtons() {
    const favorites = loadFromStorage('favoriteRecipes', []);
    const favoriteButtons = document.querySelectorAll('[data-recipe-id]');

    favoriteButtons.forEach(button => {
        const recipeId = parseInt(button.dataset.recipeId);
        const isFavorite = favorites.includes(recipeId);

        if (isFavorite) {
            button.classList.add('favorited');
            button.innerHTML = '<i class="fas fa-heart"></i> В избранном';
        } else {
            button.classList.remove('favorited');
            button.innerHTML = '<i class="far fa-heart"></i> В избранное';
        }
    });
}

// Поделиться рецептом
function shareRecipe(title, text, url) {
    if (navigator.share) {
        navigator.share({
            title: title,
            text: text,
            url: url
        }).catch(err => console.log('Ошибка при попытке поделиться:', err));
    } else {
        // Fallback - копируем ссылку в буфер обмена
        navigator.clipboard.writeText(url).then(() => {
            showNotification('Ссылка скопирована в буфер обмена! 📋', 'success');
        }).catch(() => {
            showNotification('Не удалось скопировать ссылку', 'error');
        });
    }
}

// Функции для работы с таймером (если нужны в других местах)
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
}

// Отслеживание производительности
function trackPageLoad() {
    window.addEventListener('load', function() {
        const loadTime = performance.now();
        console.log(`📊 Страница загружена за ${Math.round(loadTime)}мс`);

        // Можно отправить метрики на сервер
        if (loadTime > 3000) {
            console.warn('⚠️ Медленная загрузка страницы');
        }
    });
}

// Обработка ошибок JavaScript
window.addEventListener('error', function(e) {
    console.error('JavaScript ошибка:', e.error);

    // В продакшене можно отправлять ошибки на сервер
    if (process.env.NODE_ENV === 'production') {
        // sendErrorToServer(e.error);
    }
});

// Инициализируем отслеживание
trackPageLoad();

// Добавляем CSS анимации через JavaScript
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }

    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }

    .mobile-menu-btn {
        display: none;
        background: rgba(255,255,255,0.2);
        border: none;
        color: white;
        padding: 10px;
        border-radius: 5px;
        cursor: pointer;
        font-size: 18px;
    }

    @media (max-width: 768px) {
        .mobile-menu-btn {
            display: block;
        }

        .navbar-nav {
            display: none;
            width: 100%;
            flex-direction: column;
            margin-top: 15px;
        }

        .navbar-nav.mobile-active {
            display: flex;
        }
    }

    .favorited {
        background-color: #e74c3c !important;
    }

    .ingredient-item.checked {
        opacity: 0.6;
    }
`;

document.head.appendChild(style);
