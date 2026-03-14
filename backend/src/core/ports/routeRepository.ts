import { Route } from "../domain/route";

export interface RouteRepository {
  getAllRoutes(): Promise<Route[]>;
  getBaselineRoute(): Promise<Route | null>;
  setBaseline(routeId: string): Promise<void>;
  save(route: Route): Promise<void>;
}
