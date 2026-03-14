import { useComparison } from "../hooks/useComparison";

export default function ComparePage() {

    const data = useComparison();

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

                    {data.map((r) => (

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

        </div>
    );
}