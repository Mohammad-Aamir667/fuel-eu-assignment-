import { pool } from "../../../infrastructure/db/postgres";
import { Route } from "../../../core/domain/route";
import { RouteRepository } from "../../../core/ports/routeRepository";

export class RouteRepositoryPg implements RouteRepository {

    async getAllRoutes(): Promise<Route[]> {
        const result = await pool.query(`SELECT * FROM routes`);
        return result.rows;
    }

    async getBaselineRoute(): Promise<Route | null> {
        const result = await pool.query(
            `SELECT * FROM routes WHERE "isBaseline" = true LIMIT 1`
        );

        return result.rows[0] || null;
    }

    async setBaseline(routeId: string): Promise<void> {

        // reset previous baseline
        await pool.query(`UPDATE routes SET "isBaseline" = false`);

        // set new baseline
        await pool.query(
            `UPDATE routes SET "isBaseline" = true WHERE "routeId" = $1`,
            [routeId]
        );
    }

    async save(route: Route): Promise<void> {

        await pool.query(
            `INSERT INTO routes 
      ("routeId","vesselType","fuelType","year","ghgIntensity","fuelConsumption","distance","totalEmissions","isBaseline")
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
            [
                route.routeId,
                route.vesselType,
                route.fuelType,
                route.year,
                route.ghgIntensity,
                route.fuelConsumption,
                route.distance,
                route.totalEmissions,
                route.isBaseline
            ]
        );

    }
}
