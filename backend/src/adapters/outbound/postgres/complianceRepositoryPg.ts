import { pool } from "../../../infrastructure/db/postgres";
import { ComplianceRepository } from "../../../core/ports/complianceRepository";

export class ComplianceRepositoryPg implements ComplianceRepository {

    async getComplianceBalance(
        shipId: string,
        year: number
    ): Promise<number | null> {

        const result = await pool.query(
            "SELECT cb_gco2eq FROM ship_compliance WHERE ship_id = $1 AND year = $2",
            [shipId, year]
        );

        return result.rows[0]?.cb_gco2eq ?? null;
    }

    async saveComplianceBalance(
        shipId: string,
        year: number,
        cb: number
    ): Promise<void> {

        await pool.query(
            `INSERT INTO ship_compliance (ship_id, year, cb_gco2eq)
       VALUES ($1,$2,$3)`,
            [shipId, year, cb]
        );
    }

    async getAdjustedComplianceBalance(
        shipId: string,
        year: number
    ): Promise<number | null> {

        const result = await pool.query(
            "SELECT cb_gco2eq FROM ship_compliance WHERE ship_id = $1 AND year = $2",
            [shipId, year]
        );

        return result.rows[0]?.cb_gco2eq ?? null;
    }
}