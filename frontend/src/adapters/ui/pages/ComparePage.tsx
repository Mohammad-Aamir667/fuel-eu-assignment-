import { useComparison } from "../hooks/useComparison";
import { useRoutes } from "../hooks/useRoutes";
import GhgChart from "../components/GhgChart";

export default function ComparePage() {

    const comparison = useComparison();
    const routes = useRoutes();

    return (
        <div>

            <h2 className="text-2xl font-bold mb-4">
                Route Comparison
            </h2>

            <table className="w-full border">

                <thead className="bg-gray-200">
                    <tr>
                        <th className="p-2">Route</th>
                        <th className="p-2">% Difference</th>
                        <th className="p-2">Compliant</th>
                    </tr>
                </thead>

                <tbody>

                    {comparison.map((r) => (

                        <tr key={r.routeId} className="border">

                            <td className="p-2">{r.routeId}</td>

                            <td className="p-2">
                                {r.percentDiff?.toFixed(2)} %
                            </td>

                            <td className="p-2">
                                {r.isCompliant ? "✅" : "❌"}
                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

            <GhgChart data={routes} />

        </div>
    );
}