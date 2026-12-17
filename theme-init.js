/* SkillUp Academy | Applies the saved dark theme before the page paints (prevents a white flash) */
(function () {
    try {
        if (localStorage.getItem('skillup_theme') === 'dark') {
            document.documentElement.classList.add('dark');
        }
    } catch (e) { /* storage blocked: stay in light mode */ }
})();
