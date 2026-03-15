import { useState } from "react";
import { usePool } from "../hooks/usePool";

export default function PoolingPage() {

    const { poolId, createPool } = usePool();

    const [year, setYear] = useState(2024);

    return (
        <div>

            <h2 className="text-2xl font-bold mb-4">
                Pooling Dashboard
            </h2>

            <div className="flex gap-4 mb-6">

                <input
                    type="number"
                    className="border p-2"
                    value={year}
                    onChange={(e) => setYear(Number(e.target.value))}
                />

                <button
                    className="bg-blue-500 text-white px-4 py-2 rounded"
                    onClick={() => createPool(year)}
                >
                    Create Pool
                </button>

            </div>

            {poolId && (

                <div className="p-4 border rounded bg-green-100">

                    Pool created successfully.

                    <div className="font-bold">
                        Pool ID: {poolId}
                    </div>

                </div>

            )}

        </div>
    );
}