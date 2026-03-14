import { Request, Response } from "express";
import { PoolRepositoryPg } from "../../outbound/postgres/poolRepositoryPg";

const poolRepo = new PoolRepositoryPg();

export const createPool = async (req: Request, res: Response) => {
    const { year } = req.body;

    if (!year) {
        return res.status(400).json({ error: "Year is required" });
    }

    const poolId = await poolRepo.createPool(year);

    res.json({
        message: "Compliance pool created successfully",
        poolId,
        year
    });
};