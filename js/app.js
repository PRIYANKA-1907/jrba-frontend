// app.js - product listing and filter logic (Task 2)

const productGrid = document.getElementById("product-grid");
const searchInput = document.getElementById("search-input");
const filterButtons = document.getElementById("filter-buttons");
const resultCount = document.getElementById("result-count");
const statusElement = document.getElementById("status");

let products = [];
let selectedCategory = "All";

function formatIndianCurrency(amount) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        minimumFractionDigits: 2
    }).format(amount);
}

function displayProducts(productList) {
    productGrid.innerHTML = "";

    if (productList.length === 0) {
        resultCount.textContent = "Showing 0 of " + products.length + " products";
        statusElement.textContent = "No products match your search or category filter.";
        return;
    }

    statusElement.textContent = "";
    resultCount.textContent = "Showing " + productList.length + " of " + products.length + " products";

    productList.forEach(function (product) {
        const article = document.createElement("article");
        article.className = "product-card";

        const image = document.createElement("img");
        image.className = "product-image";
        image.src = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(
            '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="180"><rect width="300" height="180" fill="#C8E6C9"/><text x="150" y="90" text-anchor="middle" font-family="Arial" font-size="20" fill="#2E7D32">' + product.id + '</text></svg>'
        );
        image.alt = product.name;

        const name = document.createElement("h3");
        name.textContent = product.name;

        const category = document.createElement("p");
        category.className = "product-category";
        category.textContent = "Category: " + product.category;

        const price = document.createElement("p");
        price.className = "price";
        price.textContent = formatIndianCurrency(product.price);

        const stock = document.createElement("p");
        stock.className = product.inStock ? "stock in-stock" : "stock out-of-stock";
        stock.textContent = product.inStock ? "In Stock" : "Out of Stock";
        stock.setAttribute("aria-live", "polite");

        const addButton = document.createElement("button");
        addButton.type = "button";
        addButton.className = "add-to-cart";
        addButton.textContent = product.inStock ? "Add to Cart" : "Unavailable";
        addButton.disabled = !product.inStock;

        if (!product.inStock) {
            addButton.setAttribute("aria-label", product.name + " is out of stock and unavailable");
        } else {
            addButton.setAttribute("aria-label", "Add " + product.name + " to cart");
        }

        addButton.addEventListener("click", function () {
            if (!product.inStock) {
                statusElement.textContent = product.name + " is out of stock.";
                return;
            }

            window.ThendralCart.addToCart(product);
        });

        article.appendChild(image);
        article.appendChild(name);
        article.appendChild(category);
        article.appendChild(price);
        article.appendChild(stock);
        article.appendChild(addButton);
        productGrid.appendChild(article);
    });
}

function applyFilters() {
    const searchText = searchInput.value.trim().toLowerCase();

    const filteredProducts = products.filter(function (product) {
        const matchesName = product.name.toLowerCase().includes(searchText);
        const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
        return matchesName && matchesCategory;
    });

    displayProducts(filteredProducts);
}

async function loadProducts() {
    productGrid.innerHTML = "";
    resultCount.textContent = "";
    statusElement.textContent = "Loading products...";

    try {
        const response = await fetch("data/products.json");

        if (!response.ok) {
            throw new Error("Unable to load products.");
        }

        products = await response.json();
        applyFilters();
    } catch (error) {
        statusElement.textContent = "Error loading products. Please try again.";
        resultCount.textContent = "Showing 0 of 0 products";
        console.error(error);
    }
}

searchInput.addEventListener("input", applyFilters);

filterButtons.addEventListener("click", function (event) {
    if (event.target.tagName !== "BUTTON") {
        return;
    }

    const buttons = filterButtons.querySelectorAll("button");
    buttons.forEach(function (button) {
        button.classList.remove("active");
        button.setAttribute("aria-pressed", "false");
    });

    event.target.classList.add("active");
    event.target.setAttribute("aria-pressed", "true");
    selectedCategory = event.target.textContent.trim();
    applyFilters();
});

loadProducts();
