# FoodExpress MERN Stack

College-project conversion of the supplied Kotlin/XML FoodExpress Android app.

## Stack
- MongoDB + Mongoose: stores orders and customer reviews
- Express + Node.js: REST API and demo login
- React + Vite: responsive web UI
- Node.js 20+ recommended

## Features retained from Android project
1. Demo login (name + mobile + password)
2. Same 8 static food menu items
3. Food cards and add-to-cart
4. Increase/decrease/remove cart items
5. Subtotal + ₹40 delivery charge
6. Demo UPI/card/cash payment (no real payment gateway)
7. Order ID and order-success screen
8. Feedback & reviews with 1–5 star rating
9. Reviews saved in MongoDB and displayed on screen
10. Logout clears cart and returns to login

## Demo login
- Mobile: `9876543210`
- Password: `1234`
- Name: any non-empty name

## Setup

### 1. Requirements
Install Node.js and MongoDB Community Server, or create a MongoDB Atlas database.

### 2. Backend
```bash
cd server
npm install
```
Copy `.env.example` to `.env` and set `MONGO_URI`.
```bash
npm run dev
```
Backend runs at `http://localhost:5000`.

### 3. Frontend
Open another terminal:
```bash
cd client
npm install
npm run dev
```
Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

## Environment
`server/.env`
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/foodexpress
JWT_SECRET=replace_this_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
```

## API endpoints
- `POST /api/auth/login`
- `GET /api/foods`
- `POST /api/orders` (requires Bearer token)
- `GET /api/orders/my` (requires Bearer token)
- `GET /api/feedback`
- `POST /api/feedback` (requires Bearer token)
- `GET /api/health`

## Notes
- The food menu is intentionally static and matches the Android source.
- Login is a fixed academic demo account; it is not production authentication.
- Payment is simulated. Never enter real UPI or card details.
- For deployment, configure `MONGO_URI`, `JWT_SECRET`, and the frontend API URL.
