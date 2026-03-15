import { useState } from "react";
import { api } from "../../infrastructure/api/apiClient";

export function usePool() {

    const [poolId, setPoolId] = useState<number | null>(null);

    const createPool = async (year: number) => {

        const res = await api.post("/pools", { year });

        setPoolId(res.data.poolId);
    };

    return { poolId, createPool };
}