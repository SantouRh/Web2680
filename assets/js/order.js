/* =========================================
   LRC KITCHEN - ORDER ONLINE
   Shopping Cart, Promotions and Checkout
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // HTML ELEMENTS
    // =====================================

    const addToCartButtons = document.querySelectorAll(".add-to-cart");

    const cartItemsElement = document.getElementById("cart-items");
    const cartEmptyElement = document.getElementById("cart-empty");

    const subtotalElement = document.getElementById("cart-subtotal");
    const discountElement = document.getElementById("cart-discount");
    const taxElement = document.getElementById("cart-tax");
    const totalElement = document.getElementById("cart-total");
    const discountRow = document.getElementById("discount-row");

    const promoInput = document.getElementById("promo-code");
    const applyPromoButton = document.getElementById("apply-promo");
    const promoMessage = document.getElementById("promo-message");

    const clearCartButton = document.getElementById("clear-cart");

    const checkoutForm = document.getElementById("checkout-form");
    const checkoutMessage = document.getElementById("checkout-message");

    const paymentDialog = document.getElementById("payment-dialog");
    const paymentFrame = document.getElementById("payment-frame");
    const closePaymentButton = document.getElementById("close-payment");

    const confirmationSection = document.getElementById("order-confirmation");
    const confirmationMessage = document.getElementById("confirmation-message");
    const confirmationItems = document.getElementById("confirmation-items");

    const confirmationSubtotal = document.getElementById("confirmation-subtotal");
    const confirmationDiscount = document.getElementById("confirmation-discount");
    const confirmationTax = document.getElementById("confirmation-tax");
    const confirmationTotal = document.getElementById("confirmation-total");

    const continueShoppingButton = document.getElementById("continue-shopping");

    const pickupDateInput = document.getElementById("pickup-date");
    const pickupTimeInput = document.getElementById("pickup-time");


    // =====================================
    // CART VARIABLES
    // =====================================

    let cart = [];
    let appliedPromo = false;

    let pendingOrder = null;
    let paymentFrameReady = false;

    const TAX_RATE = 0.05;
    const PROMO_CODE = "WELCOME15";

    function money(amount) {
        return "$" + amount.toFixed(2);
    }


    // =====================================
    // PICKUP DATE VALIDATION
    // =====================================

    function getLocalDate() {

        const today = new Date();

        return new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

    }

    if (pickupDateInput) {
        pickupDateInput.min = getLocalDate();
    }


    // =====================================
    // ADD ITEMS TO CART
    // =====================================

    addToCartButtons.forEach(button => {

        button.addEventListener("click", function () {

            const id = this.dataset.id;
            const name = this.dataset.name;
            const price = Number(this.dataset.price);
            const category = this.dataset.category;

            if (!id || !name || !Number.isFinite(price) || price < 0) {
                return;
            }

            const existingItem = cart.find(item => item.id === id);

            if (existingItem) {

                existingItem.quantity++;

            } else {

                cart.push({
                    id: id,
                    name: name,
                    price: price,
                    category: category,
                    quantity: 1
                });

            }

            updateCart();

            // Give feedback when an item is added.

            const originalText = this.textContent;

            this.textContent = "Added!";

            setTimeout(() => {
                this.textContent = originalText;
            }, 800);

        });

    });


    // =====================================
    // DISPLAY SHOPPING CART
    // =====================================

    function displayCart() {

        cartItemsElement.innerHTML = "";

        if (cart.length === 0) {

            cartEmptyElement.hidden = false;
            return;

        }

        cartEmptyElement.hidden = true;

        cart.forEach(item => {

            const cartItem = document.createElement("div");
            cartItem.className = "cart-item";

            // Item information

            const itemInfo = document.createElement("div");
            itemInfo.className = "cart-item-info";

            const itemName = document.createElement("h4");
            itemName.textContent = item.name;

            const itemPrice = document.createElement("p");
            itemPrice.textContent = money(item.price) + " each";

            itemInfo.appendChild(itemName);
            itemInfo.appendChild(itemPrice);


            // Quantity controls

            const controls = document.createElement("div");
            controls.className = "cart-item-controls";

            const decreaseButton = document.createElement("button");
            decreaseButton.type = "button";
            decreaseButton.textContent = "−";
            decreaseButton.setAttribute(
                "aria-label",
                "Remove one " + item.name
            );

            decreaseButton.addEventListener("click", function () {
                changeQuantity(item.id, -1);
            });

            const quantity = document.createElement("span");
            quantity.textContent = item.quantity;

            const increaseButton = document.createElement("button");
            increaseButton.type = "button";
            increaseButton.textContent = "+";
            increaseButton.setAttribute(
                "aria-label",
                "Add one " + item.name
            );

            increaseButton.addEventListener("click", function () {
                changeQuantity(item.id, 1);
            });

            controls.appendChild(decreaseButton);
            controls.appendChild(quantity);
            controls.appendChild(increaseButton);


            // Item total

            const itemTotal = document.createElement("span");
            itemTotal.className = "cart-item-price";
            itemTotal.textContent = money(item.price * item.quantity);


            // Remove button

            const removeButton = document.createElement("button");
            removeButton.type = "button";
            removeButton.className = "remove-item";
            removeButton.textContent = "Remove";

            removeButton.addEventListener("click", function () {
                removeItem(item.id);
            });


            cartItem.appendChild(itemInfo);
            cartItem.appendChild(controls);
            cartItem.appendChild(itemTotal);
            cartItem.appendChild(removeButton);

            cartItemsElement.appendChild(cartItem);

        });

    }


    // =====================================
    // CHANGE ITEM QUANTITY
    // =====================================

    function changeQuantity(id, amount) {

        const item = cart.find(product => product.id === id);

        if (!item) {
            return;
        }

        item.quantity += amount;

        if (item.quantity <= 0) {
            removeItem(id);
        } else {
            updateCart();
        }

    }


    // =====================================
    // REMOVE ITEM
    // =====================================

    function removeItem(id) {

        cart = cart.filter(item => item.id !== id);

        updateCart();

    }


    // =====================================
    // AUTOMATIC PROMOTIONS
    // =====================================

    function calculateAutomaticDiscounts(subtotal) {

        let discount = 0;

        // BOGO: Buy two of the same dessert,
        // get one free.

        cart.forEach(item => {

            if (item.category === "dessert") {

                const freeDesserts = Math.floor(item.quantity / 2);

                discount += freeDesserts * item.price;

            }

        });


        // Free side on orders of $40 or more.

        if (subtotal >= 40) {

            const eligibleSides = cart.filter(
                item => item.category === "side" && item.quantity > 0
            );

            if (eligibleSides.length > 0) {

                const cheapestSide = eligibleSides.reduce(
                    (cheapest, item) =>
                        item.price < cheapest.price ? item : cheapest
                );

                discount += cheapestSide.price;

            }

        }

        return discount;

    }


    // =====================================
    // CALCULATE ORDER TOTALS
    // =====================================

    function calculateTotals() {

        const subtotal = cart.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
        );

        const automaticDiscount = calculateAutomaticDiscounts(subtotal);

        let promoDiscount = 0;

        if (appliedPromo && subtotal > 0) {

            const eligibleAmount = Math.max(
                0,
                subtotal - automaticDiscount
            );

            promoDiscount = eligibleAmount * 0.15;

        }

        const discount = Math.min(
            subtotal,
            automaticDiscount + promoDiscount
        );

        const taxableAmount = Math.max(0, subtotal - discount);

        const tax = taxableAmount * TAX_RATE;

        const total = taxableAmount + tax;

        return {
            subtotal,
            discount,
            tax,
            total
        };

    }


    // =====================================
    // UPDATE CART AND TOTALS
    // =====================================

    function updateCart() {

        displayCart();

        const totals = calculateTotals();

        subtotalElement.textContent = money(totals.subtotal);

        discountElement.textContent = "-" + money(totals.discount);

        taxElement.textContent = money(totals.tax);

        totalElement.textContent = money(totals.total);

        discountRow.hidden = totals.discount <= 0;


        // Reset promotion if the cart becomes empty.

        if (cart.length === 0) {

            appliedPromo = false;

            promoInput.value = "";

            promoMessage.textContent = "";

        }

    }


    // =====================================
    // APPLY PROMOTIONAL CODE
    // =====================================

    applyPromoButton.addEventListener("click", function () {

        const enteredCode = promoInput.value.trim().toUpperCase();

        if (cart.length === 0) {

            promoMessage.textContent =
                "Add items to your cart before applying a code.";

            appliedPromo = false;

            updateCart();

            return;

        }

        if (localStorage.getItem("lrcOrderCompleted") === "true") {

            promoMessage.textContent =
                "This offer is only available for your first order.";

            appliedPromo = false;

            updateCart();

            return;

        }

        if (enteredCode === PROMO_CODE) {

            appliedPromo = true;

            promoMessage.textContent =
                "Success! Your 15% discount has been applied.";

            promoMessage.style.color = "green";

        } else {

            appliedPromo = false;

            promoMessage.textContent =
                "Invalid promo code. Please try again.";

            promoMessage.style.color = "var(--reddish-brown)";

        }

        updateCart();

    });


    // =====================================
    // CLEAR CART
    // =====================================

    clearCartButton.addEventListener("click", function () {

        cart = [];

        appliedPromo = false;

        promoInput.value = "";

        promoMessage.textContent = "";

        checkoutMessage.textContent = "";

        updateCart();

    });


    // =====================================
    // CHECKOUT FORM
    // =====================================

    checkoutForm.addEventListener("submit", function (event) {

        event.preventDefault();

        checkoutMessage.textContent = "";

        if (cart.length === 0) {

            checkoutMessage.textContent =
                "Your cart is empty. Please add items before checking out.";

            return;

        }

        if (!checkoutForm.checkValidity()) {

            checkoutForm.reportValidity();

            return;

        }


        // Check pickup date and time.

        const pickupDate = pickupDateInput.value;

        const pickupTime = pickupTimeInput.value;

        const today = getLocalDate();

        if (pickupDate < today) {

            alert("Please select today or a future pickup date.");

            pickupDateInput.focus();

            return;

        }

        if (pickupDate === today) {

            const selectedDateTime = new Date(
                pickupDate + "T" + pickupTime
            );

            if (selectedDateTime <= new Date()) {

                alert("Please select a future pickup time.");

                pickupTimeInput.focus();

                return;

            }

        }


        // Get customer information.

        const customerName =
            document.getElementById("customer-name").value.trim();

        const customerEmail =
            document.getElementById("customer-email").value.trim();

        const customerPhone =
            document.getElementById("customer-phone").value.trim();

        const orderType =
            document.getElementById("order-type").value;

        const orderNotes =
            document.getElementById("order-notes").value.trim();


        // Calculate final totals.

        const totals = calculateTotals();


        // Save order information for the payment page.

        pendingOrder = {

            customer: customerName,

            customerEmail: customerEmail,

            customerPhone: customerPhone,

            orderType: orderType,

            date: pickupDate,

            time: pickupTime,

            notes: orderNotes,

            items: cart.map(item => ({
                name: item.name,
                quantity: item.quantity,
                price: item.price
            })),

            subtotal: totals.subtotal,

            discount: totals.discount,

            tax: totals.tax,

            total: totals.total

        };


        // Open the payment popup.

        paymentFrameReady = false;

        paymentDialog.showModal();

        paymentFrame.contentWindow.postMessage(
            { type: "LRC_PING" },
            window.location.origin
        );

    });


    // =====================================
    // PAYMENT IFRAME READY HANDSHAKE
    // =====================================

    paymentFrame.addEventListener("load", function () {

        paymentFrameReady = false;

        paymentFrame.contentWindow.postMessage(
            { type: "LRC_PING" },
            window.location.origin
        );

    });


    // =====================================
    // SEND ORDER TO PAYMENT PAGE
    // =====================================

    function sendOrderToPayment() {

        if (!pendingOrder || !paymentFrameReady) {
            return;
        }

        paymentFrame.contentWindow.postMessage(
            {
                type: "LRC_ORDER",
                order: pendingOrder
            },
            window.location.origin
        );

    }


    // =====================================
    // RECEIVE PAYMENT MESSAGES
    // =====================================

    window.addEventListener("message", function (event) {

        // Only accept messages from our own payment iframe.

        if (event.origin !== window.location.origin) {
            return;
        }

        if (event.source !== paymentFrame.contentWindow) {
            return;
        }


        // Payment page is ready.

        if (event.data && event.data.type === "LRC_PAYMENT_READY") {

            paymentFrameReady = true;

            sendOrderToPayment();

            return;

        }


        // Payment was successfully simulated.

        if (event.data && event.data.type === "LRC_PAYMENT_SUCCESS") {

            if (!pendingOrder) {
                return;
            }

            showOrderConfirmation(pendingOrder);

            paymentDialog.close();

            pendingOrder = null;

        }

    });


    // =====================================
    // ORDER CONFIRMATION
    // =====================================

    function showOrderConfirmation(order) {

        confirmationMessage.textContent =
            "Thank you, " + order.customer +
            "! Your order has been confirmed.";


        // Display ordered items.

        confirmationItems.innerHTML = "";

        order.items.forEach(item => {

            const itemRow = document.createElement("div");
            itemRow.className = "summary-row";

            const itemName = document.createElement("span");

            itemName.textContent =
                item.name + " × " + item.quantity;

            const itemPrice = document.createElement("span");

            itemPrice.textContent =
                money(item.price * item.quantity);

            itemRow.appendChild(itemName);
            itemRow.appendChild(itemPrice);

            confirmationItems.appendChild(itemRow);

        });


        // Display final totals.

        confirmationSubtotal.textContent = money(order.subtotal);

        confirmationDiscount.textContent =
            "-" + money(order.discount);

        confirmationTax.textContent = money(order.tax);

        confirmationTotal.textContent = money(order.total);


        // Mark the first order as completed.

        localStorage.setItem("lrcOrderCompleted", "true");


        // Clear the cart after successful payment.

        cart = [];

        appliedPromo = false;

        promoInput.value = "";

        promoMessage.textContent = "";

        checkoutForm.reset();

        checkoutMessage.textContent = "";

        updateCart();


        // Display confirmation.

        confirmationSection.hidden = false;

        confirmationSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }


    // =====================================
    // CLOSE PAYMENT WINDOW
    // =====================================

    closePaymentButton.addEventListener("click", function () {

        paymentDialog.close();

    });


    // Close dialog when clicking outside its content.

    paymentDialog.addEventListener("click", function (event) {

        if (event.target === paymentDialog) {
            paymentDialog.close();
        }

    });


    // =====================================
    // CONTINUE SHOPPING
    // =====================================

    continueShoppingButton.addEventListener("click", function () {

        confirmationSection.hidden = true;

        document.getElementById("menu").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });


    // =====================================
    // INITIALIZE CART
    // =====================================

    updateCart();

});