
/* =========================================
   LRC KITCHEN - PAYMENT PAGE
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // ELEMENTS
    // =====================================

    const paymentForm = document.getElementById("payment-form");

    const customerElement = document.getElementById("payment-customer");
    const orderTypeElement = document.getElementById("payment-order-type");
    const dateElement = document.getElementById("payment-date");
    const timeElement = document.getElementById("payment-time");

    const itemsElement = document.getElementById("payment-items");

    const subtotalElement = document.getElementById("payment-subtotal");
    const discountElement = document.getElementById("payment-discount");
    const taxElement = document.getElementById("payment-tax");
    const totalElement = document.getElementById("payment-total");

    const cardNameInput = document.getElementById("card-name");
    const cardNumberInput = document.getElementById("card-number");
    const cardExpiryInput = document.getElementById("card-expiry");
    const cardCvvInput = document.getElementById("card-cvv");

    const paymentMessage = document.getElementById("payment-message");
    const payButton = document.getElementById("pay-button");


    // =====================================
    // VARIABLES
    // =====================================

    let currentOrder = null;

    const money = amount => "$" + Number(amount).toFixed(2);


    // =====================================
    // SEND READY MESSAGE TO ORDER PAGE
    // =====================================

    function sendReadyMessage() {

        if (window.parent !== window) {

            window.parent.postMessage(
                { type: "LRC_PAYMENT_READY" },
                window.location.origin
            );

        }

    }


    // =====================================
    // RECEIVE MESSAGES FROM ORDER PAGE
    // =====================================

    window.addEventListener("message", function (event) {

        // Accept messages only from the parent page
        // on the same website.

        if (event.origin !== window.location.origin) {
            return;
        }

        if (event.source !== window.parent) {
            return;
        }


        // Parent is checking whether payment page is ready.

        if (event.data && event.data.type === "LRC_PING") {

            sendReadyMessage();

            return;
        }


        // Receive order information.

        if (event.data && event.data.type === "LRC_ORDER") {

            currentOrder = event.data.order;

            if (currentOrder) {
                displayOrder(currentOrder);
            }

        }

    });


    // =====================================
    // DISPLAY ORDER DETAILS
    // =====================================

    function displayOrder(order) {

        customerElement.textContent = order.customer || "Not provided";

        orderTypeElement.textContent = order.orderType || "Not selected";

        dateElement.textContent = order.date || "Not selected";

        timeElement.textContent = order.time || "Not selected";


        // Display ordered products.

        itemsElement.innerHTML = "";

        if (Array.isArray(order.items)) {

            order.items.forEach(item => {

                const itemRow = document.createElement("div");
                itemRow.className = "payment-item";

                const itemName = document.createElement("span");

                itemName.textContent =
                    item.name + " × " + item.quantity;

                const itemPrice = document.createElement("span");

                itemPrice.textContent = money(
                    item.price * item.quantity
                );

                itemRow.appendChild(itemName);
                itemRow.appendChild(itemPrice);

                itemsElement.appendChild(itemRow);

            });

        }


        // Display totals.

        subtotalElement.textContent = money(order.subtotal);

        discountElement.textContent =
            "-" + money(order.discount);

        taxElement.textContent = money(order.tax);

        totalElement.textContent = money(order.total);

        paymentMessage.textContent = "";

    }


    // =====================================
    // FORMAT CARD NUMBER
    // =====================================

    cardNumberInput.addEventListener("input", function () {

        let digits = this.value.replace(/\D/g, "");

        // Maximum of 19 digits.

        digits = digits.substring(0, 19);

        // Separate digits into groups of four.

        this.value = digits.match(/.{1,4}/g)?.join(" ") || "";

    });


    // =====================================
    // FORMAT EXPIRY DATE
    // =====================================

    cardExpiryInput.addEventListener("input", function () {

        let digits = this.value.replace(/\D/g, "");

        digits = digits.substring(0, 4);

        if (digits.length >= 3) {

            this.value =
                digits.substring(0, 2) + "/" +
                digits.substring(2);

        } else {

            this.value = digits;

        }

    });


    // =====================================
    // CVV - NUMBERS ONLY
    // =====================================

    cardCvvInput.addEventListener("input", function () {

        this.value = this.value
            .replace(/\D/g, "")
            .substring(0, 4);

    });


    // =====================================
    // VALIDATE EXPIRY DATE
    // =====================================

    function isValidExpiry(expiry) {

        if (!/^\d{2}\/\d{2}$/.test(expiry)) {
            return false;
        }

        const parts = expiry.split("/");

        const month = Number(parts[0]);
        const year = 2000 + Number(parts[1]);

        if (month < 1 || month > 12) {
            return false;
        }

        const now = new Date();

        const currentMonth = now.getMonth() + 1;
        const currentYear = now.getFullYear();

        if (year < currentYear) {
            return false;
        }

        if (
            year === currentYear &&
            month < currentMonth
        ) {
            return false;
        }

        return true;

    }


    // =====================================
    // PAYMENT FORM SUBMISSION
    // =====================================

    paymentForm.addEventListener("submit", function (event) {

        event.preventDefault();

        paymentMessage.textContent = "";
        paymentMessage.style.color = "var(--reddish-brown)";


        // Make sure an order has been received.

        if (!currentOrder) {

            paymentMessage.textContent =
                "Order information is missing. Please return to checkout.";

            return;
        }


        // Collect demonstration form values.

        const cardName = cardNameInput.value.trim();

        const cardNumber = cardNumberInput.value.replace(/\D/g, "");

        const cardExpiry = cardExpiryInput.value.trim();

        const cardCvv = cardCvvInput.value.trim();


        // Validate cardholder name.

        if (cardName.length < 2) {

            paymentMessage.textContent =
                "Please enter the name shown on your demonstration card.";

            cardNameInput.focus();

            return;
        }


        // Validate card number.

        if (
            cardNumber.length < 13 ||
            cardNumber.length > 19
        ) {

            paymentMessage.textContent =
                "Please enter a card number containing 13 to 19 digits.";

            cardNumberInput.focus();

            return;
        }


        // Validate expiry date.

        if (!isValidExpiry(cardExpiry)) {

            paymentMessage.textContent =
                "Please enter a valid, non-expired expiry date (MM/YY).";

            cardExpiryInput.focus();

            return;
        }


        // Validate CVV.

        if (!/^\d{3,4}$/.test(cardCvv)) {

            paymentMessage.textContent =
                "Please enter a valid 3 or 4 digit CVV.";

            cardCvvInput.focus();

            return;
        }


        // =================================
        // DEMONSTRATION PAYMENT SUCCESS
        // =================================

        // No actual payment is processed.
        // Card information is not stored.

        payButton.disabled = true;

        payButton.textContent = "Processing...";

        paymentMessage.style.color = "green";

        paymentMessage.textContent =
            "Demo payment successful! Confirming your order...";


        // Notify the parent order page.

        window.parent.postMessage(
            {
                type: "LRC_PAYMENT_SUCCESS"
            },
            window.location.origin
        );

    });


    // =====================================
    // INITIALIZE
    // =====================================

    sendReadyMessage();

});