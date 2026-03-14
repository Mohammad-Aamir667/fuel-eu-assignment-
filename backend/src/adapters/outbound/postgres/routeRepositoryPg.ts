import { pool } from "../../../infrastructure/db/postgres";
import { Route } from "../../../core/domain/route";
import { RouteRepository } from "../../../core/ports/routeRepository";

export class RouteRepositoryPg implements RouteRepository {

    async getAllRoutes(): Promise<Route[]> {
        const result = await pool.query("SELECT * FROM routes");
        return result.rows;
    }

    async getBaselineRoute(): Promise<Route | null> {
        const result = await pool.query(
            "SELECT * FROM routes WHERE is_baseline = true LIMIT 1"
        );

        return result.rows[0] || null;
    }

    async setBaseline(routeId: string): Promise<void> {
        await pool.query("UPDATE routes SET is_baseline = false");

        await pool.query(
            "UPDATE routes SET is_baseline = true WHERE route_id = $1",
            [routeId]
        );
    }

    async save(route: Route): Promise<void> {
        await pool.query(
            `INSERT INTO routes 
       (route_id, vessel_type, fuel_type, year, ghg_intensity, fuel_consumption, distance, total_emissions, is_baseline)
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