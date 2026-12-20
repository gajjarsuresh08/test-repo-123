
let cartCount = 0;

function addToCart(product, price) {

    cartCount++;

    document.getElementById("cart-count").innerText = cartCount;

    alert(product + " Cart added ");

}

function searchProducts() {

    let input = document.getElementById("searchInput")
        .value.toLowerCase();

    let products = document.querySelectorAll(".product");

    products.forEach(function(product) {

        let name = product.innerText.toLowerCase();

        if (name.includes(input)) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }

    });

}

function searchProducts() {

    let input = document.getElementById("searchInput")
        .value.toLowerCase().trim();

    let products = document.querySelectorAll(".product");

    products.forEach(function(product) {

        let name = product.querySelector("h3")
            .innerText.toLowerCase();

        if (name.includes(input)) {
            product.style.display = "";
        } else {
            product.style.display = "none";
        }

    });

}
