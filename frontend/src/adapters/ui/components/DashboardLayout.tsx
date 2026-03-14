import { useState } from "react";
import RoutesPage from "../pages/RoutesPage";
import ComparePage from "../pages/ComparePage";
import BankingPage from "../pages/BankingPage";
import PoolingPage from "../pages/PoolingPage";

export default function DashboardLayout() {

    const [tab, setTab] = useState("routes");

    return (
        <div className="p-6">

            <h1 className="text-3xl font-bold mb-6">
                FuelEU Compliance Dashboard
            </h1>

            <div className="flex gap-4 mb-6">

                <button onClick={() => setTab("routes")} className="px-4 py-2 bg-blue-500 text-white rounded">
                    Routes
                </button>

                <button onClick={() => setTab("compare")} className="px-4 py-2 bg-gray-500 text-white rounded">
                    Compare
                </button>

                <button onClick={() => setTab("banking")} className="px-4 py-2 bg-gray-500 text-white rounded">
                    Banking
                </button>

                <button onClick={() => setTab("pooling")} className="px-4 py-2 bg-gray-500 text-white rounded">
                    Pooling
                </button>

            </div>

            {tab === "routes" && <RoutesPage />}
            {tab === "compare" && <ComparePage />}
            {tab === "banking" && <BankingPage />}
            {tab === "pooling" && <PoolingPage />}

        </div>
    );
}