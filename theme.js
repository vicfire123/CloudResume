// Theme: follow the system setting until the visitor picks one, then remember it.
// Loaded in <head> without defer so the saved theme is set before first paint.
(function () {
    var KEY = 'theme';
    var root = document.documentElement;
    var systemDark = window.matchMedia('(prefers-color-scheme: dark)');

    function saved() {
        try {
            var value = localStorage.getItem(KEY);
            return value === 'light' || value === 'dark' ? value : null;
        } catch (e) {
            return null; // storage blocked: just follow the system
        }
    }

    function current() {
        return root.dataset.theme || (systemDark.matches ? 'dark' : 'light');
    }

    function apply() {
        var value = saved();
        if (value) {
            root.dataset.theme = value;
        } else {
            delete root.dataset.theme;
        }
    }

    apply();
    root.classList.add('js'); // shows the toggle only when it can work

    document.addEventListener('DOMContentLoaded', function () {
        var button = document.getElementById('theme-toggle');
        if (!button) {
            return;
        }

        function label() {
            var text = current() === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
            button.setAttribute('aria-label', text);
            button.title = text;
        }

        button.addEventListener('click', function () {
            var next = current() === 'dark' ? 'light' : 'dark';
            root.dataset.theme = next;
            try {
                localStorage.setItem(KEY, next);
            } catch (e) { /* works for this visit only */ }
            label();
        });

        systemDark.addEventListener('change', label);
        window.addEventListener('storage', function () {
            apply();
            label();
        });
        label();
    });
})();
