import { useRoutes } from "../hooks/useRoutes";

export default function RoutesPage() {
    const routes = useRoutes();

    const getFuelBadgeStyle = (fuel: string) => {
        const styles: Record<string, string> = {
            VLSFO: "bg-amber-50 text-amber-700 border-amber-200",
            LNG: "bg-sky-50 text-sky-700 border-sky-200",
            MGO: "bg-slate-50 text-slate-700 border-slate-200",
            Methanol: "bg-emerald-50 text-emerald-700 border-emerald-200",
        };
        return styles[fuel] || "bg-gray-50 text-gray-700 border-gray-200";
    };

    const getGhgColor = (ghg: number) => {
        if (ghg < 60) return "text-emerald-600";
        if (ghg < 80) return "text-sky-600";
        if (ghg < 90) return "text-amber-600";
        return "text-rose-600";
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Routes Overview</h1>
                    <p className="text-gray-500 mt-1">
                        Monitor and manage your fleet routes
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <span className="text-sm text-gray-500">
                        {routes.length} routes tracked
                    </span>
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-gray-100 bg-gray-50/50">
                                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                    Route ID
                                </th>
                                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                    Vessel Type
                                </th>
                                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                    Fuel Type
                                </th>
                                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                    Year
                                </th>
                                <th className="text-right py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                    GHG Intensity
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {routes.map((r, index) => (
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
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-100 to-sky-50 flex items-center justify-center">
                                                <svg
                                                    className="w-4 h-4 text-sky-600"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    stroke="currentColor"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                                                    />
                                                </svg>
                                            </div>
                                            <span className="text-sm text-gray-700">{r.vesselType}</span>
                                        </div>
                                    </td>
                                    <td className="py-4 px-6">
                                        <span
                                            className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium border ${getFuelBadgeStyle(
                                                r.fuelType
                                            )}`}
                                        >
                                            {r.fuelType}
                                        </span>
                                    </td>
                                    <td className="py-4 px-6">
                                        <span className="text-sm text-gray-600">{r.year}</span>
                                    </td>
                                    <td className="py-4 px-6 text-right">
                                        <span
                                            className={`text-sm font-semibold ${getGhgColor(
                                                r.ghgIntensity
                                            )}`}
                                        >
                                            {r.ghgIntensity.toFixed(1)}
                                        </span>
                                        <span className="text-xs text-gray-400 ml-1">gCO2eq/MJ</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
