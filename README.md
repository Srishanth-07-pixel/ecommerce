# Project 05 — Nova Market Mini E-Commerce App

A responsive beginner-friendly mini shop built with HTML, CSS and vanilla JavaScript.

## Run the project
1. Extract the ZIP file.
2. Open the `project-05-mini-ecommerce` folder in VS Code.
3. Open `index.html` with the VS Code Live Server extension (or open it directly in a browser).

## Features
- Eight products stored as JavaScript objects and rendered dynamically.
- Category filters for Desk, Lifestyle and Tech.
- Add to cart, increase/decrease quantity and remove items.
- Live item count, subtotal, delivery fee and grand total.
- Cart saved in `localStorage`, so it remains after reload.
- Checkout preview in a modal dialog. This is a demo only; no payment is collected.
- Responsive layout for desktop and mobile.

## Cart calculation
Prices are stored as numbers in INR. The subtotal is calculated with `reduce()`. Delivery is ₹40 when the subtotal is greater than ₹0 and below ₹500; delivery is free for orders of ₹500 or more. The grand total is subtotal + delivery.

## Files
- `index.html` — page structure and checkout dialog.
- `style.css` — responsive styling.
- `app.js` — product data, rendering, cart state, totals and interactions.

## Before submitting
- Test adding products, changing quantities and removing the last item.
- Refresh the page and confirm the cart is restored.
- Check the layout on a phone-sized browser window.
- Publish the folder using GitHub Pages and submit both the live app link and repository link.
