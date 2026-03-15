"use client";

import { useState } from "react";
import { useBanking } from "../hooks/useBanking";

export default function BankingPage() {
    const shipId = "S001";
    const year = 2024;

    const { amount, bank, apply } = useBanking(shipId, year);

    const [value, setValue] = useState(0);

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-900">Banking Dashboard</h2>
                <p className="text-gray-500 mt-1">
                    Manage your compliance surplus banking
                </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-sky-500 to-sky-600 rounded-2xl p-6 text-white shadow-lg shadow-sky-500/20">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sky-100 text-sm font-medium">Current Banked Amount</p>
                            <p className="text-4xl font-bold mt-2">{amount.toLocaleString()}</p>
                            <p className="text-sky-100 text-sm mt-1">compliance units</p>
                        </div>
                        <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
                            <svg
                                className="w-7 h-7 text-white"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                            </svg>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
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
                                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                            </svg>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Ship Reference</p>
                            <p className="font-semibold text-gray-900">{shipId}</p>
                        </div>
                    </div>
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
                                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                />
                            </svg>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Compliance Year</p>
                            <p className="font-semibold text-gray-900">{year}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Action Card */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Banking Operations
                </h3>
                <p className="text-gray-500 text-sm mb-6">
                    Enter the amount of compliance units you want to bank or apply.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Amount
                        </label>
                        <div className="relative">
                            <input
                                type="number"
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 transition-all outline-none text-gray-900"
                                value={value}
                                onChange={(e) => setValue(Number(e.target.value))}
                                placeholder="Enter amount..."
                            />
                        </div>
                    </div>

                    <div className="flex gap-3 sm:self-end">
                        <button
                            className="flex-1 sm:flex-none px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-medium rounded-xl transition-all shadow-sm hover:shadow-md hover:shadow-emerald-500/20 active:scale-[0.98] flex items-center justify-center gap-2"
                            onClick={() => bank(value)}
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
                            Bank Surplus
                        </button>

                        <button
                            className="flex-1 sm:flex-none px-6 py-3 bg-rose-500 hover:bg-rose-600 text-white font-medium rounded-xl transition-all shadow-sm hover:shadow-md hover:shadow-rose-500/20 active:scale-[0.98] flex items-center justify-center gap-2"
                            onClick={() => apply(value)}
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
                                    d="M20 12H4"
                                />
                            </svg>
                            Apply Bank
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
