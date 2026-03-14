import { pool } from "../postgres";

async function seedDatabase() {

  // await pool.query(`
  // //   CREATE TABLE IF NOT EXISTS routes (
  // //     id SERIAL PRIMARY KEY,
  // //     "routeId" TEXT,
  // //     "vesselType" TEXT,
  // //     "fuelType" TEXT,
  // //     year INT,
  // //     "ghgIntensity" FLOAT,
  // //     "fuelConsumption" FLOAT,
  // //     distance FLOAT,
  // //     "totalEmissions" FLOAT,
  // //     "isBaseline" BOOLEAN DEFAULT false
  // //   )
  // // `);

  // await pool.query(`
  //   INSERT INTO routes
  //   ("routeId","vesselType","fuelType","year","ghgIntensity","fuelConsumption","distance","totalEmissions","isBaseline")
  //   VALUES
  //   ('R001','Container','HFO',2024,91.0,5000,12000,4500,true),
  //   ('R002','BulkCarrier','LNG',2024,88.0,4800,11500,4200,false),
  //   ('R003','Tanker','MGO',2024,93.5,5100,12500,4700,false),
  //   ('R004','RoRo','HFO',2025,89.2,4900,11800,4300,false),
  //   ('R005','Container','LNG',2025,90.5,4950,11900,4400,false)
  // `);
  //   await pool.query(`
  // CREATE TABLE IF NOT EXISTS ship_compliance (
  //   id SERIAL PRIMARY KEY,
  //   "shipId" TEXT,
  //   year INT,
  //   "cbGco2eq" FLOAT
  // )
  // `);
  //   await pool.query(`
  // INSERT INTO ship_compliance ("shipId","year","cbGco2eq")
  // VALUES
  // ('S001',2024,1500),
  // ('S002',2024,-800),
  // ('S003',2024,500)
  // `);

  //   await pool.query(`
  // CREATE TABLE IF NOT EXISTS bank_entries (
  //   id SERIAL PRIMARY KEY,
  //   "shipId" TEXT,
  //   year INT,
  //   "amountGco2eq" FLOAT
  // )
  // `);
  //   await pool.query(`
  // INSERT INTO bank_entries ("shipId","year","amountGco2eq")
  // VALUES
  // ('S001',2024,1000),
  // ('S001',2024,500),
  // ('S002',2024,300),
  // ('S003',2024,200)
  // `);
  await pool.query(`
CREATE TABLE IF NOT EXISTS pools (
  id SERIAL PRIMARY KEY,
  year INT,
  "createdAt" TIMESTAMP DEFAULT NOW()
)
`);

  await pool.query(`
CREATE TABLE IF NOT EXISTS pool_members (
  id SERIAL PRIMARY KEY,
  "poolId" INT,
  "shipId" TEXT,
  "cbBefore" FLOAT,
  "cbAfter" FLOAT
)
`);


  console.log("Database seeded successfully");

  await pool.end();
}

seedDatabase();
