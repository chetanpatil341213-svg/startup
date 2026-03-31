# AgriConnect MVP Backend 🚀

This is the Node.js + Express backend REST API designed for the AgriConnect MVP!

## Tech Stack
* **Runtime:** Node.js
* **Framework:** Express.js
* **Database Mocking/Schema:** Mongoose (MongoDB)
* **Environment:** dotenv for `.env` credentials
* **CORS:** Configured so the frontend can easily fetch data

## Folder Structure
```bash
backend/
├── server.js          # The main entrypoint & web server setup
├── package.json       # Project dependencies
├── models/            # Database schema definitions (Farmers, Crops, Orders)
│   └── index.js
└── routes/            # API endpoints logic (Controllers and routing)
    └── api.js         
```

## Setup Instructions

Since you are currently setting up your environment, follow these steps to get the backend running:

1. **Install Node.js**
   If you haven't already, download and install Node from [nodejs.org](https://nodejs.org/). This will install both `node` and `npm`.

2. **Install Dependencies**
   Open a terminal, navigate to this `backend` folder, and run:
   ```bash
   npm install
   ```

3. **Start the Development Server**
   ```bash
   npm run dev
   ```
   *The server will start on http://localhost:5000 and automatically restart when you modify files thanks to nodemon!*

## Available API Endpoints

Once running, you can hit these API endpoints:
* **`GET /api/farmers/:id/dashboard`** - Returns the main KPI metrics and recent orders for a specific farmer.
* **`GET /api/market/prices`** - Returns the live mandi spot prices.
* **`GET /api/ai/forecast`** - Returns the demand forecast for the bar charts.
* **`POST /api/orders`** - Creates a new direct order between a retailer and farmer.

*Happy Coding!* 🌱
