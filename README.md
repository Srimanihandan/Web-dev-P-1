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
