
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


    // =====================================
    // ADD ITEMS TO CART
    // =====================================

    document.querySelectorAll(".add-to-cart").forEach(button => {

        button.addEventListener("click", function () {

            const id = this.dataset.id;
            const name = this.dataset.name;
            const price = Number(this.dataset.price);

            const existingItem = cart.find(item => item.id === id);

            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({
                    id: id,
                    name: name,
                    price: price,
                    quantity: 1
                });
            }

            updateCart();

            // Feedback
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

            const quantity = document.createElement("span");
            quantity.textContent = item.quantity;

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

    }


    // =====================================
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

        item.quantity += amount;

        if (item.quantity <= 0) {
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

    });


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

    });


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
    checkoutForm.addEventListener("submit", function (event) {

        event.preventDefault();

        checkoutMessage.textContent = "";

        if (cart.length === 0) {
            checkoutMessage.textContent = "Please add an item to your cart first.";
            return;
        }

        if (!checkoutForm.checkValidity()) {
            checkoutForm.reportValidity();
            return;
        }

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

        paymentFrame.contentWindow.postMessage(
            {
                type: "LRC_ORDER",
                order: pendingOrder
            },
            window.location.origin
        );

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
