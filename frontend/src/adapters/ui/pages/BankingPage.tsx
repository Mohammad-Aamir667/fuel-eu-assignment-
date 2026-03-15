import { useState } from "react";
import { useBanking } from "../hooks/useBanking";

export default function BankingPage() {

    const shipId = "S001";
    const year = 2024;

    const { amount, bank, apply } = useBanking(shipId, year);

    const [value, setValue] = useState(0);

    return (
        <div>

            <h2 className="text-2xl font-bold mb-4">
                Banking Dashboard
            </h2>

            <div className="mb-6">

                <p className="text-lg">
                    Current Banked Amount:
                    <span className="font-bold ml-2">
                        {amount}
                    </span>
                </p>

            </div>

            <div className="flex gap-4">

                <input
                    type="number"
                    className="border p-2"
                    value={value}
                    onChange={(e) => setValue(Number(e.target.value))}
                />

                <button
                    className="bg-green-500 text-white px-4 py-2 rounded"
                    onClick={() => bank(value)}
                >
                    Bank Surplus
                </button>

                <button
                    className="bg-red-500 text-white px-4 py-2 rounded"
                    onClick={() => apply(value)}
                >
                    Apply Bank
                </button>

            </div>

        </div>
    );
}