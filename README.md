# FarmFresh Dairy

A React and TypeScript storefront for three ways to buy from a farm. Customers can order products, schedule milk deliveries or book a farm visit. An admin view brings orders, inventory and bookings together.

## Try it locally

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. Add a product to the cart, change the quantity and follow the checkout flow with sample details. Compare that one-time purchase with a recurring order under `/subscriptions`.

## Inside the project

| Area | Code |
| --- | --- |
| Product browsing and checkout | [Customer pages](src/pages/customer) |
| Shared cart state | [CartContext](src/context/CartContext.tsx) |
| Orders, products and bookings | [Browser data service](src/services/db.ts) |
| Store management | [Admin dashboard](src/pages/admin/AdminDashboard.tsx) |

## Demo boundaries

The data service persists records in the current browser's `localStorage`. The [payment modal](src/components/RazorpayModal.tsx) simulates checkout. No payment is processed. Use fictional account and payment details.

## Checks

Run `npm test` with Node.js 24 to exercise [cart totals and storage](tests/store.test.mjs) without a database. The checks include the ₹500 delivery threshold, repeated payments, stock changes and a month with no sales. The dashboard totals only the sample transactions stored in the browser.

[GitHub Actions](https://github.com/Srimanihandan/Web-dev-P-1/actions/workflows/verify.yml) also builds the storefront and [opens it in Chrome](tests/browser.cjs). It adds an item twice, reloads the cart and verifies that the quantity is still two. The check ends before checkout.
