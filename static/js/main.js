(function () {
    const themeToggle       = document.getElementById('theme-toggle');
    const textInput         = document.getElementById('text-input');
    const statWords         = document.getElementById('stat-words');
    const statUniqueSub     = document.getElementById('stat-unique-sub');
    const statChars         = document.getElementById('stat-chars');
    const statCharsNoSpace  = document.getElementById('stat-chars-no-space');
    const charNoSpaceInline = document.getElementById('char-no-space-inline');
    const statLines         = document.getElementById('stat-lines');
    const statVowels        = document.getElementById('stat-vowels');
    const statSentences     = document.getElementById('stat-sentences');
    const statSpaces        = document.getElementById('stat-spaces');
    const readingTimeEl     = document.getElementById('reading-time');
    const liveStatus        = document.getElementById('live-status');
    const liveStatusText    = document.getElementById('live-status-text');
    const frequentWordsList = document.getElementById('frequent-words-list');
    const uniqueContainer   = document.getElementById('unique-words-container');
    const uniqueCountBadge  = document.getElementById('unique-count-badge');
    const toggleStopwords   = document.getElementById('toggle-stopwords');
    const btnSortUnique     = document.getElementById('btn-sort-unique');
    const uniqueSearch      = document.getElementById('unique-search');
    const sortLabel         = document.getElementById('sort-label');
    const btnSample         = document.getElementById('btn-sample');
    const btnCopy           = document.getElementById('btn-copy');
    const btnClear          = document.getElementById('btn-clear');

    let cachedUniqueWords = [];
    let sortMode = 'appearance';

    // Toast Notification
    // const toastEl = document.getElementById('toast');
    // const toastMessage = document.getElementById('toast-message');
    // let toastTimer = null;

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