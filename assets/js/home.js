// LRC Kitchen - home page script
(function () {

    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const $ = (selector) => document.querySelector(selector);

    /* =====================================
       HERO:
       ===================================== */
    const title = $('#h1');
    title.setAttribute('aria-label', title.textContent);
    title.innerHTML = title.textContent
        .trim()
        .split(/\s+/)
        .map(function (word, index) {
            return '<span class="w" aria-hidden="true"><i style="--n:' + index + '">' + word + '</i></span>';
        })
        .join(' ');


    /* =====================================
       PHOTOS
       ===================================== */
    const PHOTOS = {
        starter:  'assets/img/burgers/119203-hamburger.png',
        main:     'assets/img/pasta/shrimpPasta.webp',
        dessert:  'assets/img/desserts/cake.png',
        welcome1: 'assets/img/home/resto1.jpeg',
        welcome2: 'assets/img/home/chef1.jpeg',
        welcome3: 'assets/img/home/fromage.jpeg'
    };

    function loadPhoto(el) {
        const url = PHOTOS[el.dataset.photo];
        if (!url) return;

        const img = new Image();
        img.decoding = 'async';
        img.src = url;

        img.decode()
            .then(function () {
                el.style.setProperty('--photo', 'url("' + img.src + '")');
                el.classList.add('is-loaded');          // fades the photo in
            })
            .catch(function () {
                console.warn('Photo could not be loaded: ' + url);
            });
    }

    const photoSlots = document.querySelectorAll('[data-photo]');

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    loadPhoto(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { rootMargin: '400px 0px' });

        photoSlots.forEach(function (slot) { observer.observe(slot); });
    } else {
        photoSlots.forEach(loadPhoto);
    }


    /* =====================================
       WELCOME
       ===================================== */
    const collage = $('#collage');
    const hasMouse = matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (collage && hasMouse && !reduceMotion) {
        const host = collage.parentElement;
        const frames = Array.from(collage.querySelectorAll('.fr'));

        let rect = null;
        let px = 0;
        let py = 0;
        let waiting = false;

        function drift() {
            waiting = false;
            frames.forEach(function (frame) {
                const depth = +frame.dataset.d;
                frame.style.translate = (px * depth) + 'px ' + (py * depth) + 'px';
            });
        }

        host.addEventListener('pointerenter', function () {
            rect = host.getBoundingClientRect();
        });

        host.addEventListener('pointermove', function (e) {
            if (!rect) rect = host.getBoundingClientRect();
            px = (e.clientX - rect.left) / rect.width - 0.5;
            py = (e.clientY - rect.top) / rect.height - 0.5;

            if (!waiting) {
                waiting = true;
                requestAnimationFrame(drift);
            }
        });

        host.addEventListener('pointerleave', function () {
            px = 0;
            py = 0;
            rect = null;
            drift();
        });
    }


    /* =====================================
       HERO: "open now" note (closed Mondays, open 11 am to 10 pm)
       ===================================== */
    const now = new Date();
    const day = now.getDay();
    const hour = now.getHours() + now.getMinutes() / 60;
    const isOpen = day !== 1 && hour >= 11 && hour < 22;

    $('#dot').classList.toggle('off', !isOpen);

    if (isOpen) {
        $('#st').textContent = 'Open now until 10 pm';
    } else if (day === 1) {
        $('#st').textContent = 'Closed Mondays, back Tuesday at 11 am';
    } else {
        $('#st').textContent = 'Opens at 11 am';
    }


    /* =====================================
       REVIEWS
       ===================================== */
    const STAR = '<i class="fa-solid fa-star" aria-hidden="true"></i>';
    const FIVE_STARS = STAR + STAR + STAR + STAR + STAR;

    const REVIEWS = [
        {
            name: 'Maya Roy',
            info: 'Local Guide · 41 reviews',
            date: '2 weeks ago',
            color: '#CCD5AE',
            text: 'The lamb was unreal and the team handled our whole table without us lifting a finger. Already planning the next birthday here.'
        },
        {
            name: 'Daniel Chen',
            info: '12 reviews',
            date: 'a month ago',
            color: '#FAEDCD',
            text: 'Our rehearsal dinner was perfect. They remembered every detail from the tasting and the staff were so warm.'
        },
        {
            name: 'Priya Nair',
            info: 'Local Guide · 87 reviews',
            date: '3 weeks ago',
            color: '#F19C79',
            text: 'Charred peaches and burrata is the best starter I’ve had all year. Honest food, beautifully cooked.'
        },
        {
            name: 'Tomas Leblanc',
            info: '5 reviews',
            date: 'a week ago',
            color: '#D4E09B',
            text: 'Friday lunch regular. You can taste that the ingredients are local and that someone cares about every plate.'
        },
        {
            name: 'Sophie Martin',
            info: 'Local Guide · 23 reviews',
            date: '2 months ago',
            color: '#E9EDC9',
            text: 'Cozy, bright and never rushed. The olive oil cake is dangerous. We brought the kids and they loved it too.'
        },
        {
            name: 'Ahmed Karim',
            info: '9 reviews',
            date: '5 days ago',
            color: '#D4A373',
            text: 'Booked online in a minute, seated right on time. Pappardelle was rich, fresh and exactly what I wanted.'
        },
        {
            name: 'Julie Tremblay',
            info: 'Local Guide · 56 reviews',
            date: 'a month ago',
            color: '#CCD5AE',
            text: 'We hosted a team lunch for 30 and everything ran smoothly. Great vegetarian options too, which is rare.'
        },
        {
            name: 'Marc Dubois',
            info: '3 reviews',
            date: '2 weeks ago',
            color: '#FAEDCD',
            text: 'Lovely terrace, lovely people. The steelhead was cooked perfectly. We’ll be back this weekend.'
        }
    ];

    function reviewCard(review) {
        return '<article class="rc">' +
            '<div class="rt">' +
                '<span class="av" style="background:' + review.color + '">' + review.name.charAt(0) + '</span>' +
                '<span><b>' + review.name + '</b><small>' + review.info + '</small></span>' +
            '</div>' +
            '<div class="rm"><span class="stars">' + FIVE_STARS + '</span>' + review.date + '</div>' +
            '<p>' + review.text + '</p>' +
        '</article>';
    }

    // The track added twice so the scrolling loop never shows a gap
    function fillLane(lane, reviews, seconds) {
        const cards = reviews.map(reviewCard).join('');

        lane.innerHTML =
            '<div class="track" style="--t:' + seconds + 's">' + cards + '</div>' +
            '<div class="track" aria-hidden="true" style="--t:' + seconds + 's">' + cards + '</div>';
    }

    fillLane($('#l1'), REVIEWS, 90);

})();