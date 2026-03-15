import { useComparison } from "../hooks/useComparison";
import { useRoutes } from "../hooks/useRoutes";
import GhgChart from "../components/GhgChart";

export default function ComparePage() {
    const comparison = useComparison();
    const routes = useRoutes();

    const compliantCount = comparison.filter((r) => r.isCompliant).length;
    const nonCompliantCount = comparison.length - compliantCount;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Route Comparison</h2>
                    <p className="text-gray-500 mt-1">
                        Compare routes against FuelEU compliance thresholds
                    </p>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center">
                            <svg
                                className="w-5 h-5 text-gray-600"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                                />
                            </svg>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Total Routes</p>
                            <p className="text-2xl font-bold text-gray-900">
                                {comparison.length}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-emerald-100 p-5 shadow-sm">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
                            <svg
                                className="w-5 h-5 text-emerald-600"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M5 13l4 4L19 7"
                                />
                            </svg>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Compliant</p>
                            <p className="text-2xl font-bold text-emerald-600">
                                {compliantCount}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-rose-100 p-5 shadow-sm">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-rose-100 flex items-center justify-center">
                            <svg
                                className="w-5 h-5 text-rose-600"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </svg>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Non-Compliant</p>
                            <p className="text-2xl font-bold text-rose-600">
                                {nonCompliantCount}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Comparison Table */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100">
                    <h3 className="font-semibold text-gray-900">Compliance Details</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-gray-100 bg-gray-50/50">
                                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                    Route
                                </th>
                                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                    % Difference
                                </th>
                                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                    Status
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {comparison.map((r) => (
                                <tr
                                    key={r.routeId}
                                    className="hover:bg-gray-50/50 transition-colors"
                                >
                                    <td className="py-4 px-6">
                                        <span className="font-mono text-sm font-medium text-gray-900">
                                            {r.routeId}
                                        </span>
                                    </td>
                                    <td className="py-4 px-6">
                                        <div className="flex items-center gap-2">
                                            <span
                                                className={`text-sm font-semibold ${r.percentDiff < 0 ? "text-emerald-600" : "text-rose-600"
                                                    }`}
                                            >
                                                {r.percentDiff > 0 ? "+" : ""}
                                                {r.percentDiff?.toFixed(2)}%
                                            </span>
                                            {r.percentDiff < 0 ? (
                                                <svg
                                                    className="w-4 h-4 text-emerald-500"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    stroke="currentColor"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                                                    />
                                                </svg>
                                            ) : (
                                                <svg
                                                    className="w-4 h-4 text-rose-500"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    stroke="currentColor"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"
                                                    />
                                                </svg>
                                            )}
                                        </div>
                                    </td>
                                    <td className="py-4 px-6">
                                        {r.isCompliant ? (
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                                Compliant
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-rose-50 text-rose-700 border border-rose-200">
                                                <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
                                                Non-Compliant
                                            </span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <GhgChart data={routes} />
        </div>
    );
}