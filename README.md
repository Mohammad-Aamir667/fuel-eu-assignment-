# FuelEU Maritime Compliance Platform – Backend

## Overview

This project implements a minimal backend for a **FuelEU Maritime compliance platform**.
It provides APIs to manage maritime routes, compute compliance balances, and support **banking and pooling mechanisms** according to FuelEU regulations.

The project follows **Hexagonal Architecture (Ports & Adapters)** to clearly separate business logic from infrastructure concerns.

Technologies used:

* **Node.js**
* **TypeScript**
* **Express**
* **PostgreSQL**
* **Jest + Supertest (Testing)**

---

# Architecture

The project follows a **Hexagonal (Clean Architecture) structure**.

```
src/
  core/
    domain/        → domain entities
    application/   → business logic (calculations)
    ports/         → repository interfaces

  adapters/
    inbound/http/  → controllers
    outbound/postgres/ → PostgreSQL repository implementations

  infrastructure/
    db/            → database configuration & seed script
    server/        → Express server setup

  shared/
```

### Architecture Principle

```
Domain → Application → Ports → Adapters → Infrastructure
```

* Core logic is **independent of frameworks**
* Database and HTTP frameworks are implemented as **adapters**

---

# Features Implemented

### Routes

```
GET /routes
GET /routes/comparison
POST /routes/:id/baseline
```

Displays route data and compares GHG intensity against the FuelEU target.

---

### Compliance Balance

```
GET /compliance/cb?shipId&year
```

Computes compliance balance using:

```
ComplianceBalance = (Target − Actual) × Energy
Energy = fuelConsumption × 41000
```

Target intensity:

```
89.3368 gCO₂e/MJ
```

---

### Banking

```
GET  /banking/records
POST /banking/bank
POST /banking/apply
```

Implements **FuelEU Article 20 – Banking**.

Ships with surplus compliance balance can bank credits and apply them later.

---

### Pooling

```
POST /pools
```

Implements **FuelEU Article 21 – Pooling**.

Pooling allows ships with surplus to offset deficit ships while respecting constraints:

* Sum(adjustedCB) ≥ 0
* Deficit ships cannot exit worse
* Surplus ships cannot exit negative

---

# Database Setup

### Install PostgreSQL

Create database:

```
CREATE DATABASE fuel_eu;
```

---

# Seed Database

Run:

```
npm run seed
```

This creates tables:

```
routes
ship_compliance
bank_entries
pools
pool_members
```

and inserts sample route data.

---

# Running the Project

Install dependencies:

```
npm install
```

Seed database:

```
npm run seed
```

Run server:

```
npm run dev
```

Server starts on:

```
http://localhost:3000
```

---

# Running Tests

Tests are implemented using **Jest and Supertest**.

Run:

```
npm test
```

Test coverage includes:

* comparison logic
* compliance balance calculation
* routes API
* pooling API

---

# Sample API Response

Example:

```
GET /routes
```

Response:

```json
[
  {
    "routeId": "R001",
    "vesselType": "Container",
    "fuelType": "HFO",
    "year": 2024,
    "ghgIntensity": 91
  }
]
```

---

# AI Agent Usage

AI tools were used for:

* generating repository boilerplate
* debugging SQL queries
* designing tests
* resolving TypeScript configuration issues
* improving architecture consistency

Full details are documented in:

```
AGENT_WORKFLOW.md
```

---

# Future Improvements

* add migrations for database schema
* improve pooling allocation algorithm
* add authentication layer
* implement frontend dashboard
