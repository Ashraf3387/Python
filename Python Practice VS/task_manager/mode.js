// mode.js
// Utility for theme mode management (dark/light)

export function setDarkMode(isDark) {
    const body = document.body;
    if (isDark) {
        body.classList.add('dark-mode');
    } else {
        body.classList.remove('dark-mode');
    }
}

export function toggleDarkMode(toggleBtn) {
    const isDark = !document.body.classList.contains('dark-mode');
    setDarkMode(isDark);
    if (isDark) {
        toggleBtn.textContent = '☀️';
        toggleBtn.setAttribute('aria-label', 'Switch to light mode');
    } else {
        toggleBtn.textContent = '🌙';
        toggleBtn.setAttribute('aria-label', 'Switch to dark mode');
    }
}
