import { useEffect, useState } from "react";
import { api } from "../../infrastructure/api/apiClient";

export function useBanking(shipId: string, year: number) {

    const [amount, setAmount] = useState<number>(0);

    const fetchBank = () => {
        api.get(`/banking/records?shipId=${shipId}&year=${year}`)
            .then(res => setAmount(res.data.bankedAmount));
    };

    useEffect(() => {
        fetchBank();
    }, []);

    const bank = async (value: number) => {
        await api.post("/banking/bank", {
            shipId,
            year,
            amount: value
        });
        fetchBank();
    };

    const apply = async (value: number) => {
        await api.post("/banking/apply", {
            shipId,
            year,
            amount: value
        });
        fetchBank();
    };

    return { amount, bank, apply };
}