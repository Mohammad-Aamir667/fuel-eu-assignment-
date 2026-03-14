import { pool } from "../../../infrastructure/db/postgres";
import { PoolRepository } from "../../../core/ports/poolRepository";

export class PoolRepositoryPg implements PoolRepository {

    async createPool(year: number): Promise<string> {

        const result = await pool.query(
            `INSERT INTO pools ("year") VALUES ($1) RETURNING id`,
            [year]
        );

        return result.rows[0].id;
    }

    async addPoolMember(
        poolId: string,
        shipId: string,
        cbBefore: number,
        cbAfter: number
    ): Promise<void> {

        await pool.query(
            `INSERT INTO pool_members
       ("poolId","shipId","cbBefore","cbAfter")
       VALUES ($1,$2,$3,$4)`,
            [poolId, shipId, cbBefore, cbAfter]
        );
    }

    async getPoolMembers(poolId: string) {

        const result = await pool.query(
            `SELECT * FROM pool_members WHERE "poolId"=$1`,
            [poolId]
        );

        return result.rows;
    }
}
