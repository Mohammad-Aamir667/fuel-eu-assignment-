import { Request, Response } from "express";
import { RouteRepositoryPg } from "../../outbound/postgres/routeRepositoryPg";
import { compareIntensity } from "../../../core/application/computeComparison";

const routeRepo = new RouteRepositoryPg();

export const getRoutes = async (req: Request, res: Response) => {
    const routes = await routeRepo.getAllRoutes();
    res.json(routes);
};

export const setBaseline = async (req: Request, res: Response) => {
    const routeId = req.params.id as string;

    await routeRepo.setBaseline(routeId);

    res.json({ message: "Baseline route updated" });
};

export const getComparison = async (req: Request, res: Response) => {
    const baseline = await routeRepo.getBaselineRoute();
    const routes = await routeRepo.getAllRoutes();

    if (!baseline) {
        return res.status(400).json({ error: "Baseline not set" });
    }

    const result = routes.map((route) => ({
        routeId: route.routeId,
        ...compareIntensity(baseline.ghgIntensity, route.ghgIntensity)
    }));

    res.json(result);
};