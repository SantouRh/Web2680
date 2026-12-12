// LRC Kitchen - reservation page script
(function () {

    /* =====================================
       BUSINESS RULES - change the hours here
       ===================================== */
    const CLOSED_DAY = 1;                   // 0 = Sunday, 1 = Monday, ... 6 = Saturday
    const OPEN_HOUR = 11;                   // opens at 11:00 AM
    const CLOSE_HOUR = 22;                  // closes at 10:00 PM
    const LAST_BOOKING_BEFORE_CLOSE = 1;    // no bookings in the last hour
    const SLOT_MINUTES = 30;                // one time slot every 30 minutes

    const OPEN_MINUTES = OPEN_HOUR * 60;
    const CLOSE_MINUTES = CLOSE_HOUR * 60;
    const LAST_SLOT_MINUTES = CLOSE_MINUTES - LAST_BOOKING_BEFORE_CLOSE * 60;

    const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];


    /* =====================================
       ELEMENTS
       ===================================== */
    const $ = (selector, root) => (root || document).querySelector(selector);

    const form = $('#reservationForm');
    const dateInput = $('#date');
    const timeSlots = $('#timeSlots');
    const requests = $('#requests');
    const dialog = $('#confirmation');

    // Every field that gets a red / green state
    const fields = {
        location: { root: $('[data-field="location"]'), control: $('#location'), validate: validateLocation },
        date:     { root: $('[data-field="date"]'),     control: dateInput,       validate: validateDate },
        party:    { root: $('[data-field="party"]'),    control: null,            validate: validateParty },
        time:     { root: $('[data-field="time"]'),     control: null,            validate: validateTime },
        fullName: { root: $('[data-field="fullName"]'), control: $('#fullName'),  validate: validateFullName },
        email:    { root: $('[data-field="email"]'),    control: $('#email'),     validate: validateEmail },
        phone:    { root: $('[data-field="phone"]'),    control: $('#phone'),     validate: validatePhone }
    };

    // Split every .split-title into words for the rise-in animation
    document.querySelectorAll('.split-title').forEach(function (title) {
        title.setAttribute('aria-label', title.textContent);
        title.innerHTML = title.textContent
            .trim()
            .split(/\s+/)
            .map(function (word, index) {
                return '<span class="w" aria-hidden="true"><i style="--n:' + index + '">' + word + '</i></span>';
            })
            .join(' ');
    });
    /* =====================================
       DATE AND TIME HELPERS
       ===================================== */
    function startOfToday() {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return today;
    }

    // "2026-11-14" in the visitor's own time zone (toISOString would use UTC)
    function toDateValue(date) {
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return date.getFullYear() + '-' + month + '-' + day;
    }

    // The date typed or picked in the date field, or null when it is empty or invalid
    function selectedDate() {
        if (!dateInput.value) return null;

        const date = new Date(dateInput.value + 'T00:00');
        return isNaN(date) ? null : date;
    }

    function isSameDay(a, b) {
        return a.getFullYear() === b.getFullYear()
            && a.getMonth() === b.getMonth()
            && a.getDate() === b.getDate();
    }

    // 1110 -> "6:30 PM"
    function formatTime(minutes) {
        const hours24 = Math.floor(minutes / 60);
        const mins = String(minutes % 60).padStart(2, '0');
        const suffix = hours24 >= 12 ? 'PM' : 'AM';
        const hours12 = hours24 % 12 || 12;

        return hours12 + ':' + mins + ' ' + suffix;
    }

    function formatShortDate(date) {
        return date.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
    }

    // Can a table be booked on this date at this time of day?
    function isSlotAvailable(date, minutes) {
        if (!date) return false;
        if (date < startOfToday()) return false;
        if (date.getDay() === CLOSED_DAY) return false;

        if (isSameDay(date, new Date())) {
            const now = new Date();
            return minutes > now.getHours() * 60 + now.getMinutes();
        }

        return true;
    }

    function hasAvailableSlot(date) {
        for (let minutes = OPEN_MINUTES; minutes <= LAST_SLOT_MINUTES; minutes += SLOT_MINUTES) {
            if (isSlotAvailable(date, minutes)) return true;
        }
        return false;
    }

    // Today if we can still seat someone, otherwise the next open day
    function firstBookableDate() {
        const day = startOfToday();

        for (let i = 0; i < 8; i++) {
            if (hasAvailableSlot(day)) return day;
            day.setDate(day.getDate() + 1);
        }
        return day;
    }


    /* =====================================
       VALIDATION RULES
       Each rule returns { valid, message }
       ===================================== */
    function ok(message) {
        return { valid: true, message: message };
    }

    function fail(message) {
        return { valid: false, message: message };
    }

    function validateLocation() {
        if (!$('#location').value) return fail('Please choose a location.');
        return ok('Great choice.');
    }

    function validateDate() {
        const date = selectedDate();

        if (!date) return fail('Please choose a date.');
        if (date < startOfToday()) return fail('That date has passed. Please choose today or a later date.');
        if (date.getDay() === CLOSED_DAY) return fail('We’re closed on ' + DAY_NAMES[CLOSED_DAY] + 's. Please choose another day.');
        if (!hasAvailableSlot(date)) return fail('We’re no longer taking reservations today. Please choose another day.');

        return ok('We’re open ' + formatTime(OPEN_MINUTES) + ' to ' + formatTime(CLOSE_MINUTES) + ' that day.');
    }

    function validateParty() {
        const party = $('input[name="party"]:checked');

        if (!party) return fail('Please choose how many guests.');
        if (party.value === '7+') return ok('For 7 or more guests we’ll call you to confirm.');

        return ok('Table for ' + party.value + (party.value === '1' ? ' guest.' : ' guests.'));
    }

    function validateTime() {
        const selected = $('input[name="time"]:checked');

        if (!selected) return fail('Please choose a time.');

        const minutes = Number(selected.dataset.minutes);

        if (minutes < OPEN_MINUTES || minutes > LAST_SLOT_MINUTES) {
            return fail('We take reservations from ' + formatTime(OPEN_MINUTES) + ' to ' + formatTime(LAST_SLOT_MINUTES) + '.');
        }
        if (!isSlotAvailable(selectedDate(), minutes)) {
            return fail('That time is not available. Please choose another one.');
        }

        return ok(formatTime(minutes) + ' works for us.');
    }

    function validateFullName() {
        const name = $('#fullName').value.trim();

        if (!name) return fail('Please enter your full name.');
        if (name.length < 2 || !/^\p{L}[\p{L}\s'’.-]*$/u.test(name)) {
            return fail('Please use letters only (at least 2 characters).');
        }

        return ok('Thanks, ' + name.split(/\s+/)[0] + '!');
    }

    function validateEmail() {
        const email = $('#email').value.trim();

        if (!email) return fail('Please enter your email.');
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return fail('Enter a valid email, like you@example.com.');

        return ok('Email Confirmed');
    }

    function validatePhone() {
        const phone = $('#phone').value.trim();

        if (!phone) return fail('Please enter a phone number.');

        const digits = phone.replace(/\D/g, '');
        const onlyPhoneCharacters = /^[\d\s()+\-.]+$/.test(phone);

        if (!onlyPhoneCharacters || digits.length < 10 || digits.length > 15) {
            return fail('Enter a valid phone number, like (555) 123-4567.');
        }

        return ok('');
    }


    /* =====================================
       SHOWING THE RESULT (red / green + message)
       ===================================== */
    function showResult(field, result) {
        const message = $('.field_message', field.root);

        field.root.classList.toggle('is-valid', result.valid);
        field.root.classList.toggle('is-invalid', !result.valid);

        $('i', message).className = 'fa-solid ' + (result.valid ? 'fa-circle-check' : 'fa-circle-exclamation');
        $('span', message).textContent = result.message;
        message.hidden = false;

        if (field.control) field.control.setAttribute('aria-invalid', String(!result.valid));
    }

    function clearResult(field) {
        const message = $('.field_message', field.root);

        field.root.classList.remove('is-valid', 'is-invalid');
        message.hidden = true;

        if (field.control) field.control.removeAttribute('aria-invalid');
    }

    function hasResult(field) {
        return field.root.classList.contains('is-valid') || field.root.classList.contains('is-invalid');
    }

    // Validates one field, shows the result and returns true when it is valid
    function checkField(name) {
        const field = fields[name];
        const result = field.validate();

        showResult(field, result);
        return result.valid;
    }

    // Moves the keyboard focus to the first thing the visitor needs to fix
    function focusField(name) {
        const field = fields[name];
        const target = field.control
            || $('input:checked', field.root)
            || $('input:not(:disabled)', field.root);

        if (target) target.focus();
    }


    /* =====================================
       TIME SLOTS
       ===================================== */
    function buildTimeSlots() {
        for (let minutes = OPEN_MINUTES; minutes <= LAST_SLOT_MINUTES; minutes += SLOT_MINUTES) {
            timeSlots.insertAdjacentHTML('beforeend',
                '<label class="chip">' +
                    '<input class="visually-hidden" type="radio" name="time" value="' + minutes + '" data-minutes="' + minutes + '">' +
                    '<span>' + formatTime(minutes) + '</span>' +
                '</label>'
            );
        }

        $('#hoursNote').textContent =
            'Open ' + formatTime(OPEN_MINUTES) + ' to ' + formatTime(CLOSE_MINUTES) +
            ', closed ' + DAY_NAMES[CLOSED_DAY] + 's. Last reservation at ' + formatTime(LAST_SLOT_MINUTES) + '.';
    }

    // Disables slots that are in the past or on a closed day, and unchecks a slot that became unavailable
    function updateTimeSlots() {
        const date = selectedDate();

        timeSlots.querySelectorAll('input').forEach(function (slot) {
            slot.disabled = !isSlotAvailable(date, Number(slot.dataset.minutes));
            if (slot.disabled) slot.checked = false;
        });
    }


    /* =====================================
       SUMMARY (right column) AND COUNTER
       ===================================== */
    function updateSummary() {
        const location = $('#location');
        const date = selectedDate();
        const time = $('input[name="time"]:checked');
        const party = $('input[name="party"]:checked');

        $('#summaryLocation').textContent = location.value ? location.options[location.selectedIndex].text : '—';
        $('#summaryDate').textContent = date ? formatShortDate(date) : '—';
        $('#summaryTime').textContent = time ? formatTime(Number(time.dataset.minutes)) : '—';
        $('#summaryGuests').textContent = party ? party.value : '—';
    }

    function updateRequestsCount() {
        $('#requestsCount').textContent = requests.value.length + ' / ' + requests.maxLength;
    }


    /* =====================================
       LIVE VALIDATION (as the visitor types or leaves a field)
       ===================================== */
    ['location', 'fullName', 'email', 'phone'].forEach(function (name) {
        const control = fields[name].control;

        control.addEventListener('input', function () { checkField(name); });
        control.addEventListener('blur', function () { checkField(name); });
    });

    // Changing the date also changes which time slots are open
    function onDateChange() {
        updateTimeSlots();
        checkField('date');

        if (hasResult(fields.time)) checkField('time');
    }

    ['input', 'change', 'blur'].forEach(function (eventName) {
        dateInput.addEventListener(eventName, onDateChange);
    });

    fields.party.root.addEventListener('change', function () { checkField('party'); });
    fields.time.root.addEventListener('change', function () { checkField('time'); });

    requests.addEventListener('input', updateRequestsCount);

    // Keep the summary in sync with every change in the form
    form.addEventListener('input', updateSummary);
    form.addEventListener('change', updateSummary);


    /* =====================================
       SUBMIT + CONFIRMATION POP-UP
       ===================================== */
    form.addEventListener('submit', function (e) {
        e.preventDefault();

        // the page may have been open for a while, so refresh the slots first
        updateTimeSlots();

        let firstInvalid = null;

        Object.keys(fields).forEach(function (name) {
            if (!checkField(name) && !firstInvalid) firstInvalid = name;
        });

        if (firstInvalid) {
            focusField(firstInvalid);
            return;
        }

        showConfirmation();
    });

    function showConfirmation() {
        const firstName = $('#fullName').value.trim().split(/\s+/)[0];
        const location = $('#location');
        const party = $('input[name="party"]:checked').value;
        const time = Number($('input[name="time"]:checked').dataset.minutes);

        $('#confirmationText').textContent =
            'Thank you, ' + firstName + '. We’ll email your booking details to ' + $('#email').value.trim() + '.';

        $('#confirmationDetails').textContent =
            formatShortDate(selectedDate()) + ' at ' + formatTime(time) + ' · ' +
            party + (party === '1' ? ' guest' : ' guests') + ' · ' +
            location.options[location.selectedIndex].text;

        dialog.showModal();
    }

    // Close with the button or by clicking the dark backdrop (Escape works by default)
    $('#confirmationClose').addEventListener('click', function () { dialog.close(); });

    dialog.addEventListener('click', function (e) {
        if (e.target === dialog) dialog.close();
    });

    // Once the pop-up is closed, start a fresh form
    dialog.addEventListener('close', function () {
        form.reset();
        Object.values(fields).forEach(clearResult);
        setDefaults();
    });


    /* =====================================
       START
       ===================================== */
    function setDefaults() {
        dateInput.min = toDateValue(startOfToday());      // no dates before today
        dateInput.value = toDateValue(firstBookableDate());

        updateTimeSlots();
        updateSummary();
        updateRequestsCount();
    }

    buildTimeSlots();
    setDefaults();

})();