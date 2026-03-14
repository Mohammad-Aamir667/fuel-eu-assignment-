import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import {
    getRoutes,
    setBaseline,
    getComparison
} from "../../adapters/inbound/http/routesController";

import { getComplianceBalance } from "../../adapters/inbound/http/complianceController";

import {
    bankSurplus,
    applyBankedAmount,
    getBankRecords
} from "../../adapters/inbound/http/bankingController";

import { createPool } from "../../adapters/inbound/http/poolController";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.get("/", (req, res) => {
    res.send("API working");
});

app.get("/routes", getRoutes);
app.post("/routes/:id/baseline", setBaseline);
app.get("/routes/comparison", getComparison);

app.get("/compliance/cb", getComplianceBalance);

app.post("/banking/bank", bankSurplus);
app.post("/banking/apply", applyBankedAmount);
app.get("/banking/records", getBankRecords);

app.post("/pools", createPool);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});