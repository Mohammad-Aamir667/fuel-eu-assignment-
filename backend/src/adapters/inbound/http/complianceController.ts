import { Request, Response } from "express";
import { computeComplianceBalance } from "../../../core/application/computeComplianceBalance";
import { ComplianceRepositoryPg } from "../../outbound/postgres/complianceRepositoryPg";

const complianceRepo = new ComplianceRepositoryPg();

export const getComplianceBalance = async (req: Request, res: Response) => {

    const shipId = req.query.shipId as string;
    const year = Number(req.query.year);

    const cb = await complianceRepo.getComplianceBalance(shipId, year);

    res.json({ shipId, year, cb });
};