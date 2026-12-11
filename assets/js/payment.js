<<<<<<< Updated upstream

// =====================================
// LRC KITCHEN - DEMO PAYMENT
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    const paymentItems = document.getElementById("payment-items");

    const subtotalElement =
        document.getElementById("payment-subtotal");

    const taxElement =
        document.getElementById("payment-tax");

    const totalElement =
        document.getElementById("payment-total");

    const orderTypeElement =
        document.getElementById("payment-order-type");

    const paymentForm =
        document.getElementById("demo-payment-form");

    const paymentMessage =
        document.getElementById("payment-message");


    // Receive order information from the parent page
    window.addEventListener("message", function (event) {

        if (event.origin !== window.location.origin) return;

        if (!event.data || event.data.type !== "LRC_ORDER") return;

        const order = event.data;

        // Display ordered items
        paymentItems.innerHTML = "";

        order.items.forEach(item => {

            const itemElement = document.createElement("div");

            itemElement.className = "payment-item";

            const name = document.createElement("span");
            name.textContent =
                item.name + " × " + item.quantity;

            const price = document.createElement("strong");
            price.textContent =
                "$" + (item.price * item.quantity).toFixed(2);

            itemElement.append(name, price);

            paymentItems.appendChild(itemElement);

        });

        // Display totals
        subtotalElement.textContent =
            "$" + order.subtotal.toFixed(2);

        taxElement.textContent =
            "$" + order.tax.toFixed(2);

        totalElement.textContent =
            "$" + order.total.toFixed(2);

        orderTypeElement.textContent = order.orderType;

        paymentMessage.textContent = "";
=======
document.addEventListener("DOMContentLoaded", function () {

    const paymentForm = document.getElementById("payment-form");
    const paymentMessage = document.getElementById("payment-message");

    const cardNumber = document.getElementById("card-number");
    const expiryInput = document.getElementById("card-expiry");
    const payButton = document.getElementById("pay-button");

    let orderReceived = false;

    const currentDate = new Date();

    const currentMonth =
        currentDate.getFullYear() + "-" +
        String(currentDate.getMonth() + 1).padStart(2, "0");

    expiryInput.min = currentMonth;


    // Receive order information from order.html
    window.addEventListener("message", function (event) {

        if (event.origin !== window.location.origin) return;
        if (event.source !== window.parent) return;

        if (event.data && event.data.type === "LRC_ORDER") {

            const order = event.data.order;

            orderReceived = true;

            paymentForm.reset();

            paymentMessage.textContent = "";

            payButton.disabled = false;
            payButton.textContent = "Complete Payment";


            // Customer information
            document.getElementById("payment-customer").textContent =
                "Customer: " + order.customer;

            document.getElementById("payment-order-type").textContent =
                "Order type: " + order.orderType +
                " | Date: " + order.date +
                " | Time: " + order.time;


            // Display ordered items
            const itemsContainer =
                document.getElementById("payment-items");

            itemsContainer.innerHTML = "";

            order.items.forEach(function (item) {

                const row = document.createElement("div");
                row.className = "payment-item";

                const name = document.createElement("span");

                name.textContent =
                    item.name + " × " + item.quantity;

                const price = document.createElement("span");

                price.textContent =
                    "$" + (item.price * item.quantity).toFixed(2);

                row.append(name, price);

                itemsContainer.appendChild(row);

            });


            // Display payment breakdown
            document.getElementById("payment-subtotal").textContent =
                "$" + order.subtotal.toFixed(2);

            document.getElementById("payment-discount").textContent =
                "-$" + order.discount.toFixed(2);

            document.getElementById("payment-tax").textContent =
                "$" + order.tax.toFixed(2);

            document.getElementById("payment-total").textContent =
                "$" + order.total.toFixed(2);

        }
>>>>>>> Stashed changes

    });


<<<<<<< Updated upstream
    // Simulate payment
=======
    // Format card number into groups of four digits
    cardNumber.addEventListener("input", function () {

        const digits = cardNumber.value
            .replace(/\D/g, "")
            .slice(0, 19);

        cardNumber.value =
            digits.replace(/(.{4})/g, "$1 ").trim();

    });


    // Handle payment submission
>>>>>>> Stashed changes
    paymentForm.addEventListener("submit", function (event) {

        event.preventDefault();

<<<<<<< Updated upstream
        paymentMessage.textContent =
            "Processing demo payment...";

        // No actual payment is processed
        setTimeout(function () {

            paymentMessage.textContent =
                "Demo payment successful! Thank you for your order.";

            // Notify the parent order page
            window.parent.postMessage({

                type: "LRC_PAYMENT_SUCCESS"

            }, window.location.origin);

        }, 1000);

    });

});
=======
        if (!orderReceived) {

            paymentMessage.textContent =
                "Please return to your order and try again.";

            return;
        }


        if (!paymentForm.checkValidity()) {

            paymentForm.reportValidity();

            return;
        }


        // Validate card number length
        const digits = cardNumber.value.replace(/\s/g, "");

        if (digits.length < 13 || digits.length > 19) {

            cardNumber.setCustomValidity(
                "Enter a valid card number."
            );

            cardNumber.reportValidity();

            cardNumber.setCustomValidity("");

            return;
        }


        // Validate expiry date
        if (expiryInput.value < currentMonth) {

            expiryInput.setCustomValidity(
                "Please enter a valid expiry date."
            );

            expiryInput.reportValidity();

            expiryInput.setCustomValidity("");

            return;
        }


        // Simulated payment confirmation
        paymentMessage.textContent =
            "Payment successful!";

        payButton.disabled = true;
        payButton.textContent = "Payment Complete";


        // Notify order.html
        window.parent.postMessage(
            { type: "LRC_PAYMENT_SUCCESS" },
            window.location.origin
        );

        orderReceived = false;

    });

});
>>>>>>> Stashed changes
