// Loads the header and footer page
(function () {

    const partialsUrl = new URL('../../web/partials/', document.currentScript.src);
    const siteRoot = new URL('../../', document.currentScript.src);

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

    function normalizePath(path) {
        return path.replace(/index\.html$/, '').replace(/\/$/, '');
    }

    // Gives every [data-page] link its real address and marks the link of the page we are on
    function setupLinks() {
        const here = normalizePath(location.pathname);

        document.querySelectorAll('[data-page]').forEach(function (link) {
            const target = new URL(link.dataset.page, siteRoot);
            link.href = target.href;

            if (!target.hash && normalizePath(target.pathname) === here) {
                link.setAttribute('aria-current', 'page');
            }
        });
    }


    // Footer: show the date the site was last updated.
    // document.lastModified is the "Last-Modified".
    function showLastUpdated() {
        const target = document.querySelector('#lastUpdated');
        if (!target) return;

        const updated = new Date(document.lastModified);
        const month = String(updated.getMonth() + 1).padStart(2, '0');
        const day = String(updated.getDate()).padStart(2, '0');

        target.textContent = updated.toLocaleDateString(undefined, {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        target.dateTime = updated.getFullYear() + '-' + month + '-' + day;
    }
    // Header scroll
    function updateHeaderOnScroll() {
        const header = document.querySelector('.navbar');
        if (!header) return;

        header.classList.toggle('is-scrolled', window.scrollY > 10);
    }

    window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });
    Promise.all(Array.from(document.querySelectorAll('[data-include]')).map(loadPartial))
        .then(function () {
            showLastUpdated();
            setupLinks();
            updateHeaderOnScroll();
        });
})();

