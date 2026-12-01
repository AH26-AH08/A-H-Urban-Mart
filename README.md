<div align="center">
  <img src="assets/banner.svg" alt="A&H Urban Mart banner" width="100%">
  <h1>A&H Urban Mart</h1>
  <p><strong>Your World, Your Shop.</strong><br>
  A front-end shopping website demo featuring product categories, search, and a cart.</p>
</div>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5- structure-orange" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-styling-blue" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-vanilla-yellow" alt="JavaScript">
  <img src="https://img.shields.io/badge/Status-college%20project-informational" alt="Project status">
</p>

---

## Overview

A&H Urban Mart is a static, browser-based online shop interface for browsing a small collection of everyday products. It groups products into six categories and includes client-side product search and a shopping-cart demonstration.

The project demonstrates the structure and interactions of a basic storefront without a server or database. It is intended as a college project/demo; it does not process real orders or authenticate user accounts.

## Features

- Storefront landing section with navigation and a shop link.
- Six product categories: Fashion, Electronics, Beauty, Home & Living, Shoes, and Accessories.
- Ten sample product cards with names, prices, and externally hosted images.
- Product-name search.
- Category filtering and an All Products control.
- Client-side cart with item quantities, removal, item count, and total.
- Demo checkout prompt and demo login/sign-up alert forms.
- Responsive CSS rules for narrower screens.

## Tech stack

| Area | Technology | Use |
|---|---|---|
| Structure | HTML5 | Page sections, product cards, and forms |
| Styling | CSS3 | Layout, cards, colors, hover states, and responsive rules |
| Interactions | Vanilla JavaScript | Search, category filtering, and cart updates |
| Icons | Font Awesome 6.5.0 (CDN link in HTML) | Navigation and category icons |
| Product images | Unsplash image URLs | Remote sample product photography |

No package manifest, backend framework, database, build system, or test suite is included in the supplied project.

## Project structure

```text
A&H Urban Mart/
├── index.html     # Storefront markup and sample product data
├── style.css      # Visual styling and responsive CSS rules
├── script.js      # Search, category filtering, and cart interactions
├── README.md      # Project documentation
└── assets/
    └── banner.svg # README banner
```

## Getting started

### Prerequisites

- A modern web browser.
- No Node.js, Python, package manager, database, or account is required.

### Run locally

1. Download or extract the project folder.
2. Keep `index.html`, `style.css`, and `script.js` together in the same folder.
3. Open `index.html` in a web browser.

The page loads the stylesheet and JavaScript using relative file paths. Font Awesome icons and product photos are loaded from external URLs, so those assets may not appear without an internet connection.

## How to use

1. Open the page and browse the product cards.
2. Type a product name into the search field to filter by name.
3. Select a category card to show products in that category.
4. Select **All Products** to show the full product list again.
5. Select **Add to Cart** to add an item. Use the plus/minus controls to change quantity or **Remove** to delete it.
6. Select **Proceed to Checkout** to see the demo checkout message.
7. Use the Login and Sign Up forms to see their demo alerts.

> [!NOTE]
> Cart contents are stored only in the page's JavaScript memory. Refreshing the page clears the cart.

> [!WARNING]
> Login, sign-up, and checkout are demonstrations only. There is no real account system, payment processing, order submission, or secure storage. Do not enter real passwords, payment details, or personal information.

## Architecture

```mermaid
flowchart TD
    A[Browser opens index.html] --> B[HTML storefront]
    B --> C[style.css]
    B --> D[script.js]
    B --> E[Font Awesome CDN]
    B --> F[Unsplash image URLs]
    D --> G[Product search and category filters]
    D --> H[In-memory cart array]
    H --> I[Cart count and total in page]
    H --> J[Quantity and remove controls]
    D --> K[Demo checkout and account alerts]
```

- `index.html` defines the storefront, product cards, cart area, checkout form, account forms, and footer.
- `style.css` controls the blue/white/grey visual design, card styling, and responsive breakpoints.
- `script.js` attaches browser event handlers for search, category filtering, and cart operations.
- The application runs entirely in the browser. No API, backend, database, or external business service is configured.

## Known limitations

- This is a front-end demonstration, not a production e-commerce system.
- Cart state is not persisted after a page refresh.
- The checkout button displays a “coming soon” message; it does not submit an order.
- Login and sign-up display alerts only; they do not verify credentials or create accounts.
- Product images and Font Awesome icons depend on third-party CDN availability.
- The supplied `index.html` contains repeated, malformed `<img>` markup in the Wireless Headphones card. The browser may still display the page, but that markup should be corrected by the project owner in a separate source-code update.
- A test suite, CI workflow, deployment configuration, and license file were not present in the supplied ZIP.

## Screenshots

<!-- TODO: add screenshot -> docs/screenshots/01-homepage.png (storefront header, hero, and categories) -->
<!-- TODO: add screenshot -> docs/screenshots/02-products-and-cart.png (product grid with an item added to the cart) -->

## Roadmap

- [ ] Correct the repeated image markup in the Wireless Headphones product card.
- [ ] Make search and category filtering work together as a combined filter.
- [ ] Connect the checkout form to a real order workflow if backend functionality is added.
- [ ] Add real authentication only with a secure backend.
- [ ] Add automated checks and screenshots.

## Author and license

**Author:** Ammara Hammad

**License:** No `LICENSE` file was included in the supplied project archive. The project license is therefore unspecified.

---

<div align="center">
  <sub>A&H Urban Mart — college front-end project</sub>
</div>
