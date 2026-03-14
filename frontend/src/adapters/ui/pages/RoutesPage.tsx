import { useRoutes } from "../hooks/useRoutes";

export default function RoutesPage() {

    const routes = useRoutes();

    return (
        <div className="p-6">

            <h1 className="text-2xl font-bold mb-4">
                Routes
            </h1>

            <table className="w-full border">

                <thead className="bg-gray-200">
                    <tr>
                        <th>Route</th>
                        <th>Vessel</th>
                        <th>Fuel</th>
                        <th>Year</th>
                        <th>GHG</th>
                    </tr>
                </thead>

                <tbody>
                    {routes.map(r => (
                        <tr key={r.routeId} className="border">

                            <td>{r.routeId}</td>
                            <td>{r.vesselType}</td>
                            <td>{r.fuelType}</td>
                            <td>{r.year}</td>
                            <td>{r.ghgIntensity}</td>

                        </tr>
                    ))}
                </tbody>

            </table>

        </div>
    );
}
