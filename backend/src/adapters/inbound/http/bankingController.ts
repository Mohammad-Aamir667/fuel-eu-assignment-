import { Request, Response } from "express";
import { BankRepositoryPg } from "../../outbound/postgres/bankRepositoryPg";

const bankRepo = new BankRepositoryPg();

export const bankSurplus = async (req: Request, res: Response) => {
    const { shipId, year, amount } = req.body;

    if (!shipId || !year || !amount) {
        return res.status(400).json({ error: "Missing required fields" });
    }

    await bankRepo.bankSurplus(shipId, year, amount);

    res.json({
        message: "Surplus compliance balance successfully banked",
        shipId,
        year,
        amount
    });
};

export const applyBankedAmount = async (req: Request, res: Response) => {
    const { shipId, year, amount } = req.body;

    if (!shipId || !year || !amount) {
        return res.status(400).json({ error: "Missing required fields" });
    }

    await bankRepo.applyBankedAmount(shipId, year, amount);

    res.json({
        message: "Banked compliance balance applied",
        shipId,
        year,
        amount
    });
};
export const getBankRecords = async (req: Request, res: Response) => {

    const shipId = req.query.shipId as string;
    const year = Number(req.query.year);

    const amount = await bankRepo.getBankedAmount(shipId, year);

    res.json({
        shipId,
        year,
        bankedAmount: amount
    });
};
