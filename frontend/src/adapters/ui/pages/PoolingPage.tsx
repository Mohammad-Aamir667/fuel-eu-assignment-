import { useState } from "react";
import { usePool } from "../hooks/usePool";

export default function PoolingPage() {
    const { poolId, createPool } = usePool();

    const [year, setYear] = useState(2024);

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-900">Pooling Dashboard</h2>
                <p className="text-gray-500 mt-1">
                    Create and manage compliance pools for fleet optimization
                </p>
            </div>

            {/* Info Card */}
            <div className="bg-gradient-to-r from-sky-50 to-cyan-50 rounded-2xl border border-sky-100 p-6">
                <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-sky-100 flex items-center justify-center shrink-0">
                        <svg
                            className="w-5 h-5 text-sky-600"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                        </svg>
                    </div>
                    <div>
                        <h3 className="font-semibold text-gray-900">About Pooling</h3>
                        <p className="text-gray-600 text-sm mt-1">
                            Pooling allows multiple ships to combine their compliance balances,
                            enabling vessels with surplus credits to offset those with deficits
                            within the same compliance year.
                        </p>
                    </div>
                </div>
            </div>

            {/* Create Pool Card */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Create New Pool
                </h3>
                <p className="text-gray-500 text-sm mb-6">
                    Select a compliance year and create a new pool for your fleet.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Compliance Year
                        </label>
                        <div className="relative">
                            <select
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 transition-all outline-none text-gray-900 appearance-none cursor-pointer"
                                value={year}
                                onChange={(e) => setYear(Number(e.target.value))}
                            >
                                <option value={2024}>2024</option>
                                <option value={2025}>2025</option>
                                <option value={2026}>2026</option>
                            </select>
                            <svg
                                className="w-5 h-5 text-gray-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 9l-7 7-7-7"
                                />
                            </svg>
                        </div>
                    </div>

                    <div className="sm:self-end">
                        <button
                            className="w-full sm:w-auto px-6 py-3 bg-sky-500 hover:bg-sky-600 text-white font-medium rounded-xl transition-all shadow-sm hover:shadow-md hover:shadow-sky-500/20 active:scale-[0.98] flex items-center justify-center gap-2"
                            onClick={() => createPool(year)}
                        >
                            <svg
                                className="w-5 h-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                                />
                            </svg>
                            Create Pool
                        </button>
                    </div>
                </div>
            </div>

            {/* Success Message */}
            {poolId && (
                <div className="bg-emerald-50 rounded-2xl border border-emerald-200 p-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
                    <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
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
                        <div className="flex-1">
                            <h4 className="font-semibold text-emerald-900">
                                Pool Created Successfully
                            </h4>
                            <p className="text-emerald-700 text-sm mt-1">
                                Your new compliance pool has been created and is ready to use.
                            </p>
                            <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-white rounded-lg border border-emerald-200">
                                <span className="text-sm text-gray-500">Pool ID:</span>
                                <span className="font-mono font-semibold text-emerald-700">
                                    {poolId}
                                </span>
                                <button
                                    className="ml-2 p-1 hover:bg-emerald-50 rounded transition-colors"
                                    onClick={() => navigator.clipboard.writeText(String(poolId))}
                                >
                                    <svg
                                        className="w-4 h-4 text-emerald-600"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                                        />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
