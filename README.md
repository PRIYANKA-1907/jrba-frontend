# Thendral Organics – Frontend

A responsive organic shopping website for Thendral Organics built with HTML, CSS, and vanilla JavaScript.

## Links

- GitHub repository: https://github.com/PRIYANKA-1907/jrba-frontend
- Live website: https://priyanka-1907.github.io/jrba-frontend/

## Project Structure

```
jrba-frontend/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   └── cart.js
├── data/
│   └── products.json
├── README.md
└── BUGS.md
```

## How to Run

1. Open the project folder in VS Code.
2. Install the **Live Server** extension.
3. Open `index.html`, right-click, and choose **Open with Live Server**.
4. View the website in a browser.

## Features

- Responsive HTML and CSS layout
- 10 organic products loaded from JSON
- Product search and category filtering
- Indian currency formatting
- Shopping cart count and total
- In-stock and out-of-stock handling

## Accessibility Improvements

1. **Accessible product images:** JavaScript-generated product images include descriptive `alt` text containing the product name. This helps screen-reader users understand the product shown in each card.
2. **Keyboard navigation:** A visible “Skip to main content” link appears when focused, and interactive elements use clear visible focus styles. This allows keyboard users to navigate and identify controls easily.
3. **Accessible status updates:** Search results, loading, error, no-results, cart, and out-of-stock messages use `aria-live` regions so assistive technologies announce changes.
4. **Descriptive stock controls:** Out-of-stock buttons are disabled and contain accessible names explaining that the product is unavailable. In-stock buttons contain the product name in their accessible label.
5. **Category controls:** Filter buttons include `aria-pressed` states to indicate the currently selected category.

## Accessibility Testing

Chrome Lighthouse Accessibility testing was run on the completed website. The tested accessibility score was **100**.

## Responsive Breakpoints

| Viewport  | Grid columns |
|-----------|-------------|
| Mobile    | 1 column    |
| ≥ 600 px  | 2 columns   |
| ≥ 1024 px | 4 columns   |
