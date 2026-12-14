# Responsive Product Pricing Cards

A clean, modern, and responsive SaaS pricing cards component built with vanilla **HTML**, **CSS**, and **JavaScript** (no frameworks).

## Features

- **3 Pricing Tiers**: Starter, Pro (**Popular**), and Team (**Best Value**).
- **Monthly / Yearly Billing Toggle**: Switches all prices and billing labels (`per month` / `per year`) dynamically using `data-monthly` and `data-yearly` HTML attributes.
- **Responsive CSS Grid**:
  - **Desktop (`> 800px`)**: 3-column grid with a highlighted and slightly scaled-up **Popular** card.
  - **Tablet & Mobile (`<= 800px`)**: Single-column stack with the **Popular** plan automatically ordered first, tested down to `360px`.
- **Smooth Hover Effects & Reduced Motion**: `translateY(-6px)` lift and stronger shadow on hover, wrapped with `@media (prefers-reduced-motion: reduce)` for accessibility.
- **Accessible by Design**: Semantic `<section>` and `<article>` tags, real `<button>` elements with `aria-pressed`, visible `:focus-visible` outlines, and `4.5:1+` text contrast.

## Project Structure

```text
product-pricing-cards/
├── index.html   # Semantic HTML markup & plan data attributes
├── style.css    # Responsive CSS Grid, palette, hover & reduced-motion styles
├── script.js    # Vanilla JS billing period toggle logic
└── README.md    # Project documentation
```

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/atuls10/product-pricing-cards.git
   ```
2. Open `index.html` directly in your browser or run it with the **Live Server** extension in VS Code.

## Built With

- HTML5
- CSS3 (CSS Grid, Custom Properties, Media Queries)
- Vanilla JavaScript (ES6+)
