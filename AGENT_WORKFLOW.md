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


