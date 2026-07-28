# Districto Flow

A custom-built storefront — no third-party store platform. You own this code
outright; Stripe is used only as the payment processor (required by law for
handling real card payments).

## What's included

- Product catalog page with cart (`pages/index.js`, `lib/products.js`)
- Cart persisted in the browser (`lib/cart-context.js`)
- Stripe Checkout integration — prices are verified server-side, never
  trusted from the browser (`pages/api/checkout_sessions.js`)
- Order confirmation page (`pages/success.js`)

## 1. Add your products

Edit `lib/products.js`. Each product needs an `id`, `name`, `category`,
`price` (in cents), and an `image` URL. Placeholder items are there now —
replace them with your real 10–50 products. Product photos can go in
`public/products/` and be referenced as `/products/your-photo.jpg`.

## 2. Get a Stripe account

1. Sign up at https://dashboard.stripe.com/register
2. Grab your **secret key** from https://dashboard.stripe.com/apikeys
3. Copy `.env.local.example` to `.env.local` and paste your key in for local
   testing. Start with the `sk_test_...` key — it lets you test full
   checkouts with fake card numbers (e.g. 4242 4242 4242 4242) before any
   real money moves.

## 3. Run it locally

```bash
npm install
npm run dev
```

Visit http://localhost:3000

## 4. Deploy to Vercel

1. Push this folder to a GitHub repo
2. Go to https://vercel.com/new and import the repo
3. Under **Environment Variables**, add `STRIPE_SECRET_KEY` with your Stripe
   secret key
4. Deploy

## 5. Go live

Once you've tested a full checkout with a test card, switch
`STRIPE_SECRET_KEY` in Vercel to your **live** secret key
(`sk_live_...`) from the Stripe dashboard, and you're accepting real
payments — no Shopify, Wix, or any other store platform involved.

## Notes

- Shipping is currently limited to US/Canada in
  `pages/api/checkout_sessions.js` — edit `shipping_address_collection` to
  add more countries.
- Taxes aren't calculated yet. If you need automatic sales tax, enable
  Stripe Tax in your Stripe dashboard and add `automatic_tax: { enabled: true }`
  to the checkout session in `pages/api/checkout_sessions.js`.
