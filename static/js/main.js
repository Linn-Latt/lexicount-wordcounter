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
    const toastEl = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');
    let toastTimer = null;

    // Toast Notification
    function showToast(message) {
        toastMessage.textContent = message;
        toastEl.classList.add('is-visible');

        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toastEl.classList.remove('is-visible');
        }, 2000);
    }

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

    function renderFrequentWords(frequent) {
        if (!frequent || frequent.length === 0) {
            frequentWordsList.innerHTML = '<div class="empty">Waiting input.</div>';
            return;
        }

        const topCount = frequent[0].count;
        frequentWordsList.innerHTML = frequent.map(function (item) {
            const barWidth = (item.count / topCount) * 100;
            return (
                '<div class="freq-row">' +
                    '<span class="freq-word">' + item.word + '</span>' +
                    '<span class="freq-count is-right">' + item.count + '</span>' +
                    '<span class="freq-share is-right">' + item.share + '%</span>' +
                    '<div class="freq-bar-wrap is-dist">' +
                        '<div class="freq-bar" style="width:' + barWidth + '%"></div>' +
                    '</div>' +
                '</div>'
            );
        }).join('');
    }
    function renderUniqueWords() {
        if (cachedUniqueWords.length === 0) {
            uniqueContainer.innerHTML = '<div class="empty empty--wide">No unique words indexed.</div>';
            return;
        }
        var words = cachedUniqueWords.slice(); // copy so sort doesn't mutate the cache
        if (sortMode === 'alpha') {
            words.sort(function (a, b) { return a.localeCompare(b); });
        }
        var query = uniqueSearch.value.trim().toLowerCase();
        if (query) {
            words = words.filter(function (w) { return w.includes(query); });
        }
        if (words.length === 0) {
            uniqueContainer.innerHTML = '<div class="empty empty--wide">No matches.</div>';
            return;
        }
        uniqueContainer.innerHTML = words.map(function (word) {
            return '<span class="tag">' + word + '</span>';
        }).join('');
    }
    function updateUI(data) {
        statWords.textContent         = data.words.toLocaleString();
        statUniqueSub.textContent     = data.unique.toLocaleString() + ' unique';
        statChars.textContent         = data.chars.toLocaleString();
        statCharsNoSpace.textContent  = data.chars_no_space.toLocaleString() + ' no spaces';
        charNoSpaceInline.textContent = data.chars_no_space.toLocaleString() + ' chars excl. whitespace';
        statLines.textContent         = data.lines.toLocaleString();
        statVowels.textContent        = data.vowels.toLocaleString();
        statSentences.textContent     = data.sentences.toLocaleString();
        statSpaces.textContent        = data.spaces.toLocaleString();
        readingTimeEl.textContent     = data.reading_time.value + data.reading_time.unit;
        uniqueCountBadge.textContent  = '[' + data.unique + ']';

        if (data.words === 0) {
            liveStatus.classList.remove('is-live');
            liveStatusText.textContent = 'Ready';
        } else {
            liveStatus.classList.add('is-live');
            liveStatusText.textContent = 'Live';
        }

        cachedUniqueWords = data.unique_words;

        renderFrequentWords(data.frequent);
        renderUniqueWords();
    }
    async function analyzeText() {
        const response = await fetch('/analyze', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                text: textInput.value,
                filter_stopwords: toggleStopwords.checked
            })
        });
        const data = await response.json();
        updateUI(data);
    }

    // Events
    textInput.addEventListener('input', analyzeText);
    themeToggle.addEventListener('click', handleThemeToggle);

    btnSortUnique.addEventListener('click', function () {
        sortMode = sortMode === 'alpha' ? 'appearance' : 'alpha';
        sortLabel.textContent = sortMode === 'alpha' ? 'Sort: First seen' : 'Sort: A–Z';
        renderUniqueWords();
    });

    uniqueSearch.addEventListener('input', function () {
        renderUniqueWords();
    });

    btnClear.addEventListener('click', function () {
        if (!textInput.value) return;
        textInput.value = '';
        analyzeText();
        showToast('Buffer cleared');
    });

    btnCopy.addEventListener('click', function () {
        if (!textInput.value) {
            showToast('Buffer is empty');
            return;
        }
        navigator.clipboard.writeText(textInput.value).then(function () {
            showToast('Copied to clipboard');
        }).catch(function () {
            showToast('Copy failed');
        });
    });

    btnSample.addEventListener('click', function () {
        textInput.value = 'The quick brown fox jumps over the lazy dog. Pack my box with five dozen liquor jugs!';
        analyzeText();
        showToast('Sample loaded');
    });
    initTheme();
})();