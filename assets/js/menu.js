function filterMenu(diet) {
    let items = document.querySelectorAll(".menuItem");

    items.forEach(item => {
        if (diet === "all" || item.classList.contains(diet)) {
            item.style.display = "";
        } else {
            item.style.display = "none";
        }
    });
}