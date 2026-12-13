document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactForm");
    const errors = document.getElementById("errors");

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        let errorMessage = "";

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (name === "") {
            errorMessage += "Please enter your name.<br>";
        }

        if (email === "") {
            errorMessage += "Please enter your email.<br>";
        } else if (!email.includes("@")) {
            errorMessage += "Please enter a valid email address.<br>";
        }

        if (message === "") {
            errorMessage += "Please enter a message.<br>";
        }

        if (errorMessage !== "") {
            errors.innerHTML = errorMessage;
            errors.style.color = "red";
        } else {
            errors.innerHTML = "Message submitted successfully!";
            errors.style.color = "green";

            form.reset();
        }
    });
});