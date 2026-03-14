import { pool } from "../../../infrastructure/db/postgres";
import { BankRepository } from "../../../core/ports/bankRepository";

export class BankRepositoryPg implements BankRepository {

    async getBankedAmount(
        shipId: string,
        year: number
    ): Promise<number> {

        const result = await pool.query(
            `SELECT SUM("amountGco2eq") as total 
       FROM bank_entries 
       WHERE "shipId"=$1 AND year=$2`,
            [shipId, year]
        );

        return Number(result.rows[0]?.total || 0);
    }

    async bankSurplus(
        shipId: string,
        year: number,
        amount: number
    ): Promise<void> {

        await pool.query(
            `INSERT INTO bank_entries ("shipId","year","amountGco2eq")
       VALUES ($1,$2,$3)`,
            [shipId, year, amount]
        );
    }

    async applyBankedAmount(
        shipId: string,
        year: number,
        amount: number
    ): Promise<void> {

        await pool.query(
            `INSERT INTO bank_entries ("shipId","year","amountGco2eq")
       VALUES ($1,$2,$3)`,
            [shipId, year, -amount]
        );
    }
}
