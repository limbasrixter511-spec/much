
// =====================================
// HOW MUCH? - PRICE FINDER
// =====================================

// Sample products and store offers

const defaultProducts = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "Electronics",
        image: "https://share.google/6OgxiHGVB6xSXTJpa",
        offers: [
            { id: 101, store: "Shopee", price: 899, link: "" },
            { id: 102, store: "Lazada", price: 999, link: "" },
            { id: 103, store: "Tech Store", price: 850, link: "" }
        ]
    },
    {
        id: 2,
        name: "Smart Watch",
        category: "Electronics",
        image: "https://placehold.co/400x250/211337/ffffff?text=Smart+Watch",
        offers: [
            { id: 201, store: "Shopee", price: 1299, link: "" },
            { id: 202, store: "Lazada", price: 1199, link: "" },
            { id: 203, store: "Gadget Shop", price: 1399, link: "" }
        ]
    },
    {
        id: 3,
        name: "Classic T-Shirt",
        category: "Clothing",
        image: "https://placehold.co/400x250/211337/ffffff?text=T-Shirt",
        offers: [
            { id: 301, store: "Shopee", price: 250, link: "" },
            { id: 302, store: "Lazada", price: 350, link: "" }
        ]
    },
    {
        id: 4,
        name: "Backpack",
        category: "Accessories",
        image: "https://placehold.co/400x250/211337/ffffff?text=Backpack",
        offers: [
            { id: 401, store: "Shopee", price: 750, link: "" },
            { id: 402, store: "Lazada", price: 699, link: "" }
        ]
    },
    {
        id: 5,
        name: "Chocolate Bar",
        category: "Food",
        image: "https://placehold.co/400x250/211337/ffffff?text=Chocolate",
        offers: [
            { id: 501, store: "Mini Grocery", price: 65, link: "" },
            { id: 502, store: "Supermarket", price: 72, link: "" }
        ]
    },
    {
        id: 6,
        name: "Desk Lamp",
        category: "Home",
        image: "https://placehold.co/400x250/211337/ffffff?text=Desk+Lamp",
        offers: [
            { id: 601, store: "Shopee", price: 450, link: "" },
            { id: 602, store: "Lazada", price: 399, link: "" }
        ]
    }
];

// =====================================
// LOCAL STORAGE
// =====================================

const STORAGE_KEY = "howMuchProducts";

let products;

try {
    const savedProducts = localStorage.getItem(STORAGE_KEY);
    products = savedProducts
        ? JSON.parse(savedProducts)
        : structuredClone(defaultProducts);

    if (!Array.isArray(products)) {
        throw new Error("Invalid product data");
    }
} catch (error) {
    products = structuredClone(defaultProducts);
}

function saveProducts() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

// =====================================
// HELPER FUNCTIONS
// =====================================

function formatPrice(price) {
    return "₱" + Number(price).toLocaleString("en-PH", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function cheapestOffer(product) {
    if (!product.offers || product.offers.length === 0) {
        return null;
    }

    return [...product.offers].sort(
        (a, b) => Number(a.price) - Number(b.price)
    )[0];
}

function safeImage(image) {
    try {
        const url = new URL(image);

        if (url.protocol === "https:" || url.protocol === "http:") {
            return url.href;
        }
    } catch (error) {}

    return "https://placehold.co/400x250/211337/ffffff?text=No+Image";
}

function safeLink(link) {
    try {
        const url = new URL(link);

        if (url.protocol === "https:" || url.protocol === "http:") {
            return url.href;
        }
    } catch (error) {}

    return "";
}

// =====================================
// DASHBOARD STATISTICS
// =====================================

function updateDashboard() {
    const totalProducts = products.length;

    const totalOffers = products.reduce(
        (total, product) => total + product.offers.length,
        0
    );

    const categories = new Set(
        products.map(product => product.category)
    );

    const allOffers = products.flatMap(
        product => product.offers
    );

    const cheapest = allOffers.length
        ? Math.min(...allOffers.map(offer => Number(offer.price)))
        : 0;

    document.getElementById("totalProducts").textContent =
        totalProducts;

    document.getElementById("totalOffers").textContent =
        totalOffers;

    document.getElementById("totalCategories").textContent =
        categories.size;

    document.getElementById("cheapestPrice").textContent =
        formatPrice(cheapest);
}

// =====================================
// DISPLAY PRODUCTS
// =====================================

function displayProducts(list) {
    const container = document.getElementById("productList");

    container.innerHTML = "";

    if (list.length === 0) {
        container.innerHTML =
            '<p class="empty-state">No products found.</p>';
        return;
    }

    list.forEach(product => {
        const cheapest = cheapestOffer(product);
        const offerCount = product.offers.length;

        const card = document.createElement("article");
        card.className = "product-card";

        const img = document.createElement("img");
        img.src = safeImage(product.image);
        img.alt = product.name;
        img.onerror = () => {
            img.src = "https://placehold.co/400x250/211337/ffffff?text=No+Image";
        };

        const info = document.createElement("div");
        info.className = "product-info";

        const name = document.createElement("h3");
        name.textContent = product.name;

        const category = document.createElement("span");
        category.className = "category-tag";
        category.textContent = product.category;

        const price = document.createElement("p");
        price.className = "product-price";
        price.textContent = cheapest
            ? formatPrice(cheapest.price)
            : "No offers";

        const offerText = document.createElement("p");
        offerText.className = "offer-count";
        offerText.textContent = offerCount + " store offer(s)";

        const actions = document.createElement("div");
        actions.className = "card-actions";

        const compareBtn = document.createElement("button");
        compareBtn.textContent = "Compare";
        compareBtn.addEventListener("click", () => {
            document.getElementById("compareSelect").value =
                String(product.id);

            comparePrices();

            document.getElementById("compare").scrollIntoView({
                behavior: "smooth"
            });
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", () => {
            deleteProduct(product.id);
        });

        actions.append(compareBtn, deleteBtn);

        info.append(
            name,
            category,
            price,
            offerText,
            actions
        );

        card.append(img, info);
        container.appendChild(card);
    });
}

// =====================================
// SEARCH, FILTER AND SORT
// =====================================

function filterProducts() {
    const search = document.getElementById("searchInput")
        .value.toLowerCase().trim();

    const category = document.getElementById("categoryFilter").value;
    const sort = document.getElementById("sortFilter").value;

    let filtered = products.filter(product => {
        const matchesSearch =
            product.name.toLowerCase().includes(search) ||
            product.category.toLowerCase().includes(search) ||
            product.offers.some(offer =>
                offer.store.toLowerCase().includes(search)
            );

        const matchesCategory =
            category === "All" || product.category === category;

        return matchesSearch && matchesCategory;
    });

    if (sort === "low") {
        filtered.sort((a, b) =>
            Number(cheapestOffer(a)?.price ?? Infinity) -
            Number(cheapestOffer(b)?.price ?? Infinity)
        );
    }

    if (sort === "high") {
        filtered.sort((a, b) =>
            Number(cheapestOffer(b)?.price ?? -Infinity) -
            Number(cheapestOffer(a)?.price ?? -Infinity)
        );
    }

    if (sort === "az") {
        filtered.sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    }

    displayProducts(filtered);
}

// =====================================
// COMPARISON DROPDOWN
// =====================================

function updateCompareOptions() {
    const select = document.getElementById("compareSelect");
    const previousValue = select.value;

    select.innerHTML = '<option value="">Select a product</option>';

    products.forEach(product => {
        const option = document.createElement("option");

        option.value = product.id;
        option.textContent = product.name;

        select.appendChild(option);
    });

    if (products.some(p => String(p.id) === previousValue)) {
        select.value = previousValue;
    }
}

// =====================================
// COMPARE PRICES
// =====================================

function comparePrices() {
    const selectedId =
        document.getElementById("compareSelect").value;

    const result =
        document.getElementById("comparisonResult");

    const product = products.find(
        p => String(p.id) === selectedId
    );

    if (!product) {
        result.textContent = "Please select a valid product.";
        return;
    }

    if (product.offers.length === 0) {
        result.textContent = "This product has no store offers yet.";
        return;
    }

    const sortedOffers = [...product.offers].sort(
        (a, b) => Number(a.price) - Number(b.price)
    );

    const lowest = sortedOffers[0];
    const highest = sortedOffers[sortedOffers.length - 1];

    const savings = Number(highest.price) - Number(lowest.price);

    result.innerHTML = "";

    const heading = document.createElement("h3");
    heading.textContent = "Price comparison: " + product.name;

    const summary = document.createElement("p");
    summary.className = "winner";
    summary.textContent =
        "Lowest price: " + formatPrice(lowest.price) +
        " at " + lowest.store;

    const savingsText = document.createElement("p");
    savingsText.textContent =
        "Potential savings compared with the highest listed offer: " +
        formatPrice(savings);

    savingsText.style.margin = "12px 0 20px";

    const table = document.createElement("table");
    table.className = "price-table";

    const thead = document.createElement("thead");
    const headerRow = document.createElement("tr");

    ["Store", "Price", "Status", "Product Link"].forEach(text => {
        const th = document.createElement("th");
        th.textContent = text;
        headerRow.appendChild(th);
    });

    thead.appendChild(headerRow);

    const tbody = document.createElement("tbody");

    sortedOffers.forEach((offer, index) => {
        const row = document.createElement("tr");

        const store = document.createElement("td");
        store.textContent = offer.store;

        const price = document.createElement("td");
        price.textContent = formatPrice(offer.price);

        const status = document.createElement("td");
        status.textContent = index === 0 ? "CHEAPEST" : "Available";

        if (index === 0) {
            status.className = "winner";
        }

        const linkCell = document.createElement("td");
        const safeUrl = safeLink(offer.link);

        if (safeUrl) {
            const link = document.createElement("a");
            link.href = safeUrl;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = "Visit Store";
            linkCell.appendChild(link);
        } else {
            linkCell.textContent = "No link";
        }

        row.append(store, price, status, linkCell);
        tbody.appendChild(row);
    });

    table.append(thead, tbody);

    result.append(heading, summary, savingsText, table);
}

// =====================================
// ADD PRODUCT OR STORE OFFER
// =====================================

document.getElementById("productForm")
    .addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("productName")
        .value.trim();

    const category = document.getElementById("productCategory")
        .value;

    const price = Number(
        document.getElementById("productPrice").value
    );

    const store = document.getElementById("productStore")
        .value.trim();

    const image = document.getElementById("productImage")
        .value.trim();

    const link = document.getElementById("productLink")
        .value.trim();

    if (!name || !category || !store ||
        !Number.isFinite(price) || price <= 0) {
        alert("Please enter valid product information.");
        return;
    }

    if (image && !safeLink(image)) {
        alert("Please enter a valid HTTP or HTTPS image URL.");
        return;
    }

    if (link && !safeLink(link)) {
        alert("Please enter a valid HTTP or HTTPS store link.");
        return;
    }

    // Find existing product by name

    let existingProduct = products.find(
        p => p.name.toLowerCase() === name.toLowerCase()
    );

    if (existingProduct) {

        // Prevent duplicate store names

        const duplicateStore = existingProduct.offers.some(
            offer => offer.store.toLowerCase() === store.toLowerCase()
        );

        if (duplicateStore) {
            alert("This product already has an offer from that store.");
            return;
        }

        existingProduct.offers.push({
            id: Date.now(),
            store: store,
            price: price,
            link: link
        });

        if (!existingProduct.image && image) {
            existingProduct.image = image;
        }

        alert("New store offer added successfully!");

    } else {

        // Create a new product

        products.push({
            id: Date.now(),
            name: name,
            category: category,
            image: image,
            offers: [{
                id: Date.now() + 1,
                store: store,
                price: price,
                link: link
            }]
        });

        alert("New product added successfully!");
    }

    saveProducts();
    refreshWebsite();

    this.reset();

    document.getElementById("catalog").scrollIntoView({
        behavior: "smooth"
    });
});

// =====================================
// DELETE PRODUCT
// =====================================

function deleteProduct(id) {
    const product = products.find(p => p.id === id);

    if (!product) return;

    const confirmed = confirm(
        "Are you sure you want to delete " + product.name + "?"
    );

    if (!confirmed) return;

    products = products.filter(p => p.id !== id);

    saveProducts();
    refreshWebsite();

    alert("Product deleted successfully.");
}

// =====================================
// REFRESH ALL WEBSITE DATA
// =====================================

function refreshWebsite() {
    updateDashboard();
    filterProducts();
    updateCompareOptions();

    const selectedId =
        document.getElementById("compareSelect").value;

    if (selectedId) {
        comparePrices();
    } else {
        document.getElementById("comparisonResult").textContent =
            "Select a product to compare its store offers.";
    }
}

// =====================================
// EVENT LISTENERS
// =====================================

document.getElementById("searchInput")
    .addEventListener("input", filterProducts);

document.getElementById("categoryFilter")
    .addEventListener("change", filterProducts);

document.getElementById("sortFilter")
    .addEventListener("change", filterProducts);

document.getElementById("compareButton")
    .addEventListener("click", comparePrices);

// =====================================
// INITIALIZE WEBSITE
// =====================================

refreshWebsite();
