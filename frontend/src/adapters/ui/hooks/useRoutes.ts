import { useEffect, useState } from "react";
import { api } from "../../infrastructure/api/apiClient";
import type { Route } from "../../../core/domain/route";

export function useRoutes() {

    const [routes, setRoutes] = useState<Route[]>([]);

    useEffect(() => {
        api.get("/routes").then(res => {
            setRoutes(res.data);
        });
    }, []);

    return routes;
}
