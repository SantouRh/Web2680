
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

    });


    // Simulate payment
    paymentForm.addEventListener("submit", function (event) {

        event.preventDefault();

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
