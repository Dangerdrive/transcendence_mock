import LoginView from './views/login.js';
import RegisterView from './views/register.js';
import DashboardView from './views/dashboard.js';
import ProfileView from './views/profile.js';
import TermsView from './views/terms.js';

const THEME_STORAGE_KEY = 'theme';

const routes = {
    '/': LoginView,
    '/login': LoginView,
    '/register': RegisterView,
    '/dashboard': DashboardView,
    '/profile': ProfileView,
    '/terms': TermsView
};

// Helper function to get the appropriate icon SVG based on theme
const getThemeToggleIcon = (theme) => {
    if (theme === 'light') {
        // Moon icon (crescent) for light theme
        return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="theme-icon">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        </svg>`;
    } else {
        // Sun icon (circle with rays) for dark theme
        return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="theme-icon">
            <circle cx="12" cy="12" r="5"></circle>
            <line x1="12" y1="1" x2="12" y2="3"></line>
            <line x1="12" y1="21" x2="12" y2="23"></line>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
            <line x1="1" y1="12" x2="3" y2="12"></line>
            <line x1="21" y1="12" x2="23" y2="12"></line>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
        </svg>`;
    }
};

const getStoredTheme = () => {
    const storedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    return storedTheme === 'light' ? 'light' : 'dark';
};

const setTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_STORAGE_KEY, theme);

    // Update all theme toggle button icons
    const toggleButtons = document.querySelectorAll('#theme-toggle-btn');
    toggleButtons.forEach((toggleButton) => {
        toggleButton.innerHTML = getThemeToggleIcon(theme);
    });

    const labelElements = document.querySelectorAll('.theme-toggle-label');
    labelElements.forEach((labelElement) => {
        labelElement.textContent = theme === 'light' ? 'Dark' : 'Light';
    });
};

const initializeTheme = () => {
    setTheme(getStoredTheme());
};

const setupThemeToggle = () => {
    const toggleButtons = document.querySelectorAll('#theme-toggle-btn');
    const currentTheme = getStoredTheme();
    
    // Initialize icon for all theme toggle buttons
    toggleButtons.forEach((toggleButton) => {
        toggleButton.innerHTML = getThemeToggleIcon(currentTheme);
        toggleButton.onclick = () => {
            const currentTheme = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
            const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
            setTheme(nextTheme);
        };
    });
};

const router = async () => {
    const content = document.getElementById('app');
    let request = location.hash.slice(1).toLowerCase() || '/';

    if (request === '') request = '/';

    const view = routes[request];

    if (!view) {
        content.innerHTML = '<h1>404 Error - Page Not Found</h1>';
        return;
    }

    try {
        content.innerHTML = await view.render();
        setupThemeToggle();
        if (view.afterRender) await view.afterRender();
    } catch (error) {
        console.error('Error rendering view:', error);
        content.innerHTML = '<h1>Error loading page. Please try again later.</h1>';
    }

};

window.addEventListener('hashchange', router);
window.addEventListener('load', () => {
    initializeTheme();
    router();
});
