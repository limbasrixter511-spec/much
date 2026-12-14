# HOW MUCH? – Price Finder 

**Know the price. Save your money.**

HOW MUCH? is a web-based price finder application that helps users discover products, compare prices from different stores, and find the cheapest available offers. It provides a simple and user-friendly interface for managing product information and store prices.

---

##  Project Overview

The purpose of HOW MUCH? is to help consumers make smarter purchasing decisions by allowing them to compare product prices from different stores in one place.

Users can browse products, search for specific items, filter products by category, sort prices, and compare store offers to identify the lowest price.

##  Objectives

- Help users find affordable products.
- Allow users to compare prices from different stores.
- Display the cheapest available product offer.
- Provide an easy way to manage products and store prices.
- Help consumers save money through informed purchasing decisions.

##  Features

### 1. Dashboard
- Displays the total number of products.
- Displays the total number of store offers.
- Shows the number of product categories.
- Displays the cheapest available offer.

### 2. Product Catalog
- Displays all available products.
- Shows product images, names, categories, and prices.
- Displays the number of store offers for each product.
- Allows users to search for products.

### 3. Search, Filter, and Sort
- Search products by name, category, or store.
- Filter products by category:
  - Electronics
  - Clothing
  - Food
  - Accessories
  - Home & Living
- Sort products by:
  - Lowest price first
  - Highest price first
  - Alphabetical order (A–Z)

### 4. Price Comparison
- Select a product to compare its store offers.
- Automatically sorts store prices from lowest to highest.
- Highlights the cheapest store offer.
- Displays potential savings compared with the highest listed price.
- Provides links to visit the stores.

### 5. Add Product or Store Offer
- Add new products to the catalog.
- Add another store offer to an existing product.
- Enter product name, category, price, and store name.
- Optionally provide a product image URL and store product link.
- Prevent duplicate store offers for the same product.

### 6. Delete Product
- Remove products from the catalog.
- Ask for confirmation before deleting a product.

### 7. Local Storage
- Automatically saves product information using browser Local Storage.
- Keeps added products and store offers after refreshing the page.
- Stores product information locally in the user's browser.

### 8. Responsive Design
- Supports desktop and mobile screens.
- Uses a dark-themed interface with purple accents.
- Provides responsive product cards and navigation.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive layout |
| JavaScript | Website functionality and interactivity |
| Local Storage | Saving product information in the browser |

##  Project Structure

```text
HOW-MUCH/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

**File descriptions:**

- `index.html` – Contains the structure and sections of the website.
- `style.css` – Contains the design, colors, layout, and responsive styles.
- `script.js` – Handles product management, searching, filtering, sorting, price comparison, and Local Storage.
- `README.md` – Contains the project description, features, instructions, and documentation.

---

## 🚀 How to Run the Project

1. Download or clone the project repository.
2. Open the project folder in Visual Studio Code.
3. Make sure all three files (`index.html`, `style.css`, and `script.js`) are in the same folder.
4. Open `index.html` in your browser.

**Recommended:** Install the Live Server extension in Visual Studio Code.

5. Right-click `index.html`.
6. Select **Open with Live Server**.
7. The HOW MUCH? website will open in your browser.

---

## 📖 How to Use the Website

**Step 1: Explore Products**

Open the Product Catalog to view available products and their lowest listed prices.

**Step 2: Search for Products**

Use the search bar to find products by name, category, or store.

**Step 3: Filter and Sort**

Choose a product category or sort products according to price or name.

**Step 4: Compare Prices**

Select a product in the Price Comparison section and click the Compare Prices button to see available store offers.

**Step 5: Add a Product**

Go to the Add Product section and enter the product details, price, and store name.

**Step 6: Add Another Store Offer**

Enter the same product name with a different store name and price. The website will add the new offer to the existing product.

**Step 7: Delete a Product**

Click the Delete button on a product card and confirm the deletion.

---

##  Data Storage

HOW MUCH? uses the browser's Local Storage to save product information.

The application uses the following storage key:

```javascript
howMuchProducts
```

Product information is stored in JSON format, including:

- Product ID
- Product name
- Product category
- Product image
- Store offers
- Store names
- Product prices
- Store product links

**Note:** Product data is stored locally in the browser. It is not synchronized between different devices or users. Clearing browser data may also remove saved products.

---

##  Limitations

- Product prices are manually entered by users.
- Prices are not automatically retrieved from online shopping platforms.
- Product information is stored locally in the browser.
- There is no user registration or login system.
- There is no shared online database.
- Store prices may change, so users should verify prices before purchasing.

---

##  Future Improvements

- Integrate APIs for automatic product price updates.
- Add real-time price comparison.
- Add user registration and login.
- Implement a cloud database.
- Add price history and tracking.
- Add product reviews and ratings.
- Add notifications when prices decrease.
- Include more stores and product categories.

---

##  Project Information

**Project Name:** HOW MUCH? – Price Finder

**Project Type:** Web-Based Price Comparison Application

**Development Tools:** Visual Studio Code

**Programming Languages:** HTML, CSS, and JavaScript

**Year:** 2026

---

##  License

This project is intended for educational and personal development purposes.

---

**HOW MUCH? – Know the price. Save your money.** 💜
