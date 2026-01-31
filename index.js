 
    let input = document.querySelector("#searchInput");
    let products = document.querySelectorAll(".product");

    input.addEventListener("keyup", function () {
        const filter = input.value.toLowerCase().trim();

        products.forEach((product) => {
            const text = product.textContent.toLowerCase();

            if (filter !== "" && text.includes(filter)) {
                product.style.display = "block";
            } else {
                product.style.display = "none";
            }
        })
    })


    // Wait until the page loads
    document.addEventListener("DOMContentLoaded", function() {
        // Select all remove buttons
        const removeButtons = document.querySelectorAll(".fa-times-circle");

        removeButtons.forEach(button => {
            button.addEventListener("click", function(event) {
                event.preventDefault(); // prevent link refresh
                const row = button.closest("tr"); // find the closest table row
                row.remove(); // delete the row
            });
        });
    });
