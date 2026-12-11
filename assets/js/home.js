// LRC Kitchen - home page script
(function () {

    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const $ = (selector) => document.querySelector(selector);

    function randomBetween(min, max) {
        return min + Math.random() * (max - min);
    }


    /* =====================================
       HERO: headline reveal + blobs follow the pointer
       ===================================== */
    const title = $('#h1');
    const hero = $('#hero');
    const blobs = Array.from(hero.querySelectorAll('.blob'));

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    // Keep the full sentence for screen readers, then wrap every word for the reveal animation
    title.setAttribute('aria-label', title.textContent);
    title.innerHTML = title.textContent
        .trim()
        .split(/\s+/)
        .map(function (word, index) {
            return '<span class="w" aria-hidden="true"><i style="--n:' + index + '">' + word + '</i></span>';
        })
        .join(' ');

    hero.addEventListener('pointermove', function (e) {
        const rect = hero.getBoundingClientRect();
        targetX = (e.clientX - rect.left) / rect.width - 0.5;
        targetY = (e.clientY - rect.top) / rect.height - 0.5;
    });

    hero.addEventListener('pointerleave', function () {
        targetX = 0;
        targetY = 0;
    });

    // Blobs ease toward the pointer and drift slowly on their own
    function moveBlobs(time) {
        currentX += (targetX - currentX) * 0.05;
        currentY += (targetY - currentY) * 0.05;

        blobs.forEach(function (blob, index) {
            const strength = (index + 1) * 46;
            const drift = reduceMotion ? 0 : Math.sin(time / 2400 + index * 2) * 14;
            const x = currentX * strength + drift;
            const y = currentY * strength + drift * 0.6;

            blob.style.transform = 'translate(' + x + 'px,' + y + 'px)';
        });

        requestAnimationFrame(moveBlobs);
    }
    moveBlobs(0);


    /* =====================================
       FEATURED DISHES: stippled card art
       ===================================== */
    document.querySelectorAll('canvas[data-art]').forEach(function (canvas) {
        const ctx = canvas.getContext('2d');
        const kind = canvas.dataset.art;   // "waves" or "stipple"
        const card = canvas.parentElement;

        let width;
        let height;
        let points = [];
        let hovering = false;
        let phase = 0;

        function build() {
            const rect = canvas.getBoundingClientRect();
            const ratio = Math.min(devicePixelRatio || 1, 2);

            width = canvas.width = rect.width * ratio;
            height = canvas.height = rect.height * ratio;
            points = [];

            if (kind === 'waves') {
                // two wavy bands of dots
                for (let band = 0; band < 2; band++) {
                    for (let i = 0; i < 1700; i++) {
                        const t = Math.random();
                        const baseY = height * (band ? 0.74 : 0.3) + Math.sin(t * 6 + (band ? 3.2 : 0)) * height * 0.14;
                        const spread = (Math.random() + Math.random() + Math.random() - 1.5) * height * 0.12;

                        points.push({
                            x: t * width,
                            y: baseY + spread,
                            r: randomBetween(1.2, 3.6) * ratio,
                            a: Math.random() * 6.28
                        });
                    }
                }
            } else {
                // fine stipple, denser toward the top-left corner
                for (let i = 0; i < 9000; i++) {
                    const x = Math.random() * width;
                    const y = Math.random() * height;
                    const distance = (x / width + y / height) / 2;

                    if (Math.random() < 0.85 - distance * 0.55) {
                        points.push({
                            x: x,
                            y: y,
                            r: randomBetween(0.6, 1.3) * ratio,
                            a: Math.random() * 6.28
                        });
                    }
                }
            }

            draw(0);
        }

        function draw(time) {
            const isWaves = kind === 'waves';
            const wobble = hovering ? 6 : 0;

            ctx.fillStyle = isWaves ? '#CCD5AE' : '#FAEDCD';
            ctx.fillRect(0, 0, width, height);

            ctx.fillStyle = isWaves ? '#FEFAE0' : '#D4A373';
            points.forEach(function (p) {
                const x = p.x + Math.cos(p.a + time) * wobble;
                const y = p.y + Math.sin(p.a + time * 1.3) * wobble;
                ctx.fillRect(x, y, p.r, p.r);
            });
        }

        // dots wobble only while the card is hovered or focused
        function animate() {
            phase += 0.03;
            draw(phase);
            if (hovering) requestAnimationFrame(animate);
        }

        function startHover() {
            if (reduceMotion || hovering) return;
            hovering = true;
            animate();
        }

        function stopHover() {
            hovering = false;
            draw(0);
        }

        ['pointerenter', 'focus'].forEach(function (name) {
            card.addEventListener(name, startHover);
        });
        ['pointerleave', 'blur'].forEach(function (name) {
            card.addEventListener(name, stopHover);
        });

        build();
        addEventListener('resize', build);
    });

    // Photos: set a path for each slot (e.g. 'assets/img/starter.jpg').
    // Empty slots keep the painted fallback.
    const PHOTOS = {
        starter: '',
        main: '',
        dessert: '',
        welcome1: '',
        welcome2: '',
        welcome3: ''
    };

    document.querySelectorAll('[data-photo]').forEach(function (el) {
        const url = PHOTOS[el.dataset.photo];
        if (url) el.style.setProperty('--photo', 'url("' + url + '")');
    });


    /* =====================================
       WELCOME: collage drifts with the pointer
       ===================================== */
    const collage = $('#collage');

    if (collage && !reduceMotion) {
        const host = collage.parentElement;

        host.addEventListener('pointermove', function (e) {
            const rect = host.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;

            collage.querySelectorAll('.fr').forEach(function (frame) {
                const depth = +frame.dataset.d;
                frame.style.translate = (x * depth) + 'px ' + (y * depth) + 'px';
            });
        });

        host.addEventListener('pointerleave', function () {
            collage.querySelectorAll('.fr').forEach(function (frame) {
                frame.style.translate = '';
            });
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
       REVIEWS: google-style review ribbon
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

    // The track is added twice so the scrolling loop never shows a gap
    function fillLane(lane, reviews, seconds) {
        const cards = reviews.map(reviewCard).join('');

        lane.innerHTML =
            '<div class="track" style="--t:' + seconds + 's">' + cards + '</div>' +
            '<div class="track" aria-hidden="true" style="--t:' + seconds + 's">' + cards + '</div>';
    }

    fillLane($('#l1'), REVIEWS, 90);

})();