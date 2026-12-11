// Loads the header and footer page
(function () {

    const partialsUrl = new URL('../../web/partials/', document.currentScript.src);

    async function loadPartial(el) {
        const name = el.dataset.include;
        try {
            const response = await fetch(new URL(name + '.html', partialsUrl));
            if (!response.ok) throw new Error('HTTP ' + response.status);
            el.innerHTML = await response.text();
        } catch (error) {
            console.error('Could not load partial "' + name + '":', error);
        }
    }

    document.querySelectorAll('[data-include]').forEach(loadPartial);

    // Mobile menu button.
    document.addEventListener('click', function (e) {
        const burger = e.target.closest('.burger');
        if (!burger) return;

        const nav = document.querySelector('#nav');
        if (!nav) return;

        const isOpen = nav.classList.toggle('open');
        burger.setAttribute('aria-expanded', isOpen);
    });
})();