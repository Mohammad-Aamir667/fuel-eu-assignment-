FuelEU Maritime Compliance Platform

Overview

This project implements a minimal FuelEU Maritime compliance platform consisting of a backend API and a frontend dashboard.

The system enables:

- Viewing maritime route data
- Comparing route GHG intensities against regulatory targets
- Calculating Compliance Balance (CB)
- Banking surplus compliance credits
- Creating compliance pools for ships

The project follows a Hexagonal Architecture (Ports & Adapters) to separate business logic from infrastructure components.

Technologies used:

Frontend

- React
- TypeScript
- TailwindCSS
- Axios
- Recharts

Backend

- Node.js
- TypeScript
- Express
- PostgreSQL

Testing

- Jest
- Supertest

---

Architecture

Both frontend and backend follow a Hexagonal (Clean) Architecture.

Backend Structure

src/
  core/
    domain/        → domain entities
    application/   → business logic
    ports/         → repository interfaces

  adapters/
    inbound/http/  → controllers
    outbound/postgres/ → database adapters

  infrastructure/
    db/            → database configuration
    server/        → express server

  shared/

This architecture ensures that:

- Business logic is independent of frameworks
- Database and HTTP layers act as interchangeable adapters

---

Frontend Structure

src/
  core/
    domain/
    application/
    ports/

  adapters/
    ui/
      components/
      pages/
      hooks/

    infrastructure/
      api/

  shared/

Frontend uses the same architecture principle to separate UI logic from data access.

---

Backend Features

Routes

GET /routes
GET /routes/comparison
POST /routes/:id/baseline

Displays route information and compares GHG intensity values.

---

Compliance Balance

GET /compliance/cb?shipId&year

Compliance balance formula:

Energy = fuelConsumption × 41000

Compliance Balance =
(Target − Actual) × Energy

Target intensity used:

89.3368 gCO₂e/MJ

---

Banking

Implements FuelEU Article 20 – Banking

GET  /banking/records
POST /banking/bank
POST /banking/apply

Ships with surplus compliance balance can bank credits and apply them to deficits.

---

Pooling

Implements FuelEU Article 21 – Pooling

POST /pools

Pooling allows multiple ships to combine compliance balances while ensuring:

- Total pool balance ≥ 0
- Deficit ships do not exit worse
- Surplus ships do not exit negative

---

Frontend Dashboard

The React dashboard contains four main tabs:

Routes
Compare
Banking
Pooling

Routes

Displays all route data retrieved from the backend.

Compare

Shows:

- baseline vs comparison routes
- percent difference
- compliance status

Includes a GHG comparison chart using Recharts.

Banking

Allows users to:

- view banked compliance balance
- bank surplus
- apply banked credits

Pooling

Allows users to create compliance pools and view pool creation results.

---

Database Setup

Install PostgreSQL and create a database:

CREATE DATABASE fuel_eu;

---

Seed Database

Run:

npm run seed

Tables created:

routes
ship_compliance
bank_entries
pools
pool_members

Sample route data is inserted automatically.

---

Running the Backend

Install dependencies:

npm install

Seed database:

npm run seed

Start server:

npm run dev

Server runs at:

http://localhost:3000

---

Running the Frontend

Navigate to frontend folder:

cd frontend
npm install
npm run dev

Frontend runs at:

http://localhost:5173

---

Testing

Testing is implemented using Jest and Supertest.

Run tests:

npm test

Tests include:

- comparison calculation
- compliance balance calculation
- routes API integration
- pooling API integration

---

AI Agent Usage

AI tools were used to assist with:

- repository scaffolding
- React component generation
- debugging configuration issues
- database schema refactoring
- generating test templates

The full AI interaction log is documented in:

AGENT_WORKFLOW.md

---

Future Improvements

Possible improvements include:

- database migration system
- stronger validation rules for pooling
- authentication layer
- enhanced data visualization
- deployment configuration