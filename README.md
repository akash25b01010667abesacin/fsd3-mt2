# Campus Lost and Found Portal

A full-stack campus portal for reporting lost and found items, browsing reports, and tracking whether an item is open, claimed, or returned.

## Requirements

- Node.js 20.19 or newer (required by the current Mongoose release)
- MongoDB Community Server or a MongoDB Atlas connection string

## Run locally

1. Start MongoDB. The backend connects to the `CampusLostFoundDB` database.
2. In `backend`, copy `.env.example` to `.env`, set `MONGODB_URI` if needed, then run:

   ```sh
   npm install
   npm run dev
   ```

   The API starts at `http://localhost:5000`.
3. In `frontend`, copy `.env.example` to `.env` only if you need to change the API URL, then run:

   ```sh
   npm install
   npm run dev
   ```

   Open the Vite URL printed in the terminal. The development server proxies `/api` requests to `http://localhost:5000`.

## Environment variables

| Variable | App | Description |
| --- | --- | --- |
| `PORT` | Backend | API port (default `5000`) |
| `MONGODB_URI` or `MONGO_URI` | Backend | MongoDB connection string (default local MongoDB) |
| `VITE_API_URL` | Frontend | API base URL (default `/api`) |

Never commit `.env` files, database credentials, or `node_modules`.

## API

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | API and database health |
| `GET` | `/api/dashboard` | Report totals by type and status |
| `GET` | `/api/items` | List reports; optional `search`, `reportType`, and `category` query parameters |
| `POST` | `/api/items` | Create a report (new reports start as `Open`) |
| `GET` | `/api/items/:id` | Get a report |
| `PUT` | `/api/items/:id` | Update report fields or status |
| `DELETE` | `/api/items/:id` | Delete a report |

## Deploy on Render

The root `render.yaml` Blueprint defines a Node web service for the API and a static site for the Vite frontend.

1. Make sure MongoDB Atlas has a database user authorized for `CampusLostFoundDB` and that its network access settings allow connections from Render.
2. In the [Render Dashboard](https://dashboard.render.com/), choose **New → Blueprint**, connect this GitHub repository, and select the `main` branch.
3. During Blueprint setup, provide `MONGODB_URI` through Render's secret environment-variable prompt. Use a rotated Atlas credential; do not put it in `render.yaml`, `.env.example`, or Git.
4. Apply the Blueprint and wait for both services to finish deploying. Open the generated frontend `onrender.com` URL.

The static frontend gets the API hostname from the backend service through a Blueprint reference. Client-side routes are rewritten to `index.html`.

## Project layout

- `frontend/` — React, Vite, page components, and Fetch API services
- `backend/` — Express API, Mongoose model, controllers, and routes

Student: **AKASH CHOURASIA** · Roll number: **2500320100121**

Link of deploy: https://campus-lost-found-frontend-10ch.onrender.com/report