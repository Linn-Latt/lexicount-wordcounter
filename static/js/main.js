(function () {
    // Toast Notification
    // const toastEl = document.getElementById('toast');
    // const toastMessage = document.getElementById('toast-message');
    // let toastTimer = null;

    const themeToggle = document.getElementById('theme-toggle');

    // Toast Notification
    // function showToast(message) {
    //     toastMessage.textContent = message;
    //     toastEl.classList.add('is-visible');

    //     if (toastTimer) clearTimeout(toastTimer);
    //     toastTimer = setTimeout(() => {
    //         toastEl.classList.remove('is-visible');
    //     }, 2000);
    // }

    function initTheme() {
        let savedTheme = null;
        try {
            savedTheme = localStorage.getItem('lexicount-theme');
        } catch (err) { console.log(err); }

        if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }

    function handleThemeToggle() {
        const isDark = document.documentElement.classList.toggle('dark');
        try {
            localStorage.setItem('lexicount-theme', isDark ? 'dark' : 'light');
        } catch (err) { console.log(err); }
    }
    themeToggle.addEventListener('click', handleThemeToggle);
    initTheme();
})();