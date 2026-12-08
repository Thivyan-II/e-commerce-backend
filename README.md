# E-commerce Backend

A REST API for an e-commerce application, built with Express and MongoDB. It supports user registration and login, product browsing, authenticated shopping carts, and order placement.

## Requirements

- Node.js and npm
- MongoDB (local instance or hosted connection string)

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file in the project root. Use `.env.example` as a starting point and set the values:

   ```env
   PORT=5000
   MONGO_URL=mongodb://127.0.0.1:27017/ecommerce
   JWT_SECRET=replace-with-a-long-random-secret
   ```

   `MONGO_URL` must be a MongoDB connection string. Use a strong, private value for `JWT_SECRET`.

3. Start the server:

   ```bash
   npm start
   ```

   For development with automatic restarts:

   ```bash
   npm run dev
   ```

The API listens on port `5000` by default, or the port specified by `PORT`. The root endpoint, `GET /`, returns an API status message.

## Seed products

To insert the sample products:

```bash
npm run seed
```

**Warning:** seeding deletes all existing product documents before inserting the samples.

## API

All request and response bodies use JSON. The endpoints below use the `/api` prefix. The same routes are also mounted without it (for example, `/api/products` and `/products`).

### Authentication

| Method | Endpoint | Authentication | Description |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | No | Register a user |
| `POST` | `/api/auth/login` | No | Log in |
| `GET` | `/api/auth/profile` | Bearer token | Get the current user's profile |

Register with:

```json
{
  "name": "Alex Example",
  "email": "alex@example.com",
  "password": "a-secure-password"
}
```

Login accepts `email` and `password`. Registration and login return a JWT in the `token` field along with the user details. Tokens expire after seven days.

For protected endpoints, send the token in the request header:

```text
Authorization: Bearer <token>
```

### Products

| Method | Endpoint | Authentication | Description |
| --- | --- | --- | --- |
| `GET` | `/api/products` | No | List products |
| `GET` | `/api/products/:id` | No | Get a product and up to four related products |

The product list accepts these optional query parameters:

| Parameter | Description |
| --- | --- |
| `search` | Case-insensitive match against the product title |
| `category` | Filter by category; `All` disables the category filter |
| `sort` | `price_asc`, `price_desc`, or `rating`; defaults to newest first |
| `featured` | Set to `true` to show featured products |
| `trending` | Set to `true` to show trending products |
| `offer` | Set to `true` to show special offers |

Example: `GET /api/products?category=Electronics&sort=price_asc`

### Cart

All cart endpoints require a Bearer token.

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/cart` | Get the current user's cart and total |
| `POST` | `/api/cart` | Add a product or adjust its quantity |
| `DELETE` | `/api/cart/:productId` | Remove a product from the cart |

Add a product with:

```json
{
  "productId": "<product-id>",
  "quantity": 1
}
```

`quantity` defaults to `1`. Posting the same product again adjusts its quantity; a resulting quantity of zero or less removes it. Cart totals use the product's `discountPrice` when present, otherwise its regular `price`.

### Orders

All order endpoints require a Bearer token.

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/order` | Place an order from the current cart |
| `GET` | `/api/order` | List the current user's orders |

Place an order with a shipping address:

```json
{
  "shippingAddress": {
    "fullName": "Alex Example",
    "phone": "555-0100",
    "street": "123 Example Street",
    "city": "Example City",
    "postalCode": "12345"
  },
  "paymentMethod": "Cash on Delivery"
}
```

`paymentMethod` is optional and defaults to `Cash on Delivery`. An order requires a non-empty cart and a complete address. On successful placement, the cart is emptied. The order status starts as `Confirmed`.

## Errors

Errors are returned as JSON with a `message` field. Protected routes return `401` when the token is missing or invalid; requests with missing required fields or an empty cart return `400`; a product that does not exist returns `404`.

## Project layout

```text
config/       MongoDB connection
controllers/  Request handlers
middleware/   Authentication and error handling
models/       Mongoose models
routes/       Express route definitions
src/server.js API entry point
src/seed.js   Sample product seeder
```
