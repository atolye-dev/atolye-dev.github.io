// Shows one language at a time. Without JavaScript every language stays visible.
(function () {
    const key = "atolye-dev-language";
    const panels = Array.from(document.querySelectorAll("[data-panel]"));
    const buttons = Array.from(document.querySelectorAll("[data-set-lang]"));
    const available = buttons.map(button => button.dataset.setLang);

    function show(lang) {
        panels.forEach(panel => { panel.hidden = panel.lang !== lang; });
        buttons.forEach(button => {
            button.setAttribute("aria-pressed", String(button.dataset.setLang === lang));
        });
        document.documentElement.lang = lang;
        const titled = panels.find(panel => panel.lang === lang && panel.dataset.title);
        if (titled) document.title = titled.dataset.title;
    }

    function saved() {
        try { return localStorage.getItem(key); } catch (error) { return null; }
    }

    buttons.forEach(button => button.addEventListener("click", () => {
        show(button.dataset.setLang);
        try { localStorage.setItem(key, button.dataset.setLang); } catch (error) { /* storage blocked */ }
    }));

    const wanted = [
        new URLSearchParams(location.search).get("lang"),
        saved(),
        (navigator.language || "").slice(0, 2).toLowerCase()
    ];
    show(wanted.find(lang => available.includes(lang)) || "en");
    document.querySelectorAll(".languages").forEach(nav => { nav.hidden = false; });
})();
