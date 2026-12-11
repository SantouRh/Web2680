
// Display the last updated date on the About page

document.addEventListener("DOMContentLoaded", function () {

    const dateElement = document.getElementById("about-last-updated");

    if (dateElement) {

        const lastUpdated = new Date(document.lastModified);

        dateElement.textContent = lastUpdated.toLocaleDateString("en-CA", {
            year: "numeric",
            month: "long",
            day: "numeric"
        });

        dateElement.dateTime = lastUpdated.toISOString().split("T")[0];
    }

});
