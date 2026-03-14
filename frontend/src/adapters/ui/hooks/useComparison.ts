import { useEffect, useState } from "react";
import { api } from "../../infrastructure/api/apiClient";
import type { ComparisonResult } from "../../../core/domain/comparison";

export function useComparison() {

    const [data, setData] = useState<ComparisonResult[]>([]);

    useEffect(() => {

        api.get("/routes/comparison")
            .then(res => setData(res.data));

    }, []);

    return data;
}