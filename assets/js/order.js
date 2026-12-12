
<<<<<<< Updated upstream
<<<<<<< Updated upstream
// =====================================
// LRC KITCHEN - ORDER ONLINE
// Shopping Cart and Checkout
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    // Shopping cart
    let cart = [];

    // Tax rate (demo calculation)
    const TAX_RATE = 0.05;

    // HTML elements
    const cartItems = document.getElementById("cart-items");
    const subtotalElement = document.getElementById("subtotal");
    const taxElement = document.getElementById("tax");
    const totalElement = document.getElementById("total");

    const checkoutButton = document.getElementById("checkout-button");
    const checkoutMessage = document.getElementById("checkout-message");

    const orderType = document.getElementById("order-type");

    const paymentSection = document.getElementById("payment-section");
    const paymentFrame = document.getElementById("payment-frame");
=======
/* =========================================
   LRC KITCHEN - ORDER ONLINE
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // ELEMENTS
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


    // =====================================
    // CART VARIABLES
    // =====================================

    let cart = [];
    let appliedPromo = false;

    let pendingOrder = null;
    let paymentFrameReady = false;

    const TAX_RATE = 0.05;
    const PROMO_CODE = "WELCOME15";

    const money = amount => "$" + amount.toFixed(2);


    // =====================================
    // DATE VALIDATION
    // =====================================

    const pickupDateInput = document.getElementById("pickup-date");

    if (pickupDateInput) {
        const today = new Date();
        const localDate = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

        pickupDateInput.min = localDate;
    }
>>>>>>> Stashed changes


    // =====================================
    // ADD ITEMS TO CART
    // =====================================

<<<<<<< Updated upstream
    document.querySelectorAll(".add-to-cart").forEach(button => {
=======
    addToCartButtons.forEach(button => {
>>>>>>> Stashed changes

        button.addEventListener("click", function () {

            const id = this.dataset.id;
            const name = this.dataset.name;
            const price = Number(this.dataset.price);
<<<<<<< Updated upstream
=======
            const category = this.dataset.category;

            if (!id || !name || !Number.isFinite(price)) {
                return;
            }
>>>>>>> Stashed changes

            const existingItem = cart.find(item => item.id === id);

            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({
                    id: id,
                    name: name,
                    price: price,
<<<<<<< Updated upstream
=======
                    category: category,
>>>>>>> Stashed changes
                    quantity: 1
                });
            }

            updateCart();

<<<<<<< Updated upstream
            // Feedback
=======
>>>>>>> Stashed changes
            const originalText = this.textContent;
            this.textContent = "Added!";

            setTimeout(() => {
                this.textContent = originalText;
            }, 800);

        });

    });


    // =====================================
<<<<<<< Updated upstream
    // DISPLAY SHOPPING CART
    // =====================================
=======
document.addEventListener("DOMContentLoaded", function () {

    const cart = [];

    const cartItems = document.getElementById("cart-items");
    const cartEmpty = document.getElementById("cart-empty");

    const subtotalElement = document.getElementById("cart-subtotal");
    const taxElement = document.getElementById("cart-tax");
    const totalElement = document.getElementById("cart-total");

    const checkoutForm = document.getElementById("checkout-form");
    const checkoutMessage = document.getElementById("checkout-message");

    const paymentDialog = document.getElementById("payment-dialog");
    const paymentFrame = document.getElementById("payment-frame");
    const closePayment = document.getElementById("close-payment");

    const dateInput = document.getElementById("pickup-date");

    let pendingOrder = null;

    const TAX_RATE = 0.05;

    function money(amount) {
        return "$" + amount.toFixed(2);
    }

    function getSubtotal() {
        return cart.reduce(function (sum, item) {
            return sum + item.price * item.quantity;
        }, 0);
    }
>>>>>>> Stashed changes

    function updateCart() {

        cartItems.innerHTML = "";

<<<<<<< Updated upstream
        if (cart.length === 0) {

            cartItems.innerHTML = `
                <p class="empty-cart">
                    Your cart is empty. Add something delicious!
                </p>
            `;

        } else {

            cart.forEach(item => {

                const itemElement = document.createElement("div");

                itemElement.className = "cart-item";

                itemElement.innerHTML = `
                    <div>
                        <h4>${item.name}</h4>
                        <p>$${item.price.toFixed(2)} each</p>
                    </div>

                    <div class="quantity-controls">

                        <button type="button"
                            data-id="${item.id}"
                            data-action="decrease"
                            aria-label="Decrease ${item.name} quantity">
                            −
                        </button>

                        <span>${item.quantity}</span>

                        <button type="button"
                            data-id="${item.id}"
                            data-action="increase"
                            aria-label="Increase ${item.name} quantity">
                            +
                        </button>

                    </div>

                    <strong>
                        $${(item.price * item.quantity).toFixed(2)}
                    </strong>

                    <button type="button"
                        class="remove-item"
                        data-id="${item.id}">
                        Remove
                    </button>
                `;

                cartItems.appendChild(itemElement);

            });

        }

        updateTotals();

    }


    // =====================================
    // QUANTITY AND REMOVE BUTTONS
    // =====================================

    cartItems.addEventListener("click", function (event) {

        const button = event.target.closest("button");

        if (!button) return;

        const id = button.dataset.id;

        if (button.classList.contains("remove-item")) {

            cart = cart.filter(item => item.id !== id);

        } else {

            const action = button.dataset.action;

            const item = cart.find(item => item.id === id);

            if (!item) return;

            if (action === "increase") {
                item.quantity++;
            }

            if (action === "decrease") {
                item.quantity--;

                if (item.quantity <= 0) {
                    cart = cart.filter(item => item.id !== id);
                }
            }

=======
        cart.forEach(function (item) {

            const row = document.createElement("tr");

            const itemCell = document.createElement("td");
            itemCell.textContent = item.name;

            const quantityCell = document.createElement("td");

            const controls = document.createElement("div");
            controls.className = "quantity-controls";

            const decrease = document.createElement("button");
            decrease.type = "button";
            decrease.textContent = "−";
            decrease.setAttribute("aria-label", "Decrease " + item.name);
=======
    // DISPLAY CART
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

            const itemInfo = document.createElement("div");
            itemInfo.className = "cart-item-info";

            const itemName = document.createElement("h4");
            itemName.textContent = item.name;

            const itemPrice = document.createElement("p");
            itemPrice.textContent = money(item.price) + " each";

            itemInfo.appendChild(itemName);
            itemInfo.appendChild(itemPrice);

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
>>>>>>> Stashed changes

            const quantity = document.createElement("span");
            quantity.textContent = item.quantity;

<<<<<<< Updated upstream
            const increase = document.createElement("button");
            increase.type = "button";
            increase.textContent = "+";
            increase.setAttribute("aria-label", "Increase " + item.name);

            decrease.addEventListener("click", function () {
                changeQuantity(item.id, -1);
            });

            increase.addEventListener("click", function () {
                changeQuantity(item.id, 1);
            });

            controls.append(decrease, quantity, increase);
            quantityCell.appendChild(controls);

            const priceCell = document.createElement("td");
            priceCell.textContent = money(item.price * item.quantity);

            const removeButton = document.createElement("button");
            removeButton.type = "button";
            removeButton.className = "remove-item";
            removeButton.textContent = "Remove";

            removeButton.addEventListener("click", function () {
                removeItem(item.id);
            });

            priceCell.appendChild(removeButton);

            row.append(itemCell, quantityCell, priceCell);
            cartItems.appendChild(row);
        });

        const subtotal = getSubtotal();
        const tax = subtotal * TAX_RATE;
        const total = subtotal + tax;

        subtotalElement.textContent = money(subtotal);
        taxElement.textContent = money(tax);
        totalElement.textContent = money(total);

        cartEmpty.hidden = cart.length > 0;

        document.getElementById("checkout-button").disabled = cart.length === 0;
    }


    function addItem(button) {

        const id = button.dataset.id;
        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        const existingItem = cart.find(function (item) {
            return item.id === id;
        });

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                id: id,
                name: name,
                price: price,
                quantity: 1
            });
>>>>>>> Stashed changes
        }

        updateCart();

<<<<<<< Updated upstream
        // Hide payment if cart changes
        paymentSection.hidden = true;

        checkoutMessage.textContent = "";

    });


    // =====================================
    // CALCULATE SUBTOTAL, TAX AND TOTAL
    // =====================================

    function updateTotals() {

        const subtotal = cart.reduce((sum, item) => {
            return sum + (item.price * item.quantity);
        }, 0);

        const tax = subtotal * TAX_RATE;

        const total = subtotal + tax;

        subtotalElement.textContent = "$" + subtotal.toFixed(2);

        taxElement.textContent = "$" + tax.toFixed(2);

        totalElement.textContent = "$" + total.toFixed(2);

=======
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

            const itemTotal = document.createElement("span");
            itemTotal.className = "cart-item-price";
            itemTotal.textContent = money(item.price * item.quantity);

            cartItem.appendChild(itemInfo);
            cartItem.appendChild(controls);
            cartItem.appendChild(itemTotal);

            cartItemsElement.appendChild(cartItem);

        });

>>>>>>> Stashed changes
    }


    // =====================================
<<<<<<< Updated upstream
    // PROCEED TO CHECKOUT
    // =====================================

    checkoutButton.addEventListener("click", function () {

        if (cart.length === 0) {

            checkoutMessage.textContent =
                "Please add at least one item to your cart.";

            paymentSection.hidden = true;

            return;
        }

        const selectedOrderType = orderType.value;

        checkoutMessage.textContent =
            "Your " + selectedOrderType.toLowerCase() +
            " order is ready for payment.";

        // Display payment iframe
        paymentSection.hidden = false;

        // Pass order information to payment page
        paymentFrame.contentWindow.postMessage({

            type: "LRC_ORDER",

            orderType: selectedOrderType,

            items: cart,

            subtotal: Number(
                subtotalElement.textContent.replace("$", "")
            ),

            tax: Number(
                taxElement.textContent.replace("$", "")
            ),

            total: Number(
                totalElement.textContent.replace("$", "")
            )

        }, window.location.origin);

        // Scroll to payment section
        paymentSection.scrollIntoView({
            behavior: "smooth"
=======
        checkoutMessage.textContent = name + " added to your cart.";
    }


    function changeQuantity(id, amount) {

        const item = cart.find(function (product) {
            return product.id === id;
        });

        if (!item) return;
=======
    // CHANGE ITEM QUANTITY
    // =====================================

    function changeQuantity(id, amount) {

        const item = cart.find(product => product.id === id);

        if (!item) {
            return;
        }
>>>>>>> Stashed changes

        item.quantity += amount;

        if (item.quantity <= 0) {
<<<<<<< Updated upstream
            removeItem(id);
        } else {
            updateCart();
        }
    }


    function removeItem(id) {

        const index = cart.findIndex(function (item) {
            return item.id === id;
        });

        if (index !== -1) {
            cart.splice(index, 1);
        }

        updateCart();
    }


    function clearCart() {
        cart.length = 0;
        updateCart();
        checkoutMessage.textContent = "Your cart has been cleared.";
    }


    // Add-to-cart buttons
    document.querySelectorAll(".add-to-cart").forEach(function (button) {

        button.addEventListener("click", function () {
            addItem(button);
>>>>>>> Stashed changes
        });
=======
            cart = cart.filter(product => product.id !== id);
        }

        updateCart();
    }


    // =====================================
    // AUTOMATIC PROMOTIONS
    // =====================================

    function calculateAutomaticDiscounts(subtotal) {

        let discount = 0;

        // BOGO: One free dessert for every two
        // of the same dessert.

        cart.forEach(item => {

            if (item.category === "dessert") {

                const freeDesserts = Math.floor(item.quantity / 2);

                discount += freeDesserts * item.price;
            }

        });


        // Free side when the original subtotal
        // is at least $40.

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
            automaticDiscount,
            promoDiscount,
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

        // Remove coupon if cart becomes empty.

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
            promoMessage.textContent = "Add items to your cart first.";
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
>>>>>>> Stashed changes

    });


<<<<<<< Updated upstream
<<<<<<< Updated upstream
    // =====================================
    // RECEIVE PAYMENT RESULT
    // =====================================

    window.addEventListener("message", function (event) {

        if (event.origin !== window.location.origin) return;

        if (event.data.type === "LRC_PAYMENT_SUCCESS") {

            checkoutMessage.textContent =
                "Demo payment successful! Your order has been confirmed.";

            // Clear cart
            cart = [];

            updateCart();

            // Hide payment section
            paymentSection.hidden = true;

        }
=======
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
>>>>>>> Stashed changes

    });


<<<<<<< Updated upstream
    // Initial cart display
    updateCart();

});
=======
    // Clear cart
    document.getElementById("clear-cart").addEventListener("click", clearCart);


    // Prevent selecting a date in the past
    const today = new Date();
    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    dateInput.min = localToday;


    // Checkout form
=======
    // =====================================
    // CHECKOUT FORM
    // =====================================

>>>>>>> Stashed changes
    checkoutForm.addEventListener("submit", function (event) {

        event.preventDefault();

        checkoutMessage.textContent = "";

        if (cart.length === 0) {
<<<<<<< Updated upstream
            checkoutMessage.textContent = "Please add an item to your cart first.";
=======

            checkoutMessage.textContent =
                "Your cart is empty. Please add items before checking out.";

>>>>>>> Stashed changes
            return;
        }

        if (!checkoutForm.checkValidity()) {
<<<<<<< Updated upstream
=======

>>>>>>> Stashed changes
            checkoutForm.reportValidity();
            return;
        }

<<<<<<< Updated upstream
        const selectedDate = new Date(dateInput.value + "T00:00:00");

        const selectedTime = document.getElementById("pickup-time").value;

        if (dateInput.value < localToday) {
            alert("Please select today or a future date.");
            dateInput.focus();
            return;
        }

        if (dateInput.value === localToday) {
            const now = new Date();
            const selectedDateTime = new Date(dateInput.value + "T" + selectedTime);

            if (selectedDateTime <= now) {
                alert("Please select a future time.");
                document.getElementById("pickup-time").focus();
                return;
            }
        }

        pendingOrder = {
            customer: document.getElementById("customer-name").value.trim(),
            email: document.getElementById("customer-email").value.trim(),
            phone: document.getElementById("customer-phone").value.trim(),
            orderType: document.getElementById("order-type").value,
            date: dateInput.value,
            time: selectedTime,
            notes: document.getElementById("order-notes").value.trim(),
            items: cart.map(function (item) {
                return {
                    name: item.name,
                    quantity: item.quantity,
                    price: item.price
                };
            }),
            subtotal: getSubtotal(),
            tax: getSubtotal() * TAX_RATE,
            total: getSubtotal() * (1 + TAX_RATE)
        };

        paymentDialog.showModal();

=======
        const customerName =
            document.getElementById("customer-name").value.trim();

        const customerEmail =
            document.getElementById("customer-email").value.trim();

        const customerPhone =
            document.getElementById("customer-phone").value.trim();

        const orderType =
            document.getElementById("order-type").value;

        const pickupDate =
            document.getElementById("pickup-date").value;

        const pickupTime =
            document.getElementById("pickup-time").value;

        const orderNotes =
            document.getElementById("order-notes").value.trim();


        if (
            !customerName ||
            !customerEmail ||
            !customerPhone ||
            !orderType ||
            !pickupDate ||
            !pickupTime
        ) {

            checkoutMessage.textContent =
                "Please complete all required fields.";

            return;
        }


        const totals = calculateTotals();


        // Prepare order information for payment.js.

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

        // Ask the iframe whether its payment page is ready.
        // It will respond with LRC_PAYMENT_READY.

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

>>>>>>> Stashed changes
        paymentFrame.contentWindow.postMessage(
            {
                type: "LRC_ORDER",
                order: pendingOrder
            },
            window.location.origin
        );

<<<<<<< Updated upstream
    });


    // Close payment modal
    closePayment.addEventListener("click", function () {
        paymentDialog.close();
    });

    paymentDialog.addEventListener("click", function (event) {
        if (event.target === paymentDialog) {
            paymentDialog.close();
        }
    });


    window.addEventListener("message", function (event) {
    if (event.origin !== window.location.origin) return;

    if (event.data.type === "LRC_PAYMENT_SUCCESS") {
        paymentDialog.close();

        // Display confirmation details
        document.getElementById("confirmation-message").textContent =
            "Thank you, " + pendingOrder.customer +
            "! Your order has been placed successfully.";

        const confirmationItems =
            document.getElementById("confirmation-items");

        confirmationItems.innerHTML = "";

        pendingOrder.items.forEach(function (item) {
            const itemRow = document.createElement("div");
            itemRow.className = "confirmation-item";

            const itemName = document.createElement("span");
            itemName.textContent = item.name + " × " + item.quantity;

            const itemPrice = document.createElement("span");
            itemPrice.textContent =
                "$" + (item.price * item.quantity).toFixed(2);

            itemRow.appendChild(itemName);
            itemRow.appendChild(itemPrice);
            confirmationItems.appendChild(itemRow);
        });

        document.getElementById("confirmation-total").textContent =
            "$" + pendingOrder.total.toFixed(2);

        document.getElementById("order-confirmation").hidden = false;

        // Reset checkout for the next customer
        cart = [];
        updateCart();

        orderForm.reset();
        pendingOrder = null;
    }
});


    // Last updated date
    const updatedElement = document.getElementById("order-last-updated");

    if (updatedElement) {
        const updated = new Date(document.lastModified);

        updatedElement.textContent = updated.toLocaleDateString("en-CA", {
            year: "numeric",
            month: "long",
            day: "numeric"
        });

        updatedElement.dateTime = updated.toISOString().split("T")[0];
    }


    updateCart();

});

document.getElementById("continue-shopping").addEventListener("click", function () {
    document.getElementById("order-confirmation").hidden = true;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
>>>>>>> Stashed changes
=======
    }


    // =====================================
    // RECEIVE PAYMENT MESSAGES
    // =====================================

    window.addEventListener("message", function (event) {

        // Only accept messages from our own website
        // and from the payment iframe.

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
    // INITIALIZE
    // =====================================

    updateCart();

});
>>>>>>> Stashed changes
