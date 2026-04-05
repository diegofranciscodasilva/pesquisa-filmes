const searchInput = document.getElementById("search")

searchInput.addEventListener("input", (e) => {
    const value = formatString(e.target.value)

    const items = document.querySelectorAll(".items .item")

    const noResult = document.getElementById("no_results")
    let hasResult = false

    if (value !== "") {
        items.forEach((item) => {
            const itemTitle = item.querySelector(".item-title").textContent
            const itemSubtitle = item.querySelector(".item-subtitle").textContent
            const itemDescription = item.querySelector(".item-description").textContent

            if (formatString(itemTitle).indexOf(value) !== -1 || formatString(itemSubtitle).indexOf(value) !== -1 || formatString(itemDescription).indexOf(value) !== -1) {
                item.style.display = "flex"
                hasResult = true
            } else {
                item.style.display = "none"
            }
        })
        if (hasResult) {
            noResult.style.display = "none"
        } else {
            noResult.style.display = "block"
        }
    } else {
        items.forEach((item) => item.style.display = "flex")
        noResult.style.display = "none"
    }
})

function formatString(value) {
    return value.toLowerCase().trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
}
