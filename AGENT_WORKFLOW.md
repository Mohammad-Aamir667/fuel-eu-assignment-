# AI Agent Workflow Log

## Agents Used

* GitHub Copilot (VS Code extension)
* GitHub Copilot Chat (for prompts and code generation)

---

## Example 1 – Domain Entity Generation

**Prompt**

Generate a TypeScript interface for a Route domain entity with fields:
routeId, vesselType, fuelType, year, ghgIntensity, fuelConsumption,
distance, totalEmissions, isBaseline.

**Agent Used**

GitHub Copilot Chat

**Output**

Copilot generated a TypeScript interface representing the Route entity.

**Validation / Corrections**

I verified that the generated fields matched the dataset provided in the assignment specification.
Types were confirmed as `string`, `number`, and `boolean` as appropriate.

---
# AI Agent Workflow Log

## Agents Used

* GitHub Copilot (VS Code extension)
* GitHub Copilot Chat (for prompts and code generation)

---

## Example 1 – Domain Entity Generation

**Prompt**

Generate a TypeScript interface for a Route domain entity with fields:
routeId, vesselType, fuelType, year, ghgIntensity, fuelConsumption,
distance, totalEmissions, isBaseline.

**Agent Used**

GitHub Copilot Chat

**Output**

Copilot generated a TypeScript interface representing the Route entity.

**Validation / Corrections**

I verified that the generated fields matched the dataset provided in the assignment specification.
Types were confirmed as `string`, `number`, and `boolean` as appropriate.

---

## Example 2 – Project Structure Guidance

**Prompt**

What domain entities are required for a FuelEU maritime compliance system with routes, banking, and pooling?

**Agent Used**

ChatGPT

**Output**

Suggested entities including Route, ComplianceBalance, BankEntry, Pool, and PoolMember.

**Validation / Corrections**

Compared the suggestion with the assignment brief and created the entity files manually in:

backend/src/core/domain/

---

## Observations

* AI significantly sped up boilerplate generation for TypeScript entities.
* Human review was required to ensure the fields match the assignment dataset.
* AI suggestions were used as guidance rather than copied blindly.

---

## Best Practices Followed

* Architecture and folder structure were created manually to maintain clean hexagonal design.
* AI was used mainly for boilerplate generation and reasoning support.
* All generated outputs were reviewed before being committed to the repository.


### Example 3 – Compliance Balance Function

**Prompt**

Write a TypeScript function to compute FuelEU compliance balance.

Formula:
Energy = fuelConsumption × 41000
ComplianceBalance = (Target − ghgIntensity) × Energy

Target intensity = 89.3368

**Agent Used**

GitHub Copilot Chat

**AI Output**

Copilot generated a TypeScript function implementing the formula.

**Issue Observed**

The generated code used `export` syntax but the project TypeScript configuration (`verbatimModuleSyntax: true`) caused a module compatibility error.

**Correction**

Manually updated `tsconfig.json` by removing `verbatimModuleSyntax` to align the project with NodeNext module behavior.

**Validation**

Verified that the implemented formula matches the specification in the assignment:

CB = (Target − Actual) × Energy

Energy = fuelConsumption × 41000.

After updating the TypeScript configuration, the function compiled successfully and the calculation logic was validated.


## Example 4 – Route Comparison Logic

Prompt:
Write a TypeScript function to compare route GHG intensity with baseline
using percentDiff = ((comparison / baseline) - 1) * 100.

Agent Used:
GitHub Copilot Chat

Validation:
Verified that the percent difference formula matches the assignment
specification and added defensive handling for baseline = 0.


## Example 5– Repository Interface Design

Prompt:
Create a TypeScript repository interface for Route entities
in a hexagonal architecture backend.

Agent Used:
GitHub Copilot Chat

Validation:
Reviewed the generated interface to ensure that it contains
the required operations for retrieving routes and managing
baseline routes.


## Example 6 – Compliance Repository Interface

Prompt:
Create a TypeScript repository interface for managing ship
compliance balance records.

Agent Used:
GitHub Copilot Chat

Validation:
Reviewed the interface to ensure it supports retrieving,
saving, and adjusting compliance balance values required
for the compliance endpoints.



## Example 7 – Banking Repository Interface

Prompt:
Create a TypeScript repository interface for managing banked compliance
balance in a FuelEU maritime backend.

Agent Used:
GitHub Copilot Chat

Validation:
Reviewed the interface to ensure it supports retrieving,
banking, and applying surplus compliance balance.


## Example 8 – Pool Repository Interface

Prompt:
Create a TypeScript repository interface for managing compliance pools
in a FuelEU maritime backend.

Agent Used:
GitHub Copilot Chat

Validation:
Reviewed the generated interface to ensure it supports pool creation
and member allocation required by the pooling feature.

## Example 9 – PostgreSQL Connection Setup

Prompt:
Create a PostgreSQL connection module using the pg library.

Agent Used:
GitHub Copilot Chat

Validation:
Reviewed the generated code to ensure it correctly initializes
a connection pool and supports environment-based configuration.

Issue:
TypeScript error "Cannot find name 'process'".

Fix:
Installed @types/node and updated tsconfig.json to include node types.


### Example 10 – PostgreSQL Type Definitions

Issue:
TypeScript error "Could not find declaration file for module 'pg'".

Agent Used:
ChatGPT

Resolution:
Installed @types/pg as a development dependency to provide
TypeScript type definitions for the pg library.



### Example 11 – PostgreSQL Repository Adapter

Prompt:
Implement a PostgreSQL adapter for RouteRepository
using the pg library.

Agent Used:
GitHub Copilot Chat

Validation:
Reviewed the generated SQL queries and ensured that
the adapter correctly implements the RouteRepository interface.


### Example 12 – Compliance Repository Adapter

Prompt:
Implement a PostgreSQL adapter for ComplianceRepository.

Agent Used:
GitHub Copilot Chat

Validation:
Reviewed SQL queries and ensured the adapter correctly implements
the ComplianceRepository interface.


### Example 13 – Banking Repository Adapter

Prompt:
Implement a PostgreSQL adapter for BankRepository.

Agent Used:
GitHub Copilot Chat

Validation:
Reviewed SQL queries to ensure banking operations correctly
store positive and negative balance adjustments.


### Example 14 – Pool Repository Adapter

Prompt:
Implement a PostgreSQL adapter for PoolRepository.

Agent Used:
GitHub Copilot Chat

Validation:
Reviewed SQL queries to ensure pool creation and member allocation
match the database schema defined in the assignment.

### Example 15 – Express Routes Controller

Prompt:
Create an Express controller for managing routes with endpoints
for retrieving routes, setting baseline, and computing comparisons.

Agent Used:
GitHub Copilot Chat

Validation:
Reviewed the generated controller to ensure it correctly calls
RouteRepository and comparison logic.

### Example 16 – Express Type Definitions

Issue:
TypeScript error "Could not find declaration file for module 'express'".

Agent Used:
ChatGPT

Resolution:
Installed @types/express to provide TypeScript type definitions
for the Express framework.

### Example 17 – Express Request Params Typing

Issue:
TypeScript error "Argument of type 'string | string[] | undefined' is not assignable to type 'string'".

Agent Used:
ChatGPT

Resolution:
Applied a type assertion (`as string`) when retrieving routeId from req.params.


## Example 18 – Compliance Controller

Prompt:
Create an Express controller in TypeScript for GET /compliance/cb
that retrieves compliance balance using ComplianceRepository.

Agent Used:
GitHub Copilot Chat

Validation:
Verified that the controller correctly reads query parameters
and calls the repository method to retrieve compliance balance.


## Example 19 – Banking Controller

**Prompt**

Create an Express controller in TypeScript for FuelEU banking operations.

Endpoints:
POST /banking/bank
POST /banking/apply

Body parameters:
shipId, year, amount

The controller should call BankRepository methods and return JSON responses.

**Agent Used**

GitHub Copilot Chat

**Output**

Copilot generated a controller with two functions:

* `bankSurplus`
* `applyBankedAmount`

Both functions retrieve request body parameters and call the appropriate repository methods.

**Validation / Corrections**

Reviewed the generated code and added input validation for required fields (`shipId`, `year`, `amount`) to prevent invalid API requests.


## Example 20 – Pool Controller

**Prompt**

Create an Express controller for managing compliance pools in a FuelEU maritime backend.

Endpoint:
POST /pools

Body parameter:
year

The controller should call PoolRepository to create a new pool and return the pool ID.

**Agent Used**

GitHub Copilot Chat

**Output**

Copilot generated a controller with a `createPool` function that receives the year from the request body and calls the repository method.

**Validation / Corrections**

Verified that the controller correctly extracts the `year` parameter and added a validation check to ensure the field is provided before creating the pool.


## Example 21 – Express Server Setup

**Prompt**

Create an Express server in TypeScript for a FuelEU maritime backend and register controllers for routes, compliance, banking, and pooling endpoints.

**Agent Used**

GitHub Copilot Chat

**Output**

Copilot generated an Express server configuration that imports controllers and registers the required API routes.

**Validation / Corrections**

Reviewed the generated code to ensure correct controller imports, middleware setup (cors and JSON parsing), and proper environment variable loading with dotenv.

### Example 23– CORS Type Definitions

**Issue**

TypeScript error: "Could not find a declaration file for module 'cors'."

**Agent Used**

ChatGPT

**Resolution**

Installed `@types/cors` as a development dependency to provide
TypeScript type definitions for the CORS middleware.

### Example 24– Development Script Setup

**Issue**

Running `npm run dev` failed because no dev script was defined in `package.json`.

**Agent Used**

ChatGPT

**Resolution**

Added a development script using `ts-node` to run the Express server directly from TypeScript.


## Example 25 – PostgreSQL Installation & Setup

Issue

Backend APIs could not connect to the database and returned ECONNREFUSED errors when running the seed script.

Agent Used

ChatGPT

Resolution

Installed PostgreSQL locally, created the fuel_eu database using psql, and configured the .env file with correct credentials (DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME). After configuration, the backend successfully connected to PostgreSQL.

## Example 27 – Database Schema Refactor (snake_case → camelCase)

Issue

The PostgreSQL schema originally used snake_case columns (route_id, ghg_intensity), while the TypeScript domain models used camelCase (routeId, ghgIntensity). This caused undefined values in the comparison API.

Agent Used

ChatGPT

Resolution

Refactored the database schema to camelCase columns and updated repository queries to use quoted identifiers (e.g., "routeId", "isBaseline"). This aligned the database structure with TypeScript domain models and eliminated mapping inconsistencies.


### Example 28 – Repository Query Fix After Schema Refactor

Issue

After renaming database columns, repository queries referencing old snake_case columns caused SQL errors such as:

column "is_baseline" does not exist


Agent Used

ChatGPT

Resolution

Updated repository queries to use camelCase column names with PostgreSQL quoting:

"isBaseline"
"routeId"


All repository adapters were refactored accordingly.

### Example 29 – Banking Repository Refactor

Issue

The banking repository still used snake_case database columns (ship_id, amount_gco2eq) while the rest of the system had been migrated to camelCase.

Agent Used

ChatGPT

Resolution

Refactored the repository to use camelCase schema fields:

"shipId"
"amountGco2eq"


Also updated seed data for bank_entries to enable API testing.

### Example 30 – Pool Repository Refactor

Issue

The pooling repository used snake_case database fields (pool_id, cb_before, etc.) which conflicted with the camelCase schema used elsewhere.

Agent Used

ChatGPT

Resolution

Updated SQL queries to use camelCase fields:

"poolId"
"shipId"
"cbBefore"
"cbAfter"


and added corresponding seed data for testing pooling functionality.

### Example 31 – Pooling API Validation

Issue

Needed to confirm that the pooling API correctly created compliance pools and inserted records into the database.

Agent Used

ChatGPT

Resolution

Tested the /pools endpoint with sample requests. Verified successful pool creation and confirmed database insertion using PostgreSQL queries.

### Example 32 – Backend API Testing

Issue

Required verification that all backend APIs were functioning correctly before starting frontend development.

Agent Used

ChatGPT

Resolution

Manually tested the following endpoints using Postman/HTTP requests:

GET /routes
GET /routes/comparison
POST /routes/:id/baseline
GET /compliance/cb
GET /banking/records
POST /banking/bank
POST /banking/apply
POST /pools


All APIs responded correctly after database and repository fixes.


### Example 33 – Jest Testing Setup

Issue

Backend required unit tests for domain logic and API integration.

Agent Used

ChatGPT

Resolution

Installed Jest, ts-jest and Supertest, configured the test environment,
and created unit tests for comparison logic and compliance balance.


### Example 34 – Fix Jest Open Handle Issue

Issue
Jest did not exit after tests completed because the Express server was started during test execution.

Agent Used
ChatGPT

Resolution
Separated server startup from the Express application. The app is now exported from `app.ts` and the server is started from a dedicated `server.ts` file.


### Example 35 – Integration Testing with Supertest

Issue
Needed to verify that HTTP endpoints worked correctly across controller, repository, and database layers.

Agent Used
ChatGPT

Resolution
Implemented integration tests using Supertest to validate /routes and /pools endpoints. These tests ensured correct API responses and database interactions.


### Example 36 – Frontend Project Initialization

Prompt

How should a React + TypeScript project be initialized for a FuelEU compliance dashboard with hexagonal architecture?

Agent Used

ChatGPT

Output

Suggested creating a React project using Vite with TypeScript and organizing the frontend according to the assignment’s hexagonal structure:

src/
  core/
  adapters/
  shared/

Validation / Corrections

Verified that the folder structure matches the architecture required in the assignment brief. Created the folders manually and ensured React components were placed in the UI adapter layer.

---

### Example 37 – Tailwind CSS Setup

Prompt

How to configure TailwindCSS with Vite + React TypeScript project?

Agent Used

ChatGPT

Output

Suggested installing Tailwind dependencies and configuring:

tailwind.config.js
postcss.config.js
src/index.css

Validation / Corrections

Encountered compatibility issues with Tailwind v4 and Vite. Resolved by downgrading to Tailwind v3 and updating the configuration paths in "tailwind.config.js".

---

### Example 38 – API Client Setup

Prompt

Create an Axios API client for communicating with the backend service.

Agent Used

GitHub Copilot

Output

Copilot generated a reusable API client using Axios.

import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:3000",
});

Validation / Corrections

Verified that the API client correctly communicates with backend endpoints such as "/routes" and "/routes/comparison".

---

### Example 39 – Routes Tab Implementation

Prompt

Generate a React component that displays a table of routes retrieved from "/routes".

Agent Used

GitHub Copilot

Output

Copilot generated a React component and hook structure:

useRoutes.ts
RoutesPage.tsx

The component displays route information in a table.

Validation / Corrections

Confirmed that the fields matched the dataset defined in the assignment (routeId, vesselType, fuelType, year, ghgIntensity).

---

### Example 40 – Dashboard Navigation Layout

Prompt

Create a React dashboard layout with tabs for Routes, Compare, Banking, and Pooling.

Agent Used

GitHub Copilot

Output

Generated a tab-based dashboard component with buttons switching between pages.

Validation / Corrections

Adjusted styles using TailwindCSS and verified that each tab renders the correct page component.

---

### Example 41 – Comparison Feature Implementation

Prompt

Create a React page that fetches "/routes/comparison" and displays percent difference and compliance status.

Agent Used

GitHub Copilot

Output

Copilot generated a hook ("useComparison") and a table component displaying:

routeId
percentDiff
isCompliant

Validation / Corrections

Tested the API integration and verified the correct compliance indicators ("✅" and "❌").

---

### Example 42 – GHG Comparison Chart

Prompt

Generate a chart component to visualize GHG intensity across routes.

Agent Used

GitHub Copilot

Output

Generated a "Recharts" bar chart component displaying route IDs and GHG intensities.

Validation / Corrections

Integrated the chart into the Compare tab and verified that it renders correctly using route data fetched from "/routes".

---

### Example 43 – Banking Dashboard

Prompt

Create a React interface for banking surplus and applying banked compliance balance.

Agent Used

GitHub Copilot

Output

Generated a hook ("useBanking") and UI components for:

Current banked amount
Bank surplus action
Apply banked amount action

Validation / Corrections

Tested integration with backend endpoints:

GET /banking/records
POST /banking/bank
POST /banking/apply

---

### Example 44 – Pooling Dashboard

Prompt

Create a UI to create a compliance pool using "/pools".

Agent Used

GitHub Copilot

Output

Generated a pooling hook and page allowing pool creation with year input.

Validation / Corrections

Tested by sending requests to "/pools" and confirmed successful responses containing "poolId".

---

### Example 45 – Frontend Integration Testing

Prompt

Verify that frontend pages correctly integrate with backend APIs.

Agent Used

ChatGPT

Output

Suggested testing each dashboard tab by manually interacting with backend endpoints and validating UI responses.

Validation / Corrections

Confirmed that:

- Routes tab displays seeded route data
- Compare tab shows compliance comparison
- Banking tab updates banked values
- Pooling tab creates compliance pools successfully

---

Observations

AI agents significantly accelerated UI scaffolding and API integration. Copilot was particularly helpful in generating React component boilerplate and hooks. ChatGPT assisted with debugging configuration issues such as Tailwind setup, Vite compatibility, and API integration problems.

Manual validation remained necessary to ensure that generated code adhered to the assignment architecture and backend API contracts.

---

Best Practices Followed

- Maintained hexagonal architecture in frontend and backend
- Used AI primarily for boilerplate generation and debugging assistance
- Verified all generated code through manual testing and review
- Documented AI usage transparently in this workflow log