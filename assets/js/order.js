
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

    function updateCart() {

        cartItems.innerHTML = "";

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

        }

        updateCart();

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
        });

    });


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
