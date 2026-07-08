# AdmissionX Backend API Server

This is the Node.js/Express.js backend server that bridges the AdmissionX React Native mobile application and your MongoDB database.

## Prerequisites
* Make sure you have **Node.js** (v16 or higher) installed.
* A running **MongoDB** database instance (either local or MongoDB Atlas).

## Getting Started

1. Open your terminal in the backend directory:
   ```bash
   cd backend
   ```

2. Install the required Node packages:
   ```bash
   npm install
   ```

3. Configure your MongoDB connection string inside the `.env` file:
   * Open the [.env](.env) file.
   * Replace the `MONGODB_URI` placeholder with your actual MongoDB URI string (e.g. `mongodb+srv://...` or `mongodb://localhost:27017/db`).

4. Start the server:
   * **Development Mode** (auto-reloads on edits using nodemon):
     ```bash
     npm run dev
     ```
   * **Production Mode**:
     ```bash
     npm start
     ```

## API Endpoints Available
* `GET /api/colleges`: Returns a list of all colleges. If the database is fresh/empty, it will auto-seed with initial Indian college records (IIT Delhi, BITS Pilani, VIT Vellore, etc.) on first start.
* `GET /api/colleges/:id`: Returns details of a specific college.
* `POST /api/colleges`: Adds a new college entry.
